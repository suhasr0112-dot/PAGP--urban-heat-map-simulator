import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { initPerformanceAnalysis } from './performance.js';
import { initMpiPerformanceAnalysis } from './mpiPerformance.js';
import { buildUrbanCity } from './cityBuilder.js';
import { buildUrbanEnvironment } from './environment/urbanEnvironment.js';
import {
  enableWorldSpaceThermalRoof,
  applyThermalVisuals,
  createHeatShimmer,
  THERMAL_SCALE_MIN,
  THERMAL_SCALE_MAX,
} from './thermalMapper.js';
import {
  buildCellToBuildingMap,
  computeHotspotSummary,
  createExplorationHelpers,
  gridToWorld,
  worldToGrid,
  findNearestBuildingCell,
} from './explorer.js';
import { createThermalAnalyticsController } from './analytics.js';

// Parse CSV helper (used for materials and exported temperature frames)
function parseCsvMatrix(text, expectedWidth, expectedHeight, isInt = false) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length !== expectedHeight) {
    throw new Error(`Expected ${expectedHeight} rows, got ${lines.length}`);
  }
  const arr = isInt
    ? new Uint8Array(expectedWidth * expectedHeight)
    : new Float32Array(expectedWidth * expectedHeight);

  for (let r = 0; r < expectedHeight; r++) {
    const cols = lines[r].split(',');
    if (cols.length !== expectedWidth) {
      throw new Error(`Row ${r}: expected ${expectedWidth} cols, got ${cols.length}`);
    }
    const base = r * expectedWidth;
    for (let c = 0; c < expectedWidth; c++) {
      const val = isInt ? parseInt(cols[c], 10) : parseFloat(cols[c]);
      if (!Number.isFinite(val)) {
        throw new Error(`Non-finite value at (${c}, ${r})`);
      }
      arr[base + c] = val;
    }
  }
  return arr;
}

function computeFrameStats(frameData, ambientTemp) {
  let min = Infinity;
  let max = -Infinity;
  let sum = 0;
  for (let i = 0; i < frameData.length; i++) {
    const v = frameData[i];
    if (v < min) min = v;
    if (v > max) max = v;
    sum += v;
  }
  const avg = sum / frameData.length;
  return {
    min,
    max,
    avg,
    maxDelta: max - ambientTemp,
    avgDelta: avg - ambientTemp,
  };
}

function computeMaterialBoundaryMask(materials, width, height) {
  const mask = new Uint8Array(width * height);
  for (let r = 1; r < height - 1; r++) {
    for (let c = 1; c < width - 1; c++) {
      const idx = r * width + c;
      const m = materials[idx];
      if (
        materials[idx - 1] !== m ||
        materials[idx + 1] !== m ||
        materials[idx - width] !== m ||
        materials[idx + width] !== m
      ) {
        mask[idx] = 1;
      }
    }
  }
  return mask;
}

// Application state
const state = {
  metadata: null,
  materials: null,
  boundaryMask: null,
  frames: [],       // Array of Float32Array
  frameStats: [],   // Precomputed per-frame stats from actual CSV values
  currentIndex: 0,
  isPlaying: false,
  speed: 1,
  viewMode: 'realistic', // 'realistic' | 'temperature' | 'material'
  showOverlay: false,
  enable3D: false,
  inspectedCell: { x: 128, y: 128, locked: false },
  selectedBuildingIndex: null,
  highlightedMaterial: null,
  hotspotSummary: null,
  lastStepTime: 0,
  cameraTransition: null,
};

