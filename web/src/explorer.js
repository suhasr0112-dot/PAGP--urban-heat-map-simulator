import * as THREE from 'three';

// Shared exact grid <-> world coordinate conversions
// Matches PlaneGeometry(width, height) rotated -PI/2 around X with DataTexture(flipY=true)
export function gridToWorld(gx, gy, width, height) {
  return {
    x: gx - width * 0.5 + 0.5,
    z: gy - height * 0.5 + 0.5,
  };
}

export function worldToGrid(wx, wz, width, height) {
  return {
    x: Math.min(width - 1, Math.max(0, Math.floor(wx + width * 0.5))),
    y: Math.min(height - 1, Math.max(0, Math.floor(wz + height * 0.5))),
  };
}

// Find the closest cell belonging to a building's rooftop footprint
export function findNearestBuildingCell(building, targetX, targetY, width) {
  let bestIdx = building.cells[0];
  let bestDist = Infinity;
  for (let i = 0; i < building.cells.length; i++) {
    const idx = building.cells[i];
    const cx = idx % width;
    const cy = Math.floor(idx / width);
    const d = (cx - targetX) * (cx - targetX) + (cy - targetY) * (cy - targetY);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = idx;
      if (d === 0) break;
    }
  }
  return { x: bestIdx % width, y: Math.floor(bestIdx / width) };
}

// Build O(1) lookup from grid cell index -> building index (-1 if not a rooftop)
export function buildCellToBuildingMap(buildings, totalCells) {
  const map = new Int32Array(totalCells);
  map.fill(-1);
  for (let bIdx = 0; bIdx < buildings.length; bIdx++) {
    const cells = buildings[bIdx].cells;
    for (let k = 0; k < cells.length; k++) {
      map[cells[k]] = bIdx;
    }
  }
  return map;
}

