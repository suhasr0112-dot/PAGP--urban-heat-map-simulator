import * as THREE from 'three';

// Material palette matching UI legend & C++ MaterialType IDs
export const MATERIAL_COLORS = [
  [43, 45, 51],     // 0: Asphalt (dark charcoal)
  [184, 67, 62],    // 1: Rooftops (red/brown)
  [142, 148, 156],  // 2: Concrete (grey)
  [46, 139, 87],    // 3: Vegetation (green)
  [30, 120, 214],   // 4: Water (blue)
];

// Fixed thermal visualization scale covering all 21 frames (actual range: 27.00 - 45.36 C)
export const THERMAL_SCALE_MIN = 27.0;
export const THERMAL_SCALE_MAX = 46.0;

// Temperature-keyed color stops (C):
// 27 Dark navy -> 30 Deep blue -> 32 Light blue -> 35 Cyan ->
// 37 Bright yellow -> 39 Yellow-orange -> 41 Orange -> 43 Orange-red -> 45+ Deep red
const TEMP_STOPS = [
  { temp: 27.0, rgb: [10, 22, 68] },    // #0a1644 Dark navy blue
  { temp: 30.0, rgb: [20, 64, 150] },   // #144096 Deep blue
  { temp: 32.0, rgb: [56, 145, 224] },  // #3891e0 Light blue
  { temp: 35.0, rgb: [34, 211, 238] },  // #22d3ee Cyan
  { temp: 37.0, rgb: [250, 230, 55] },  // #fae637 Bright yellow
  { temp: 39.0, rgb: [251, 176, 36] },  // #fbb024 Yellow-orange
  { temp: 41.0, rgb: [249, 115, 22] },  // #f97316 Orange
  { temp: 43.0, rgb: [234, 56, 20] },   // #ea3814 Strong orange-red
  { temp: 45.0, rgb: [168, 12, 18] },   // #a80c12 Deep red (45 C and above)
];

export function sampleTemperatureColor(temp) {
  if (temp <= TEMP_STOPS[0].temp) return TEMP_STOPS[0].rgb;
  const last = TEMP_STOPS[TEMP_STOPS.length - 1];
  if (temp >= last.temp) return last.rgb;

  for (let i = 0; i < TEMP_STOPS.length - 1; i++) {
    const a = TEMP_STOPS[i];
    const b = TEMP_STOPS[i + 1];
    if (temp >= a.temp && temp <= b.temp) {
      const f = (temp - a.temp) / (b.temp - a.temp);
      return [
        Math.round(a.rgb[0] + (b.rgb[0] - a.rgb[0]) * f),
        Math.round(a.rgb[1] + (b.rgb[1] - a.rgb[1]) * f),
        Math.round(a.rgb[2] + (b.rgb[2] - a.rgb[2]) * f),
      ];
    }
  }
  return last.rgb;
}

// Hotspot mode coloring: highlights >= 42 C in bright red/orange and <= 29 C in cyan/blue
function sampleHotspotColor(temp, minScale, maxScale) {
  if (temp >= 42.0) {
    const f = Math.min(1, (temp - 42.0) / Math.max(1, maxScale - 42.0));
    return [255, Math.round(110 - 80 * f), Math.round(30 - 30 * f)];
  }
  if (temp <= 29.5) {
    const f = Math.min(1, Math.max(0, (temp - minScale) / Math.max(1, 29.5 - minScale)));
    return [Math.round(16 + 20 * f), Math.round(130 + 70 * f), 255];
  }
  // Mid-range dimmed neutral slate so hotspots stand out clearly
  const g = Math.round(45 + ((temp - 29.5) / 12.5) * 40);
  return [g, g + 4, g + 12];
}