// DOM elements
const el = {
  statusBadge: document.getElementById('status-badge'),
  gridDims: document.getElementById('grid-dims'),
  canvasHost: document.getElementById('canvas-host'),
  scaleMin: document.getElementById('scale-min'),
  scaleMid: document.getElementById('scale-mid'),
  scaleMax: document.getElementById('scale-max'),
  statIter: document.getElementById('stat-iter'),
  statAmbient: document.getElementById('stat-ambient'),
  statMin: document.getElementById('stat-min'),
  statMax: document.getElementById('stat-max'),
  statAvg: document.getElementById('stat-avg'),
  statMaxDelta: document.getElementById('stat-max-delta'),
  statAvgDelta: document.getElementById('stat-avg-delta'),
  cellLockBadge: document.getElementById('cell-lock-badge'),
  cellIter: document.getElementById('cell-iter'),
  cellX: document.getElementById('cell-x'),
  cellY: document.getElementById('cell-y'),
  cellMat: document.getElementById('cell-mat'),
  cellTemp: document.getElementById('cell-temp'),
  cellDelta: document.getElementById('cell-delta'),
  btnClearMat: document.getElementById('btn-clear-mat'),
  matItems: Array.from(document.querySelectorAll('.mat-item')),
  hotIter: document.getElementById('hot-iter'),
  hotCell: document.getElementById('hot-cell'),
  coolCell: document.getElementById('cool-cell'),
  hotBldg: document.getElementById('hot-bldg'),
  coolBldg: document.getElementById('cool-bldg'),
  hotCluster: document.getElementById('hot-cluster'),
  hotTarget: document.getElementById('hot-target'),
  btnFocusHotspot: document.getElementById('btn-focus-hotspot'),
  btnFocusCluster: document.getElementById('btn-focus-cluster'),
  btnClearBldg: document.getElementById('btn-clear-bldg'),
  bldgEmpty: document.getElementById('bldg-empty'),
  bldgDetails: document.getElementById('bldg-details'),
  bldgId: document.getElementById('bldg-id'),
  bldgHeight: document.getElementById('bldg-height'),
  bldgArea: document.getElementById('bldg-area'),
  bldgCells: document.getElementById('bldg-cells'),
  bldgAvgTemp: document.getElementById('bldg-avg-temp'),
  bldgMaxTemp: document.getElementById('bldg-max-temp'),
  bldgMat: document.getElementById('bldg-mat'),
  btnStart: document.getElementById('btn-start'),
  btnPrev: document.getElementById('btn-prev'),
  btnPlay: document.getElementById('btn-play'),
  btnPause: document.getElementById('btn-pause'),
  btnNext: document.getElementById('btn-next'),
  btnEnd: document.getElementById('btn-end'),
  btnReset: document.getElementById('btn-reset'),
  timelineSlider: document.getElementById('timeline-slider'),
  timelineLabel: document.getElementById('timeline-label'),
  speedSelect: document.getElementById('speed-select'),
  modeRealistic: document.getElementById('mode-realistic'),
  modeTemp: document.getElementById('mode-temp'),
  modeMat: document.getElementById('mode-mat'),
  modeOverlay: document.getElementById('mode-overlay'),
  modeSurface3D: document.getElementById('mode-surface3d'),
  modeHotspot: document.getElementById('mode-hotspot'),
  toggleShimmer: document.getElementById('toggle-shimmer'),
  camIso: document.getElementById('cam-iso'),
  camElevated: document.getElementById('cam-elevated'),
  camTop: document.getElementById('cam-top'),
  camPersp: document.getElementById('cam-persp'),
  camReset: document.getElementById('cam-reset'),
};

// Three.js scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1220);
scene.fog = new THREE.FogExp2(0x0b1220, 0.00095);

const camera = new THREE.PerspectiveCamera(45, 1, 0.5, 2000);
const CAMERA_PRESETS = {
  iso:      { pos: new THREE.Vector3(165, 145, 165), target: new THREE.Vector3(0, 0, 0) },
  elevated: { pos: new THREE.Vector3(210, 120, 210), target: new THREE.Vector3(0, 0, 0) },
  top:      { pos: new THREE.Vector3(0, 290, 0.5),   target: new THREE.Vector3(0, 0, 0) },
  persp:    { pos: new THREE.Vector3(0, 68, 195),    target: new THREE.Vector3(0, 0, 0) },
};
camera.position.copy(CAMERA_PRESETS.iso.pos);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
el.canvasHost.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.target.copy(CAMERA_PRESETS.iso.target);
controls.maxPolarAngle = Math.PI * 0.46;
controls.minDistance = 28;
controls.maxDistance = 600;
controls.addEventListener('start', () => {
  state.cameraTransition = null;
});

scene.add(new THREE.HemisphereLight(0xa5d8ff, 0x1e293b, 0.78));
scene.add(new THREE.AmbientLight(0xffffff, 0.18));
const dirLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
dirLight.position.set(130, 200, 110);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
dirLight.shadow.camera.near = 20;
dirLight.shadow.camera.far = 520;
const shadowBound = 145;
dirLight.shadow.camera.left = -shadowBound;
dirLight.shadow.camera.right = shadowBound;
dirLight.shadow.camera.top = shadowBound;
dirLight.shadow.camera.bottom = -shadowBound;
dirLight.shadow.bias = -0.0007;
scene.add(dirLight);

