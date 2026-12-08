// Thermal Analytics & Material Comparison Module
// Derives all statistics, tables, histograms, and progression charts
// directly from the loaded C++ simulation frames and materials.csv.

import { computeHotspotSummary } from './explorer.js';

export const MATERIAL_META = [
  { id: 0, name: 'Asphalt',    color: '#94a3b8' },
  { id: 1, name: 'Rooftops',   color: '#ef4444' },
  { id: 2, name: 'Concrete',   color: '#cbd5e1' },
  { id: 3, name: 'Vegetation', color: '#22c55e' },
  { id: 4, name: 'Water',      color: '#38bdf8' },
];

const HIST_BINS = [
  { label: '27–30', min: 27, max: 30, color: '#144096' },
  { label: '30–33', min: 30, max: 33, color: '#3891e0' },
  { label: '33–36', min: 33, max: 36, color: '#22d3ee' },
  { label: '36–39', min: 36, max: 39, color: '#fae637' },
  { label: '39–42', min: 39, max: 42, color: '#fbb024' },
  { label: '42–45', min: 42, max: 45, color: '#f97316' },
  { label: '45–48', min: 45, max: 48, color: '#dc2626' },
];

// Precompute exact per-frame and per-material statistics across all loaded frames
export function precomputeAllFrameAnalytics(frames, materials, ambientTemp) {
  const totalCells = materials.length;
  const matCounts = new Int32Array(5);
  for (let i = 0; i < totalCells; i++) {
    matCounts[materials[i]]++;
  }

  return frames.map((frame) => {
    let minT = Infinity;
    let maxT = -Infinity;
    let sumT = 0;
    let above42 = 0;
    let below295 = 0;

    const matSum = new Float64Array(5);
    const matMin = new Float64Array(5).fill(Infinity);
    const matMax = new Float64Array(5).fill(-Infinity);
    const histCounts = new Int32Array(HIST_BINS.length);

    for (let i = 0; i < totalCells; i++) {
      const t = frame[i];
      const m = materials[i];

      if (t < minT) minT = t;
      if (t > maxT) maxT = t;
      sumT += t;
      if (t >= 42.0) above42++;
      if (t <= 29.5) below295++;

      matSum[m] += t;
      if (t < matMin[m]) matMin[m] = t;
      if (t > matMax[m]) matMax[m] = t;

      // Assign each cell to exactly one histogram bin
      let binIdx = Math.floor((t - 27.0) / 3.0);
      if (binIdx < 0) binIdx = 0;
      if (binIdx >= HIST_BINS.length) binIdx = HIST_BINS.length - 1;
      histCounts[binIdx]++;
    }

    const avgT = sumT / totalCells;
    const byMaterial = [];
    for (let m = 0; m < 5; m++) {
      const cnt = matCounts[m];
      const avgM = cnt > 0 ? matSum[m] / cnt : ambientTemp;
      byMaterial.push({
        id: m,
        name: MATERIAL_META[m].name,
        color: MATERIAL_META[m].color,
        count: cnt,
        avg: avgM,
        min: cnt > 0 ? matMin[m] : ambientTemp,
        max: cnt > 0 ? matMax[m] : ambientTemp,
        avgDelta: avgM - ambientTemp,
      });
    }

    return {
      totalCells,
      minTemp: minT,
      maxTemp: maxT,
      avgTemp: avgT,
      avgDelta: avgT - ambientTemp,
      above42,
      above42Pct: (above42 / totalCells) * 100.0,
      below295,
      byMaterial,
      histCounts,
    };
  });
}

function setupCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 520;
  const h = canvas.clientHeight || 240;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawBarChart(canvas, { labels, values, colors, yLabel, xLabel, yMin = 0, valueFormat }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { top: 22, right: 16, bottom: 38, left: 56 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  ctx.clearRect(0, 0, w, h);

  let yMax = Math.max(...values, yMin + 1);
  yMax = yMin + (yMax - yMin) * 1.15;
  const ySpan = yMax - yMin || 1;

  ctx.strokeStyle = '#262c36';
  ctx.fillStyle = '#8b949e';
  ctx.font = '11px ui-monospace, Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let i = 0; i <= 4; i++) {
    const val = yMin + (ySpan * i) / 4;
    const py = pad.top + plotH - (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, py);
    ctx.lineTo(pad.left + plotW, py);
    ctx.stroke();
    ctx.fillText(val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val.toFixed(1), pad.left - 8, py);
  }

  ctx.strokeStyle = '#484f58';
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  const slotW = plotW / labels.length;
  const barW = Math.min(48, slotW * 0.62);

  labels.forEach((lbl, idx) => {
    const val = values[idx];
    const cx = pad.left + slotW * (idx + 0.5);
    const norm = Math.max(0, (val - yMin) / ySpan);
    const bh = norm * plotH;
    const bx = cx - barW / 2;
    const by = pad.top + plotH - bh;

    ctx.fillStyle = colors[idx];
    ctx.fillRect(bx, by, barW, bh);

    ctx.fillStyle = '#e6edf3';
    ctx.font = '10.5px ui-monospace, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(valueFormat(val), cx, by - 3);

    ctx.fillStyle = '#8b949e';
    ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(lbl, cx, pad.top + plotH + 6);
  });

  ctx.fillStyle = '#8b949e';
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(xLabel, pad.left + plotW / 2, h - 14);

  ctx.save();
  ctx.translate(14, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function drawProgressionChart(canvas, { iterations, series, activeIndex, yLabel, xLabel }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { top: 24, right: 16, bottom: 38, left: 54 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  ctx.clearRect(0, 0, w, h);

  const yMin = 26.0;
  let yMax = 30.0;
  series.forEach((s) => {
    if (!s.visible) return;
    s.values.forEach((v) => {
      if (v > yMax) yMax = v;
    });
  });
  yMax = Math.ceil(yMax + 1.0);
  const ySpan = yMax - yMin;

  ctx.strokeStyle = '#262c36';
  ctx.fillStyle = '#8b949e';
  ctx.font = '11px ui-monospace, Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let i = 0; i <= 4; i++) {
    const val = yMin + (ySpan * i) / 4;
    const py = pad.top + plotH - (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, py);
    ctx.lineTo(pad.left + plotW, py);
    ctx.stroke();
    ctx.fillText(val.toFixed(1), pad.left - 8, py);
  }

  ctx.strokeStyle = '#484f58';
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  const xPos = (idx) => pad.left + (plotW * idx) / Math.max(1, iterations.length - 1);
  const yPos = (val) => pad.top + plotH - ((val - yMin) / ySpan) * plotH;

  // X ticks every 5 frames (0, 100, 200, 300, 400, 500)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  iterations.forEach((it, idx) => {
    if (it % 100 === 0 || idx === iterations.length - 1) {
      ctx.fillStyle = '#8b949e';
      ctx.fillText(String(it), xPos(idx), pad.top + plotH + 6);
    }
  });

  // Vertical marker at current iteration
  if (activeIndex >= 0 && activeIndex < iterations.length) {
    const ax = xPos(activeIndex);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ax, pad.top);
    ctx.lineTo(ax, pad.top + plotH);
    ctx.stroke();
    ctx.restore();
  }

  // Series lines
  series.forEach((s) => {
    if (!s.visible) return;
    ctx.strokeStyle = s.color;
    ctx.fillStyle = s.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    s.values.forEach((v, idx) => {
      const px = xPos(idx);
      const py = yPos(v);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    if (activeIndex >= 0 && activeIndex < s.values.length) {
      ctx.beginPath();
      ctx.arc(xPos(activeIndex), yPos(s.values[activeIndex]), 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Legend
  let lx = pad.left + 8;
  const ly = pad.top + 8;
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  series.forEach((s) => {
    if (!s.visible) return;
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, ly - 4, 10, 8);
    ctx.fillStyle = '#c9d1d9';
    ctx.fillText(s.label, lx + 14, ly);
    lx += ctx.measureText(s.label).width + 26;
  });

  ctx.fillStyle = '#8b949e';
  ctx.textAlign = 'center';
  ctx.fillText(xLabel, pad.left + plotW / 2, h - 10);

  ctx.save();
  ctx.translate(14, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

export function createThermalAnalyticsController({
  metadata,
  materials,
  frames,
  getBuildings,
  onSelectFrameIndex,
}) {
  const cached = precomputeAllFrameAnalytics(frames, materials, metadata.ambient_temp_c);
  const visibleMaterials = [true, true, true, true, true];
  let hotThreshold = 42.0;
  let lastIndex = 0;

  const dom = {
    iterBadge: document.getElementById('an-iter-badge'),
    iterSlider: document.getElementById('an-iter-slider'),
    min: document.getElementById('an-min'),
    max: document.getElementById('an-max'),
    avg: document.getElementById('an-avg'),
    delta: document.getElementById('an-delta'),
    above42: document.getElementById('an-above42'),
    below295: document.getElementById('an-below295'),
    totalCells: document.getElementById('an-total-cells'),
    matHottest: document.getElementById('an-mat-hottest'),
    matCoolest: document.getElementById('an-mat-coolest'),
    matTableBody: document.getElementById('an-mat-table-body'),
    hotThreshInput: document.getElementById('an-hot-thresh'),
    hotThreshVal: document.getElementById('an-hot-thresh-val'),
    hotCount: document.getElementById('an-hot-count'),
    hotPct: document.getElementById('an-hot-pct'),
    coolCount: document.getElementById('an-cool-count'),
    coolPct: document.getElementById('an-cool-pct'),
    clusterSize: document.getElementById('an-cluster-size'),
    hottestCell: document.getElementById('an-hottest-cell'),
    hottestBldg: document.getElementById('an-hottest-bldg'),
    matToggleBtns: Array.from(document.querySelectorAll('.an-mat-toggle')),
    chartMatBar: document.getElementById('chart-an-mat-bar'),
    chartHist: document.getElementById('chart-an-hist'),
    chartCityProg: document.getElementById('chart-an-city-prog'),
    chartMatProg: document.getElementById('chart-an-mat-prog'),
  };

  dom.iterSlider.max = String(frames.length - 1);
  dom.iterSlider.disabled = false;
  dom.iterSlider.addEventListener('input', (e) => {
    const idx = parseInt(e.target.value, 10);
    if (onSelectFrameIndex) onSelectFrameIndex(idx);
  });

  dom.hotThreshInput.addEventListener('input', (e) => {
    hotThreshold = parseFloat(e.target.value);
    dom.hotThreshVal.textContent = `${hotThreshold.toFixed(1)} °C`;
    updateHotspotAnalytics(lastIndex);
  });

  dom.matToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mId = parseInt(btn.dataset.mat, 10);
      visibleMaterials[mId] = !visibleMaterials[mId];
      btn.classList.toggle('active', visibleMaterials[mId]);
      renderCharts(lastIndex);
    });
  });

  function updateHotspotAnalytics(frameIdx) {
    const frame = frames[frameIdx];
    const total = frame.length;
    let hotCnt = 0;
    let coolCnt = 0;
    for (let i = 0; i < total; i++) {
      if (frame[i] >= hotThreshold) hotCnt++;
      if (frame[i] <= 29.5) coolCnt++;
    }

    const buildings = getBuildings ? getBuildings() : [];
    const summary = computeHotspotSummary(frame, materials, buildings, metadata.width, metadata.height);

    dom.hotCount.textContent = `${hotCnt.toLocaleString()} cells`;
    dom.hotPct.textContent = `${((hotCnt / total) * 100.0).toFixed(2)}%`;
    dom.coolCount.textContent = `${coolCnt.toLocaleString()} cells`;
    dom.coolPct.textContent = `${((coolCnt / total) * 100.0).toFixed(2)}%`;
    dom.clusterSize.textContent = summary.largestCluster
      ? `${summary.largestCluster.size.toLocaleString()} cells`
      : '0 cells (<42°C)';
    dom.hottestCell.textContent = `(${summary.hottestCell.x}, ${summary.hottestCell.y}) • ${summary.hottestCell.temp.toFixed(2)} °C`;
    dom.hottestBldg.textContent = summary.hottestBuilding
      ? `#${summary.hottestBuilding.id} • ${summary.hottestBuilding.avgTemp.toFixed(2)} °C`
      : '--';
  }

  function renderCharts(frameIdx) {
    const stats = cached[frameIdx];
    if (!stats) return;

    drawBarChart(dom.chartMatBar, {
      labels: stats.byMaterial.map((m) => m.name),
      values: stats.byMaterial.map((m) => m.avg),
      colors: stats.byMaterial.map((m) => m.color),
      yLabel: 'Avg Temp (°C)',
      xLabel: 'Surface Material',
      yMin: 26.0,
      valueFormat: (v) => `${v.toFixed(2)}°C`,
    });

    drawBarChart(dom.chartHist, {
      labels: HIST_BINS.map((b) => b.label),
      values: Array.from(stats.histCounts),
      colors: HIST_BINS.map((b) => b.color),
      yLabel: 'Grid Cells',
      xLabel: 'Temperature Bin (°C)',
      yMin: 0,
      valueFormat: (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)),
    });

    drawProgressionChart(dom.chartCityProg, {
      iterations: metadata.frame_iterations,
      activeIndex: frameIdx,
      yLabel: 'Temperature (°C)',
      xLabel: 'Simulation Iteration',
      series: [
        { label: 'Max City Temp', color: '#ef4444', visible: true, values: cached.map((c) => c.maxTemp) },
        { label: 'Avg City Temp', color: '#f59e0b', visible: true, values: cached.map((c) => c.avgTemp) },
      ],
    });

    drawProgressionChart(dom.chartMatProg, {
      iterations: metadata.frame_iterations,
      activeIndex: frameIdx,
      yLabel: 'Avg Temp (°C)',
      xLabel: 'Simulation Iteration',
      series: MATERIAL_META.map((m) => ({
        label: m.name,
        color: m.color,
        visible: visibleMaterials[m.id],
        values: cached.map((c) => c.byMaterial[m.id].avg),
      })),
    });
  }

  function update(frameIdx) {
    lastIndex = frameIdx;
    const stats = cached[frameIdx];
    if (!stats) return;

    const iter = metadata.frame_iterations[frameIdx];
    dom.iterBadge.textContent = `Iteration ${iter} / ${metadata.iterations}`;
    dom.iterSlider.value = String(frameIdx);

    dom.min.textContent = `${stats.minTemp.toFixed(2)} °C`;
    dom.max.textContent = `${stats.maxTemp.toFixed(2)} °C`;
    dom.avg.textContent = `${stats.avgTemp.toFixed(2)} °C`;
    dom.delta.textContent = `+${stats.avgDelta.toFixed(2)} °C`;
    dom.above42.textContent = `${stats.above42.toLocaleString()} (${stats.above42Pct.toFixed(2)}%)`;
    dom.below295.textContent = `${stats.below295.toLocaleString()} cells`;
    dom.totalCells.textContent = stats.totalCells.toLocaleString();

    // Hottest and coolest material by actual calculated average
    let hottestM = stats.byMaterial[0];
    let coolestM = stats.byMaterial[0];
    stats.byMaterial.forEach((m) => {
      if (m.avg > hottestM.avg) hottestM = m;
      if (m.avg < coolestM.avg) coolestM = m;
    });
    dom.matHottest.textContent = `${hottestM.name} (${hottestM.avg.toFixed(2)} °C)`;
    dom.matCoolest.textContent = `${coolestM.name} (${coolestM.avg.toFixed(2)} °C)`;

    dom.matTableBody.innerHTML = '';
    stats.byMaterial.forEach((m) => {
      const tr = document.createElement('tr');
      const tag = m.id === hottestM.id
        ? ' <span class="tag-hot">Hottest</span>'
        : (m.id === coolestM.id ? ' <span class="tag-cool">Coolest</span>' : '');
      tr.innerHTML = `
        <td><span class="swatch" style="background:${m.color}; display:inline-block; vertical-align:middle; margin-right:6px;"></span>${m.name}${tag}</td>
        <td>${m.count.toLocaleString()}</td>
        <td>${m.avg.toFixed(2)} °C</td>
        <td>${m.min.toFixed(2)} °C</td>
        <td>${m.max.toFixed(2)} °C</td>
        <td>+${m.avgDelta.toFixed(2)} °C</td>
      `;
      dom.matTableBody.appendChild(tr);
    });

    updateHotspotAnalytics(frameIdx);

    if (!document.getElementById('view-analytics').classList.contains('hidden')) {
      renderCharts(frameIdx);
    }
  }

  window.addEventListener('resize', () => {
    if (!document.getElementById('view-analytics').classList.contains('hidden')) {
      renderCharts(lastIndex);
    }
  });

  return {
    update,
    renderCharts: () => renderCharts(lastIndex),
    getCachedFrameStats: (idx) => cached[idx],
  };
}