// Compute actual hotspot & coolspot metrics from the active frame
export function computeHotspotSummary(frame, materials, buildings, width, height) {
  let maxT = -Infinity;
  let minT = Infinity;
  let maxIdx = 0;
  let minIdx = 0;
  let hotCount = 0;
  let coolCount = 0;

  for (let i = 0; i < frame.length; i++) {
    const t = frame[i];
    if (t > maxT) {
      maxT = t;
      maxIdx = i;
    }
    if (t < minT) {
      minT = t;
      minIdx = i;
    }
    if (t >= 42.0) hotCount++;
    if (t <= 29.5) coolCount++;
  }

  let hottestBuilding = null;
  let coolestBuilding = null;
  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    if (!hottestBuilding || b.avgTemp > hottestBuilding.avgTemp) hottestBuilding = b;
    if (!coolestBuilding || b.avgTemp < coolestBuilding.avgTemp) coolestBuilding = b;
  }

  // Find largest connected hotspot region (>= 42.0 C) when hot cells exist
  let largestCluster = null;
  if (hotCount > 0) {
    const visited = new Uint8Array(frame.length);
    const queue = new Int32Array(frame.length);
    let bestSize = 0;
    let bestSumR = 0;
    let bestSumC = 0;

    for (let i = 0; i < frame.length; i++) {
      if (frame[i] < 42.0 || visited[i]) continue;
      let head = 0;
      let tail = 0;
      queue[tail++] = i;
      visited[i] = 1;
      let sumR = 0;
      let sumC = 0;

      while (head < tail) {
        const idx = queue[head++];
        const r = Math.floor(idx / width);
        const c = idx % width;
        sumR += r;
        sumC += c;

        if (r > 0) {
          const n = idx - width;
          if (frame[n] >= 42.0 && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
        }
        if (r < height - 1) {
          const n = idx + width;
          if (frame[n] >= 42.0 && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
        }
        if (c > 0) {
          const n = idx - 1;
          if (frame[n] >= 42.0 && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
        }
        if (c < width - 1) {
          const n = idx + 1;
          if (frame[n] >= 42.0 && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
        }
      }

      if (tail > bestSize) {
        bestSize = tail;
        bestSumR = sumR;
        bestSumC = sumC;
      }
    }

    if (bestSize > 0) {
      largestCluster = {
        size: bestSize,
        x: Math.round(bestSumC / bestSize),
        y: Math.round(bestSumR / bestSize),
      };
    }
  }

  return {
    hottestCell: {
      x: maxIdx % width,
      y: Math.floor(maxIdx / width),
      temp: maxT,
      matId: materials[maxIdx],
    },
    coolestCell: {
      x: minIdx % width,
      y: Math.floor(minIdx / width),
      temp: minT,
      matId: materials[minIdx],
    },
    hottestBuilding,
    coolestBuilding,
    hotCount,
    coolCount,
    largestCluster,
  };
}

// Create lightweight highlight helpers (selected building wireframe, material overlay, hotspot beacon)
export function createExplorationHelpers(scene, gridGeometry, width, height) {
  // 1. Selected building wireframe box
  const bBoxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
  const bBoxMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  const buildingHighlight = new THREE.LineSegments(bBoxGeo, bBoxMat);
  buildingHighlight.visible = false;
  scene.add(buildingHighlight);

  // 2. Material highlight overlay sharing gridGeometry (conforms to 2D & 3D Surface)
  const hlData = new Uint8Array(width * height * 4);
  const hlTex = new THREE.DataTexture(hlData, width, height, THREE.RGBAFormat);
  hlTex.flipY = true;
  hlTex.magFilter = THREE.NearestFilter;
  hlTex.minFilter = THREE.NearestFilter;
  hlTex.needsUpdate = true;

  const hlMat = new THREE.MeshBasicMaterial({
    map: hlTex,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const hlPlane = new THREE.Mesh(gridGeometry, hlMat);
  hlPlane.position.y = 0.16;
  hlPlane.visible = false;
  scene.add(hlPlane);

  // 3. Hotspot beacon ring at hottest cell
  const ringGeo = new THREE.RingGeometry(2.2, 3.2, 24);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xff4757,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  });
  const hotspotRing = new THREE.Mesh(ringGeo, ringMat);
  hotspotRing.position.y = 0.25;
  hotspotRing.visible = false;
  scene.add(hotspotRing);

  const HIGHLIGHT_ACCENTS = [
    [251, 191, 36],   // 0: Asphalt (amber highlight)
    [248, 113, 113],  // 1: Rooftops (coral red)
    [226, 232, 240],  // 2: Concrete (bright white-grey)
    [74, 222, 128],   // 3: Vegetation (bright green)
    [56, 189, 248],   // 4: Water (cyan-blue)
  ];

  return {
    setSelectedBuilding(building) {
      if (!building) {
        buildingHighlight.visible = false;
        return;
      }
      const bw = Math.max(1.2, building.spanW * 0.96);
      const bd = Math.max(1.2, building.spanD * 0.96);
      const bh = building.height + 1.0;
      buildingHighlight.scale.set(bw, bh, bd);
      buildingHighlight.position.set(building.centerX, bh * 0.5, building.centerZ);
      buildingHighlight.visible = true;
    },

    updateMaterialHighlight(matId, materials, cityBuilder, viewMode) {
      if (matId === null || matId === undefined) {
        hlPlane.visible = false;
        return;
      }

      const accent = HIGHLIGHT_ACCENTS[matId] || [255, 255, 255];
      for (let i = 0; i < materials.length; i++) {
        const p = i * 4;
        if (materials[i] === matId) {
          hlData[p] = accent[0];
          hlData[p + 1] = accent[1];
          hlData[p + 2] = accent[2];
          hlData[p + 3] = 120;
        } else {
          hlData[p] = 8;
          hlData[p + 1] = 12;
          hlData[p + 2] = 20;
          hlData[p + 3] = 155;
        }
      }
      hlTex.needsUpdate = true;
      hlPlane.visible = true;

      // Subtle dim on 3D buildings if highlighting a non-rooftop material
      if (cityBuilder && viewMode !== 'material' && viewMode !== 'surface3d') {
        const dimColor = new THREE.Color(0x1f2937);
        const tmp = new THREE.Color();
        if (matId !== 1) {
          for (let i = 0; i < cityBuilder.buildings.length; i++) {
            cityBuilder.bodyMesh.getColorAt(i, tmp);
            tmp.lerp(dimColor, 0.55);
            cityBuilder.bodyMesh.setColorAt(i, tmp);
          }
          if (cityBuilder.bodyMesh.instanceColor) {
            cityBuilder.bodyMesh.instanceColor.needsUpdate = true;
          }
        }
      }
    },

    updateHotspotBeacon(summary, timeSec) {
      if (!summary || summary.hottestCell.temp <= 27.05) {
        hotspotRing.visible = false;
        return;
      }
      const pos = gridToWorld(summary.hottestCell.x, summary.hottestCell.y, width, height);
      hotspotRing.position.set(pos.x, 0.3, pos.z);
      const pulse = 1.0 + Math.sin(timeSec * 4.0) * 0.18;
      hotspotRing.scale.set(pulse, 1, pulse);
      hotspotRing.visible = true;
    },
  };
}