// Subtle cool rim/fill light so shaded building facades retain architectural depth
const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
fillLight.position.set(-140, 110, -120);
scene.add(fillLight);

let gridMesh = null;
let gridTexture = null;
let textureData = null;
let cursorMesh = null;
let cityBuilder = null;
let urbanEnv = null;
let roofUniforms = null;
let originalFacadeColors = [];
let originalRoofColors = [];
let heatShimmer = null;
let explorer = null;
let cellToBuilding = null;
let analyticsController = null;
let lastAnimTime = performance.now();

function createGridScene(width, height) {
  textureData = new Uint8Array(width * height * 4);
  gridTexture = new THREE.DataTexture(textureData, width, height, THREE.RGBAFormat);
  gridTexture.flipY = true;
  gridTexture.magFilter = THREE.NearestFilter;
  gridTexture.minFilter = THREE.NearestFilter;
  gridTexture.needsUpdate = true;

  const geometry = new THREE.PlaneGeometry(width, height, width - 1, height - 1);
  geometry.rotateX(-Math.PI / 2);

  const material = new THREE.MeshLambertMaterial({
    map: gridTexture,
    side: THREE.DoubleSide,
  });

  gridMesh = new THREE.Mesh(geometry, material);
  gridMesh.receiveShadow = true;
  scene.add(gridMesh);

  cityBuilder = buildUrbanCity({
    scene,
    materials: state.materials,
    width,
    height,
    seed: state.metadata.seed ?? 42,
  });

  urbanEnv = buildUrbanEnvironment({
    scene,
    materials: state.materials,
    width,
    height,
    seed: state.metadata.seed ?? 42,
  });

  // Snapshot original architectural colors for Realistic City mode
  const tmp = new THREE.Color();
  for (let i = 0; i < cityBuilder.buildings.length; i++) {
    cityBuilder.bodyMesh.getColorAt(i, tmp);
    originalFacadeColors.push(tmp.clone());
    cityBuilder.roofMesh.getColorAt(i, tmp);
    originalRoofColors.push(tmp.clone());
  }

  // Inject world-space thermal texture sampling into building roofs
  roofUniforms = enableWorldSpaceThermalRoof(
    cityBuilder.roofMesh.material,
    gridTexture,
    width,
    height
  );

  heatShimmer = createHeatShimmer(scene, width, height);
  cellToBuilding = buildCellToBuildingMap(cityBuilder.buildings, width * height);
  explorer = createExplorationHelpers(scene, geometry, width, height);

  // Selection cursor highlight
  const cursorGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.4, 2.0, 1.4));
  const cursorMat = new THREE.LineBasicMaterial({ color: 0xffffff });
  cursorMesh = new THREE.LineSegments(cursorGeo, cursorMat);
  cursorMesh.visible = false;
  scene.add(cursorMesh);
}

function updateGridVisuals() {
  if (!state.metadata || !gridMesh) return;

  const { ambient_temp_c } = state.metadata;
  const frame = state.frames[state.currentIndex];

  if (state.viewMode === 'realistic' && cityBuilder) {
    if (gridMesh.material.map !== cityBuilder.realisticGroundTexture) {
      gridMesh.material.map = cityBuilder.realisticGroundTexture;
      gridMesh.material.needsUpdate = true;
    }
  } else {
    if (gridMesh.material.map !== gridTexture) {
      gridMesh.material.map = gridTexture;
      gridMesh.material.needsUpdate = true;
    }
  }

  applyThermalVisuals({
    viewMode: state.viewMode,
    showOverlay: state.showOverlay,
    frame,
    materials: state.materials,
    boundaryMask: state.boundaryMask,
    textureData,
    gridTexture,
    cityBuilder,
    roofUniforms,
    originalFacadeColors,
    originalRoofColors,
    metadata: state.metadata,
  });

  if (heatShimmer) {
    heatShimmer.updateHotCells(frame);
  }
  if (urbanEnv) {
    urbanEnv.setVisible(state.viewMode === 'realistic');
  }

  // Update 3D elevation only in 3D Thermal Surface mode
  const posAttr = gridMesh.geometry.attributes.position;
  const elevScale = (state.viewMode === 'surface3d') ? 1.6 : 0.0;
  for (let i = 0; i < posAttr.count; i++) {
    const h = (frame[i] - ambient_temp_c) * elevScale;
    posAttr.setY(i, h);
  }
  posAttr.needsUpdate = true;
  if (state.viewMode === 'surface3d') {
    gridMesh.geometry.computeVertexNormals();
  }

  if (explorer) {
    explorer.updateMaterialHighlight(state.highlightedMaterial, state.materials, cityBuilder, state.viewMode);
    state.hotspotSummary = computeHotspotSummary(
      frame,
      state.materials,
      cityBuilder ? cityBuilder.buildings : [],
      state.metadata.width,
      state.metadata.height
    );
  }

  updateStatsUI();
  updateInspectorUI();
  updateBuildingUI();
  updateHotspotUI();
  if (analyticsController) {
    analyticsController.update(state.currentIndex);
  }
}