// Inject world-space DataTexture sampling into roofMesh's MeshStandardMaterial
// so every building rooftop displays cell-level temperatures from gridTexture
// without rebuilding geometry.
export function enableWorldSpaceThermalRoof(roofMat, gridTexture, width, height) {
  const uniforms = {
    uThermalTex: { value: gridTexture },
    uThermalMix: { value: 0.0 },
    uGridSize: { value: new THREE.Vector2(width, height) },
  };

  roofMat.onBeforeCompile = (shader) => {
    shader.uniforms.uThermalTex = uniforms.uThermalTex;
    shader.uniforms.uThermalMix = uniforms.uThermalMix;
    shader.uniforms.uGridSize = uniforms.uGridSize;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vThermalWorldPos;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
         vec4 thermalWp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           thermalWp = instanceMatrix * thermalWp;
         #endif
         thermalWp = modelMatrix * thermalWp;
         vThermalWorldPos = thermalWp.xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform sampler2D uThermalTex;
         uniform float uThermalMix;
         uniform vec2 uGridSize;
         varying vec3 vThermalWorldPos;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         if (uThermalMix > 0.01) {
           vec2 tUv = vec2(
             clamp((vThermalWorldPos.x + uGridSize.x * 0.5) / uGridSize.x, 0.0, 1.0),
             clamp(1.0 - (vThermalWorldPos.z + uGridSize.y * 0.5) / uGridSize.y, 0.0, 1.0)
           );
           vec3 tCol = texture2D(uThermalTex, tUv).rgb;
           diffuseColor.rgb = mix(diffuseColor.rgb, tCol, uThermalMix);
         }`
      );
  };
  roofMat.needsUpdate = true;
  return uniforms;
}

// Compute actual average and max rooftop temperatures for each building footprint
export function updateBuildingTemperatures(buildings, frame) {
  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    let sum = 0;
    let maxT = -Infinity;
    for (let k = 0; k < b.cells.length; k++) {
      const t = frame[b.cells[k]];
      sum += t;
      if (t > maxT) maxT = t;
    }
    b.avgTemp = sum / b.cells.length;
    b.maxTemp = maxT;
  }
}

// Update ground DataTexture and building roof/facade colors for the active mode
export function applyThermalVisuals({
  viewMode,
  showOverlay,
  frame,
  materials,
  boundaryMask,
  textureData,
  gridTexture,
  cityBuilder,
  roofUniforms,
  originalFacadeColors,
  originalRoofColors,
  metadata,
}) {
  const { width, height, min_scale_c, max_scale_c } = metadata;

  // 1. Update 256x256 DataTexture when not in pure realistic mode
  if (viewMode !== 'realistic') {
    for (let i = 0; i < width * height; i++) {
      let rgb;
      if (viewMode === 'material') {
        rgb = MATERIAL_COLORS[materials[i]] || [255, 0, 255];
      } else if (viewMode === 'hotspot') {
        rgb = sampleHotspotColor(frame[i], min_scale_c, max_scale_c);
      } else {
        rgb = sampleTemperatureColor(frame[i], min_scale_c, max_scale_c);
        if (viewMode === 'overlay' || showOverlay) {
          if (boundaryMask[i] === 1) {
            rgb = [
              Math.round(rgb[0] * 0.48),
              Math.round(rgb[1] * 0.48),
              Math.round(rgb[2] * 0.48),
            ];
          }
        }
      }
      const p = i * 4;
      textureData[p] = rgb[0];
      textureData[p + 1] = rgb[1];
      textureData[p + 2] = rgb[2];
      textureData[p + 3] = 255;
    }
    gridTexture.needsUpdate = true;
  }

  if (!cityBuilder) return;

  // 2. Compute actual building rooftop averages & maxes from frame CSV
  updateBuildingTemperatures(cityBuilder.buildings, frame);

  const show3DCity = viewMode === 'realistic' || viewMode === 'temperature' || viewMode === 'overlay' || viewMode === 'hotspot';
  cityBuilder.setVisible(show3DCity);

  // Hide animated water & trees in thermal/hotspot modes so ground cell temps are unobstructed
  const isRealistic = viewMode === 'realistic';
  cityBuilder.waterMesh.visible = isRealistic;
  cityBuilder.trunkMesh.visible = isRealistic;
  cityBuilder.crownMesh.visible = isRealistic;
  if (cityBuilder.pineMesh) cityBuilder.pineMesh.visible = isRealistic;

  // 3. Switch rooftop shader between realistic roofPalette and cell-level thermal texture
  if (roofUniforms) {
    roofUniforms.uThermalMix.value = isRealistic ? 0.0 : 1.0;
  }

  // 4. Subtle facade tint derived from each building's actual avgTemp in thermal modes
  const tmpColor = new THREE.Color();
  const baseColor = new THREE.Color();
  for (let i = 0; i < cityBuilder.buildings.length; i++) {
    const b = cityBuilder.buildings[i];
    if (isRealistic) {
      cityBuilder.bodyMesh.setColorAt(i, originalFacadeColors[i]);
      cityBuilder.roofMesh.setColorAt(i, originalRoofColors[i]);
    } else {
      const rgb = viewMode === 'hotspot'
        ? sampleHotspotColor(b.avgTemp, min_scale_c, max_scale_c)
        : sampleTemperatureColor(b.avgTemp, min_scale_c, max_scale_c);
      tmpColor.setRGB(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255);
      baseColor.copy(originalFacadeColors[i]).lerp(tmpColor, 0.45);
      cityBuilder.bodyMesh.setColorAt(i, baseColor);
    }
  }
  if (cityBuilder.bodyMesh.instanceColor) cityBuilder.bodyMesh.instanceColor.needsUpdate = true;
  if (cityBuilder.roofMesh.instanceColor) cityBuilder.roofMesh.instanceColor.needsUpdate = true;
}

// Lightweight rising heat-shimmer particles over hot cells (>= 41 C)
export function createHeatShimmer(scene, width, height) {
  const maxParticles = 240;
  const positions = new Float32Array(maxParticles * 3);
  const speeds = new Float32Array(maxParticles);

  for (let i = 0; i < maxParticles; i++) {
    positions[i * 3] = 0;
    positions[i * 3 + 1] = -100; // hidden until hot cells exist
    positions[i * 3 + 2] = 0;
    speeds[i] = 4.0 + (i % 7) * 0.9;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    color: 0xff9f43,
    size: 1.6,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);

  let hotCells = [];
  let enabled = false;
  points.visible = false;

  return {
    setEnabled(val) {
      enabled = val;
      points.visible = val && hotCells.length > 0;
    },
    updateHotCells(frame, threshold = 41.0) {
      hotCells = [];
      for (let i = 0; i < frame.length; i++) {
        if (frame[i] >= threshold) {
          hotCells.push(i);
        }
      }
      points.visible = enabled && hotCells.length > 0;
      if (!points.visible) return;

      const pos = geo.attributes.position;
      for (let i = 0; i < maxParticles; i++) {
        const cellIdx = hotCells[(i * 97) % hotCells.length];
        const r = Math.floor(cellIdx / width);
        const c = cellIdx % width;
        pos.setXYZ(i, c - width * 0.5 + 0.5, (i % 15) * 1.1, r - height * 0.5 + 0.5);
      }
      pos.needsUpdate = true;
    },
    update(dt) {
      if (!points.visible || hotCells.length === 0) return;
      const pos = geo.attributes.position;
      for (let i = 0; i < maxParticles; i++) {
        let y = pos.getY(i) + speeds[i] * dt;
        if (y > 24) {
          const cellIdx = hotCells[(i * 97 + Math.floor(y * 13)) % hotCells.length];
          const r = Math.floor(cellIdx / width);
          const c = cellIdx % width;
          pos.setX(i, c - width * 0.5 + 0.5);
          pos.setZ(i, r - height * 0.5 + 0.5);
          y = 0.5;
        }
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
    },
  };
}