function updateStatsUI() {
  const { iterations, frame_iterations, ambient_temp_c } = state.metadata;
  const iter = frame_iterations[state.currentIndex];
  const stats = state.frameStats[state.currentIndex];

  el.statIter.textContent = `${iter} / ${iterations}`;
  el.timelineLabel.textContent = `Current Iteration: ${iter} / ${iterations}`;
  el.timelineSlider.value = String(state.currentIndex);

  el.statAmbient.textContent = `${ambient_temp_c.toFixed(2)} °C`;
  el.statMin.textContent = `${stats.min.toFixed(2)} °C`;
  el.statMax.textContent = `${stats.max.toFixed(2)} °C`;
  el.statAvg.textContent = `${stats.avg.toFixed(2)} °C`;
  el.statMaxDelta.textContent = `+${stats.maxDelta.toFixed(2)} °C`;
  el.statAvgDelta.textContent = `+${stats.avgDelta.toFixed(2)} °C`;
}

function updateInspectorUI() {
  if (!state.metadata || !state.frames.length) return;
  const { width, iterations, frame_iterations, ambient_temp_c, materials: matMap } = state.metadata;
  const { x, y, locked } = state.inspectedCell;
  const idx = y * width + x;

  const matId = state.materials[idx];
  const matInfo = matMap[String(matId)];
  const temp = state.frames[state.currentIndex][idx];
  const delta = temp - ambient_temp_c;
  const iter = frame_iterations[state.currentIndex];

  el.cellLockBadge.textContent = locked ? 'Pinned' : 'Hover';
  el.cellIter.textContent = `${iter} / ${iterations}`;
  el.cellX.textContent = String(x);
  el.cellY.textContent = String(y);
  el.cellMat.textContent = matInfo ? `${matInfo.name} (${matId})` : String(matId);
  el.cellTemp.textContent = `${temp.toFixed(4)} °C`;
  el.cellDelta.textContent = `${delta >= 0 ? '+' : ''}${delta.toFixed(4)} °C`;

  if (cursorMesh) {
    const pos = gridToWorld(x, y, width, state.metadata.height);
    let markerY = (state.viewMode === 'surface3d') ? (temp - ambient_temp_c) * 1.6 + 0.8 : 0.8;
    if (cityBuilder && cityBuilder.cityGroup.visible && cellToBuilding) {
      const bIdx = cellToBuilding[idx];
      if (bIdx >= 0) {
        markerY = cityBuilder.buildings[bIdx].height + 0.9;
      }
    }
    cursorMesh.position.set(pos.x, markerY, pos.z);
    cursorMesh.visible = true;
  }
}

function updateBuildingUI() {
  if (!cityBuilder || state.selectedBuildingIndex === null) {
    el.bldgEmpty.classList.remove('hidden');
    el.bldgDetails.classList.add('hidden');
    el.btnClearBldg.disabled = true;
    if (explorer) explorer.setSelectedBuilding(null);
    return;
  }

  const b = cityBuilder.buildings[state.selectedBuildingIndex];
  if (!b) return;

  el.bldgEmpty.classList.add('hidden');
  el.bldgDetails.classList.remove('hidden');
  el.btnClearBldg.disabled = false;

  el.bldgId.textContent = `#${b.id}`;
  el.bldgHeight.textContent = `${b.height.toFixed(1)} u`;
  el.bldgArea.textContent = `${b.area} cells`;
  el.bldgCells.textContent = `${b.cells.length} cells`;
  el.bldgAvgTemp.textContent = `${(b.avgTemp ?? 27.0).toFixed(4)} °C`;
  el.bldgMaxTemp.textContent = `${(b.maxTemp ?? 27.0).toFixed(4)} °C`;
  el.bldgMat.textContent = 'Rooftops (1)';

  if (explorer) explorer.setSelectedBuilding(b);
}

function updateHotspotUI() {
  const s = state.hotspotSummary;
  if (!s || !state.metadata) return;
  const { iterations, frame_iterations, materials: matMap } = state.metadata;
  const iter = frame_iterations[state.currentIndex];
  const hotMat = matMap[String(s.hottestCell.matId)]?.name ?? s.hottestCell.matId;
  const coolMat = matMap[String(s.coolestCell.matId)]?.name ?? s.coolestCell.matId;

  el.hotIter.textContent = `${iter} / ${iterations}`;
  el.hotCell.textContent = `(${s.hottestCell.x}, ${s.hottestCell.y}) • ${s.hottestCell.temp.toFixed(2)}°C`;
  el.hotCell.title = `${hotMat} at (${s.hottestCell.x}, ${s.hottestCell.y}): ${s.hottestCell.temp.toFixed(4)}°C`;
  el.coolCell.textContent = `(${s.coolestCell.x}, ${s.coolestCell.y}) • ${s.coolestCell.temp.toFixed(2)}°C`;
  el.coolCell.title = `${coolMat} at (${s.coolestCell.x}, ${s.coolestCell.y}): ${s.coolestCell.temp.toFixed(4)}°C`;
  el.hotBldg.textContent = s.hottestBuilding
    ? `#${s.hottestBuilding.id} • ${s.hottestBuilding.avgTemp.toFixed(2)}°C`
    : '--';
  el.coolBldg.textContent = s.coolestBuilding
    ? `#${s.coolestBuilding.id} • ${s.coolestBuilding.avgTemp.toFixed(2)}°C`
    : '--';
  el.hotCluster.textContent = s.largestCluster
    ? `${s.largestCluster.size} cells @ (${s.largestCluster.x}, ${s.largestCluster.y})`
    : 'None (<42°C)';
  el.btnFocusCluster.disabled = !s.largestCluster;
}

// Raycasting for hover & click inspection (cells + 3D buildings)
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

function inspectFromPointerEvent(event, pinSelection = false) {
  if (!gridMesh || !state.metadata) return;
  if (!pinSelection && state.inspectedCell.locked) return;

  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);

  const targets = (cityBuilder && cityBuilder.cityGroup.visible)
    ? [cityBuilder.roofMesh, cityBuilder.detailMesh, cityBuilder.bodyMesh, gridMesh]
    : [gridMesh];

  const hits = raycaster.intersectObjects(targets, false);
  if (hits.length === 0) return;

  const hit = hits[0];
  const { width, height } = state.metadata;

  // Case 1: Hit a 3D building roof, detail, or facade
  if (cityBuilder && hit.object !== gridMesh && hit.instanceId !== undefined) {
    const bIdx = hit.instanceId;
    const b = cityBuilder.buildings[bIdx];
    const approx = worldToGrid(hit.point.x, hit.point.z, width, height);
    const snapped = findNearestBuildingCell(b, approx.x, approx.y, width);

    state.inspectedCell = { x: snapped.x, y: snapped.y, locked: pinSelection };
    if (pinSelection) {
      state.selectedBuildingIndex = bIdx;
      updateBuildingUI();
    }
    updateInspectorUI();
    return;
  }

  // Case 2: Hit the ground gridMesh directly
  if (hit.object === gridMesh && hit.uv) {
    const gx = Math.min(width - 1, Math.max(0, Math.floor(hit.uv.x * width)));
    const gy = Math.min(height - 1, Math.max(0, Math.floor((1.0 - hit.uv.y) * height)));

    state.inspectedCell = { x: gx, y: gy, locked: pinSelection };
    if (pinSelection) {
      const bIdx = cellToBuilding ? cellToBuilding[gy * width + gx] : -1;
      state.selectedBuildingIndex = bIdx >= 0 ? bIdx : null;
      updateBuildingUI();
    }
    updateInspectorUI();
  }
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});
renderer.domElement.addEventListener('pointermove', (e) => inspectFromPointerEvent(e, false));
renderer.domElement.addEventListener('click', (e) => {
  const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (moved <= 5) {
    inspectFromPointerEvent(e, true);
  }
});
renderer.domElement.addEventListener('dblclick', () => {
  state.inspectedCell.locked = false;
  updateInspectorUI();
});

// Material highlighting & building clear & hotspot navigation
function setHighlightedMaterial(matId) {
  state.highlightedMaterial = (state.highlightedMaterial === matId) ? null : matId;
  el.matItems.forEach((item) => {
    const id = parseInt(item.dataset.mat, 10);
    item.classList.toggle('active', state.highlightedMaterial === id);
  });
  el.btnClearMat.disabled = (state.highlightedMaterial === null);
  updateGridVisuals();
}

el.matItems.forEach((item) => {
  item.addEventListener('click', () => {
    setHighlightedMaterial(parseInt(item.dataset.mat, 10));
  });
});

el.btnClearMat.addEventListener('click', () => {
  setHighlightedMaterial(null);
});

el.btnClearBldg.addEventListener('click', () => {
  state.selectedBuildingIndex = null;
  updateBuildingUI();
});

function navigateToCell(gx, gy, labelText) {
  if (!state.metadata) return;
  const { width, height } = state.metadata;
  const pos = gridToWorld(gx, gy, width, height);
  state.cameraTransition = {
    toPos: new THREE.Vector3(pos.x + 48, 58, pos.z + 48),
    toTarget: new THREE.Vector3(pos.x, 0, pos.z),
  };
  [el.camIso, el.camElevated, el.camTop, el.camPersp].forEach((b) => b.classList.remove('active'));
  el.hotTarget.textContent = labelText;
}

el.btnFocusHotspot.addEventListener('click', () => {
  const s = state.hotspotSummary;
  if (!s) return;
  navigateToCell(
    s.hottestCell.x,
    s.hottestCell.y,
    `Cell (${s.hottestCell.x}, ${s.hottestCell.y}) • ${s.hottestCell.temp.toFixed(2)}°C`
  );
});

el.btnFocusCluster.addEventListener('click', () => {
  const s = state.hotspotSummary;
  if (!s || !s.largestCluster || !state.metadata) return;
  const cTemp = state.frames[state.currentIndex][s.largestCluster.y * state.metadata.width + s.largestCluster.x];
  navigateToCell(
    s.largestCluster.x,
    s.largestCluster.y,
    `Cluster (${s.largestCluster.x}, ${s.largestCluster.y}) • ${cTemp.toFixed(2)}°C`
  );
});

// Controls wiring
el.btnPlay.addEventListener('click', () => {
  if (state.currentIndex >= state.frames.length - 1) {
    state.currentIndex = 0;
  }
  state.isPlaying = true;
  state.lastStepTime = performance.now();
});

el.btnPause.addEventListener('click', () => {
  state.isPlaying = false;
});

el.btnReset.addEventListener('click', () => {
  state.isPlaying = false;
  state.currentIndex = 0;
  updateGridVisuals();
});

el.timelineSlider.addEventListener('input', (e) => {
  state.isPlaying = false;
  state.currentIndex = parseInt(e.target.value, 10);
  updateGridVisuals();
});

el.speedSelect.addEventListener('change', (e) => {
  state.speed = parseFloat(e.target.value);
});

el.btnStart.addEventListener('click', () => {
  state.isPlaying = false;
  state.currentIndex = 0;
  updateGridVisuals();
});

el.btnPrev.addEventListener('click', () => {
  state.isPlaying = false;
  if (state.currentIndex > 0) {
    state.currentIndex--;
    updateGridVisuals();
  }
});

el.btnNext.addEventListener('click', () => {
  state.isPlaying = false;
  if (state.currentIndex < state.frames.length - 1) {
    state.currentIndex++;
    updateGridVisuals();
  }
});

el.btnEnd.addEventListener('click', () => {
  state.isPlaying = false;
  state.currentIndex = state.frames.length - 1;
  updateGridVisuals();
});

function setViewMode(mode) {
  state.viewMode = mode;
  state.enable3D = (mode === 'surface3d');
  state.showOverlay = (mode === 'overlay');
  el.modeRealistic.classList.toggle('active', mode === 'realistic');
  el.modeTemp.classList.toggle('active', mode === 'temperature');
  el.modeMat.classList.toggle('active', mode === 'material');
  el.modeOverlay.classList.toggle('active', mode === 'overlay');
  el.modeSurface3D.classList.toggle('active', mode === 'surface3d');
  el.modeHotspot.classList.toggle('active', mode === 'hotspot');
  updateGridVisuals();
}

el.modeRealistic.addEventListener('click', () => setViewMode('realistic'));
el.modeTemp.addEventListener('click', () => setViewMode('temperature'));
el.modeMat.addEventListener('click', () => setViewMode('material'));
el.modeOverlay.addEventListener('click', () => setViewMode('overlay'));
el.modeSurface3D.addEventListener('click', () => setViewMode('surface3d'));
el.modeHotspot.addEventListener('click', () => setViewMode('hotspot'));

function setCameraPreset(presetKey, activeBtn) {
  const preset = CAMERA_PRESETS[presetKey];
  if (!preset) return;
  state.cameraTransition = {
    toPos: preset.pos.clone(),
    toTarget: preset.target.clone(),
  };
  [el.camIso, el.camElevated, el.camTop, el.camPersp].forEach((b) => b.classList.remove('active'));
  if (activeBtn) activeBtn.classList.add('active');
}

el.camIso.addEventListener('click', () => setCameraPreset('iso', el.camIso));
el.camElevated.addEventListener('click', () => setCameraPreset('elevated', el.camElevated));
el.camTop.addEventListener('click', () => setCameraPreset('top', el.camTop));
el.camPersp.addEventListener('click', () => setCameraPreset('persp', el.camPersp));
el.camReset.addEventListener('click', () => setCameraPreset('iso', el.camIso));

el.toggleShimmer.addEventListener('click', () => {
  const nextVal = !el.toggleShimmer.classList.contains('active');
  el.toggleShimmer.classList.toggle('active', nextVal);
  el.toggleShimmer.textContent = `Shimmer: ${nextVal ? 'On' : 'Off'}`;
  if (heatShimmer) {
    heatShimmer.setEnabled(nextVal);
    if (state.frames.length > 0) {
      heatShimmer.updateHotCells(state.frames[state.currentIndex]);
    }
  }
});

// Resize handler
function resizeRenderer() {
  const w = el.canvasHost.clientWidth;
  const h = el.canvasHost.clientHeight;
  if (w > 0 && h > 0) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
}
window.addEventListener('resize', resizeRenderer);
resizeRenderer();

// Animation loop
function animate(now) {
  requestAnimationFrame(animate);

  if (state.isPlaying && state.frames.length > 0) {
    const intervalMs = 500 / state.speed; // 1x = 2 frames/sec
    if (now - state.lastStepTime >= intervalMs) {
      state.lastStepTime = now;
      if (state.currentIndex < state.frames.length - 1) {
        state.currentIndex++;
        updateGridVisuals();
      } else {
        state.isPlaying = false;
      }
    }
  }

  if (state.cameraTransition) {
    camera.position.lerp(state.cameraTransition.toPos, 0.12);
    controls.target.lerp(state.cameraTransition.toTarget, 0.12);
    if (camera.position.distanceTo(state.cameraTransition.toPos) < 0.3) {
      camera.position.copy(state.cameraTransition.toPos);
      controls.target.copy(state.cameraTransition.toTarget);
      state.cameraTransition = null;
    }
  }

  const dtSec = Math.min(0.1, (now - lastAnimTime) * 0.001);
  lastAnimTime = now;

  if (cityBuilder) {
    cityBuilder.updateWater(now * 0.001);
  }
  if (urbanEnv) {
    urbanEnv.update(now * 0.001);
  }
  if (heatShimmer) {
    heatShimmer.update(dtSec);
  }
  if (explorer) {
    explorer.updateHotspotBeacon(state.hotspotSummary, now * 0.001);
  }

  controls.update();
  if (camera.position.y < 4.0) camera.position.y = 4.0;
  renderer.render(scene, camera);
}

// Load metadata, materials, and all 21 exported CSV frames
async function loadSimulationData() {
  try {
    const metaResp = await fetch('/simulation_data/metadata.json');
    if (!metaResp.ok) throw new Error('Failed to load metadata.json');
    const meta = await metaResp.json();
    state.metadata = meta;

    el.gridDims.textContent = `${meta.width} × ${meta.height}`;
    el.scaleMin.textContent = `${THERMAL_SCALE_MIN.toFixed(0)}°C`;
    el.scaleMid.textContent = `37°C`;
    el.scaleMax.textContent = `${THERMAL_SCALE_MAX.toFixed(0)}°C`;

    const matResp = await fetch('/simulation_data/materials.csv');
    if (!matResp.ok) throw new Error('Failed to load materials.csv');
    state.materials = parseCsvMatrix(await matResp.text(), meta.width, meta.height, true);
    state.boundaryMask = computeMaterialBoundaryMask(state.materials, meta.width, meta.height);

    // Load all exported frames in parallel
    const framePromises = meta.frame_iterations.map(async (iter) => {
      const fname = `frame_${String(iter).padStart(4, '0')}.csv`;
      const resp = await fetch(`/simulation_data/frames/${fname}`);
      if (!resp.ok) throw new Error(`Failed to load ${fname}`);
      const data = parseCsvMatrix(await resp.text(), meta.width, meta.height, false);
      return data;
    });

    state.frames = await Promise.all(framePromises);
    state.frameStats = state.frames.map((f) => computeFrameStats(f, meta.ambient_temp_c));

    createGridScene(meta.width, meta.height);
    el.timelineSlider.max = String(state.frames.length - 1);
    el.timelineSlider.disabled = false;
    el.btnStart.disabled = false;
    el.btnPrev.disabled = false;
    el.btnPlay.disabled = false;
    el.btnPause.disabled = false;
    el.btnNext.disabled = false;
    el.btnEnd.disabled = false;
    el.btnReset.disabled = false;
    el.btnFocusHotspot.disabled = false;

    window.__uhiDebug = {
      getState: () => ({
        currentIndex: state.currentIndex,
        viewMode: state.viewMode,
        buildingCount: cityBuilder ? cityBuilder.buildings.length : 0,
        urbanEnvStats: urbanEnv ? urbanEnv.stats : null,
      }),
      getCellTemp: (x, y) => state.frames[state.currentIndex][y * meta.width + x],
      getBuilding: (idx) => {
        const b = cityBuilder?.buildings[idx];
        return b ? { id: b.id, area: b.area, avgTemp: b.avgTemp, maxTemp: b.maxTemp, firstCell: b.cells[0] } : null;
      },
    };

    el.statusBadge.textContent = `Ready • ${state.frames.length} Frames Loaded`;
    el.statusBadge.className = 'badge badge-ready';

    analyticsController = createThermalAnalyticsController({
      metadata: meta,
      materials: state.materials,
      frames: state.frames,
      getBuildings: () => (cityBuilder ? cityBuilder.buildings : []),
      onSelectFrameIndex: (idx) => {
        state.isPlaying = false;
        state.currentIndex = idx;
        updateGridVisuals();
      },
    });

    updateGridVisuals();
  } catch (err) {
    console.error(err);
    el.statusBadge.textContent = `Error: ${err.message}`;
    el.statusBadge.className = 'badge badge-error';
  }
}

requestAnimationFrame(animate);
loadSimulationData();

// Tab switching between 3D City Simulation, Thermal Analytics, OpenMP, and MPI Performance
const tabSim = document.getElementById('tab-sim');
const tabAnalytics = document.getElementById('tab-analytics');
const tabPerf = document.getElementById('tab-perf');
const tabMpi = document.getElementById('tab-mpi');
const viewSim = document.getElementById('view-simulation');
const viewAnalytics = document.getElementById('view-analytics');
const viewPerf = document.getElementById('view-performance');
const viewMpi = document.getElementById('view-mpi');

let perfApi = null;
initPerformanceAnalysis().then((api) => {
  perfApi = api;
});

let mpiApi = null;
initMpiPerformanceAnalysis().then((api) => {
  mpiApi = api;
});

function switchMainTab(active) {
  tabSim.classList.toggle('active', active === 'sim');
  tabAnalytics.classList.toggle('active', active === 'analytics');
  tabPerf.classList.toggle('active', active === 'perf');
  tabMpi.classList.toggle('active', active === 'mpi');
  viewSim.classList.toggle('hidden', active !== 'sim');
  viewAnalytics.classList.toggle('hidden', active !== 'analytics');
  viewPerf.classList.toggle('hidden', active !== 'perf');
  viewMpi.classList.toggle('hidden', active !== 'mpi');

  if (active === 'sim') resizeRenderer();
  if (active === 'analytics' && analyticsController) analyticsController.renderCharts();
  if (active === 'perf' && perfApi) perfApi.renderAllCharts();
  if (active === 'mpi' && mpiApi) mpiApi.renderAllCharts();
}

tabSim.addEventListener('click', () => switchMainTab('sim'));
tabAnalytics.addEventListener('click', () => switchMainTab('analytics'));
tabPerf.addEventListener('click', () => switchMainTab('perf'));
tabMpi.addEventListener('click', () => switchMainTab('mpi'));
