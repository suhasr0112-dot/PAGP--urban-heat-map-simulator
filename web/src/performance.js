// OpenMP Performance Analysis module
// Reads /benchmark_data/benchmark_results.csv and renders charts,
// interactive Serial vs OpenMP comparison, table, and validation panel.

const SERIES_COLORS = ['#94a3b8', '#60a5fa', '#34d399', '#f59e0b', '#f87171'];

function parseBenchmarkCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim());
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim());
    if (cols.length !== headers.length) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx];
    });
    rows.push({
      gridSize: parseInt(obj.grid_size, 10),
      iterations: parseInt(obj.iterations, 10),
      mode: obj.mode,
      threads: parseInt(obj.threads, 10),
      repeats: obj.repeats ? parseInt(obj.repeats, 10) : 3,
      medianMs: parseFloat(obj.median_ms),
      minMs: obj.min_ms ? parseFloat(obj.min_ms) : parseFloat(obj.median_ms),
      avgMs: obj.avg_ms ? parseFloat(obj.avg_ms) : parseFloat(obj.median_ms),
      speedupCsv: parseFloat(obj.speedup),
      efficiencyCsv: parseFloat(obj.efficiency_pct),
      maxAbsError: parseFloat(obj.max_abs_error),
      meanAbsError: obj.mean_abs_error ? parseFloat(obj.mean_abs_error) : 0.0,
      rmse: obj.rmse ? parseFloat(obj.rmse) : 0.0,
      valid: obj.valid === 'PASS',
    });
  }
  return rows;
}

function setupCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 520;
  const h = canvas.clientHeight || 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawLineChart(canvas, { xValues, series, yLabel, xLabel, refLine = null }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { top: 18, right: 16, bottom: 38, left: 62 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  ctx.clearRect(0, 0, w, h);

  let yMax = 0;
  series.forEach((s) => {
    s.values.forEach((v) => {
      if (Number.isFinite(v) && v > yMax) yMax = v;
    });
  });
  if (refLine) {
    refLine.values.forEach((v) => {
      if (v > yMax) yMax = v;
    });
  }
  yMax = yMax > 0 ? yMax * 1.12 : 1;

  // Gridlines & Y ticks
  ctx.strokeStyle = '#262c36';
  ctx.fillStyle = '#8b949e';
  ctx.font = '11px ui-monospace, Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  const yTicks = 5;
  for (let i = 0; i <= yTicks; i++) {
    const val = (yMax * i) / yTicks;
    const py = pad.top + plotH - (plotH * i) / yTicks;
    ctx.beginPath();
    ctx.moveTo(pad.left, py);
    ctx.lineTo(pad.left + plotW, py);
    ctx.stroke();
    const label = val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val >= 10 ? val.toFixed(0) : val.toFixed(2);
    ctx.fillText(label, pad.left - 8, py);
  }

  // Axes
  ctx.strokeStyle = '#484f58';
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  const xPos = (idx) =>
    xValues.length === 1 ? pad.left + plotW / 2 : pad.left + (plotW * idx) / (xValues.length - 1);
  const yPos = (val) => pad.top + plotH - (val / yMax) * plotH;

  // X ticks
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  xValues.forEach((xv, idx) => {
    const px = xPos(idx);
    ctx.fillStyle = '#8b949e';
    ctx.fillText(String(xv), px, pad.top + plotH + 6);
  });

  // Axis labels
  ctx.fillStyle = '#8b949e';
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(xLabel, pad.left + plotW / 2, h - 14);

  ctx.save();
  ctx.translate(14, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();

  // Reference line (dashed)
  if (refLine) {
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#6e7681';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    refLine.values.forEach((v, idx) => {
      const px = xPos(idx);
      const py = yPos(v);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();
  }

  // Data series
  series.forEach((s) => {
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

    s.values.forEach((v, idx) => {
      ctx.beginPath();
      ctx.arc(xPos(idx), yPos(v), 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // Legend (top-left inside plot)
  let lx = pad.left + 10;
  let ly = pad.top + 8;
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const allLegend = refLine ? [...series, { label: refLine.label, color: '#6e7681' }] : series;
  allLegend.forEach((item) => {
    ctx.fillStyle = item.color;
    ctx.fillRect(lx, ly - 4, 10, 8);
    ctx.fillStyle = '#c9d1d9';
    ctx.fillText(item.label, lx + 14, ly);
    lx += ctx.measureText(item.label).width + 26;
    if (lx > w - 80) {
      lx = pad.left + 10;
      ly += 16;
    }
  });
}

function drawComparisonBarChart(canvas, serialMs, ompMs, threads, gridSize) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { top: 24, right: 20, bottom: 34, left: 64 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  ctx.clearRect(0, 0, w, h);

  const yMax = Math.max(serialMs, ompMs) * 1.18 || 1;

  ctx.strokeStyle = '#262c36';
  ctx.fillStyle = '#8b949e';
  ctx.font = '11px ui-monospace, Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let i = 0; i <= 4; i++) {
    const val = (yMax * i) / 4;
    const py = pad.top + plotH - (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, py);
    ctx.lineTo(pad.left + plotW, py);
    ctx.stroke();
    ctx.fillText(val >= 100 ? val.toFixed(0) : val.toFixed(1), pad.left - 8, py);
  }

  ctx.strokeStyle = '#484f58';
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  const bars = [
    { label: `Serial (${gridSize}×${gridSize})`, val: serialMs, color: '#94a3b8' },
    { label: `OpenMP (${threads}T)`, val: ompMs, color: '#3b82f6' },
  ];

  const barW = Math.min(72, plotW * 0.25);
  bars.forEach((b, idx) => {
    const cx = pad.left + plotW * (idx === 0 ? 0.3 : 0.7);
    const bh = (b.val / yMax) * plotH;
    const bx = cx - barW / 2;
    const by = pad.top + plotH - bh;

    ctx.fillStyle = b.color;
    ctx.fillRect(bx, by, barW, bh);

    ctx.fillStyle = '#e6edf3';
    ctx.font = '11px ui-monospace, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`${b.val.toFixed(2)} ms`, cx, by - 4);

    ctx.fillStyle = '#8b949e';
    ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(b.label, cx, pad.top + plotH + 8);
  });
}

export async function initPerformanceAnalysis() {
  const statusEl = document.getElementById('perf-status');
  try {
    const resp = await fetch('/benchmark_data/benchmark_results.csv');
    if (!resp.ok) throw new Error('Failed to load benchmark_results.csv');
    const rows = parseBenchmarkCsv(await resp.text());
    if (!rows.length) throw new Error('Benchmark CSV is empty');

    const gridSizes = [...new Set(rows.map((r) => r.gridSize))].sort((a, b) => a - b);
    const threadCounts = [1, 2, 4, 8];

    // Index lookup helpers
    const findRow = (size, mode, threads) =>
      rows.find((r) => r.gridSize === size && r.mode === mode && r.threads === threads);

    const serialTime = (size) => findRow(size, 'Serial', 1)?.medianMs ?? NaN;

    // 1. Grid Size vs Execution Time
    const renderAllCharts = () => {
      drawLineChart(document.getElementById('chart-grid-time'), {
        xValues: gridSizes.map((s) => `${s}×${s}`),
        xLabel: 'Grid Size',
        yLabel: 'Median Time (ms)',
        series: [
          {
            label: 'Serial',
            color: SERIES_COLORS[0],
            values: gridSizes.map((s) => serialTime(s)),
          },
          ...threadCounts.map((t, i) => ({
            label: `OMP ${t}T`,
            color: SERIES_COLORS[i + 1],
            values: gridSizes.map((s) => findRow(s, 'OpenMP', t)?.medianMs ?? NaN),
          })),
        ],
      });

      // 2. Thread Count vs Execution Time
      drawLineChart(document.getElementById('chart-thread-time'), {
        xValues: threadCounts.map((t) => `${t}T`),
        xLabel: 'OpenMP Thread Count',
        yLabel: 'Median Time (ms)',
        series: gridSizes.map((s, i) => ({
          label: `${s}×${s}`,
          color: SERIES_COLORS[i + 1],
          values: threadCounts.map((t) => findRow(s, 'OpenMP', t)?.medianMs ?? NaN),
        })),
      });

      // 3. Speedup S(p) = T_serial / T_omp(p)
      drawLineChart(document.getElementById('chart-speedup'), {
        xValues: threadCounts.map((t) => `${t}T`),
        xLabel: 'OpenMP Thread Count (p)',
        yLabel: 'Speedup S(p)',
        series: gridSizes.map((s, i) => ({
          label: `${s}×${s}`,
          color: SERIES_COLORS[i + 1],
          values: threadCounts.map((t) => {
            const ts = serialTime(s);
            const tp = findRow(s, 'OpenMP', t)?.medianMs;
            return ts && tp ? ts / tp : NaN;
          }),
        })),
        refLine: { label: 'Ideal Linear', values: threadCounts },
      });

      // 4. Parallel Efficiency E(p) = S(p) / p * 100
      drawLineChart(document.getElementById('chart-efficiency'), {
        xValues: threadCounts.map((t) => `${t}T`),
        xLabel: 'OpenMP Thread Count (p)',
        yLabel: 'Efficiency (%)',
        series: gridSizes.map((s, i) => ({
          label: `${s}×${s}`,
          color: SERIES_COLORS[i + 1],
          values: threadCounts.map((t) => {
            const ts = serialTime(s);
            const tp = findRow(s, 'OpenMP', t)?.medianMs;
            return ts && tp ? (ts / tp / t) * 100.0 : NaN;
          }),
        })),
        refLine: { label: 'Ideal 100%', values: threadCounts.map(() => 100) },
      });

      updateComparison();
    };

    // Interactive Comparison Selectors
    const sizeSelect = document.getElementById('perf-size-select');
    const threadSelect = document.getElementById('perf-thread-select');
    const compSerial = document.getElementById('comp-serial-ms');
    const compOmp = document.getElementById('comp-omp-ms');
    const compSpeedup = document.getElementById('comp-speedup');
    const compImprove = document.getElementById('comp-improve');
    const compBarCanvas = document.getElementById('chart-compare-bar');

    function updateComparison() {
      const size = parseInt(sizeSelect.value, 10);
      const threads = parseInt(threadSelect.value, 10);
      const sRow = findRow(size, 'Serial', 1);
      const oRow = findRow(size, 'OpenMP', threads);

      if (!sRow || !oRow) {
        compSerial.textContent = 'Unavailable';
        compOmp.textContent = 'Unavailable';
        compSpeedup.textContent = '--';
        compImprove.textContent = '--';
        return;
      }

      const speedup = sRow.medianMs / oRow.medianMs;
      const pctImprove = ((sRow.medianMs - oRow.medianMs) / sRow.medianMs) * 100.0;

      compSerial.textContent = `${sRow.medianMs.toFixed(2)} ms`;
      compOmp.textContent = `${oRow.medianMs.toFixed(2)} ms`;
      compSpeedup.textContent = `${speedup.toFixed(2)}×`;
      compImprove.textContent = `${pctImprove >= 0 ? '+' : ''}${pctImprove.toFixed(1)}%`;

      drawComparisonBarChart(compBarCanvas, sRow.medianMs, oRow.medianMs, threads, size);
    }

    sizeSelect.addEventListener('change', updateComparison);
    threadSelect.addEventListener('change', updateComparison);

    // Populate Benchmark Table (highlight fastest configuration per grid size)
    const tbody = document.getElementById('perf-table-body');
    tbody.innerHTML = '';

    gridSizes.forEach((size) => {
      const group = rows.filter((r) => r.gridSize === size);
      const minTime = Math.min(...group.map((r) => r.medianMs));
      const ts = serialTime(size);

      group.forEach((r) => {
        const isFastest = Math.abs(r.medianMs - minTime) < 1e-6;
        const speedup = ts / r.medianMs;
        const effPct = r.mode === 'Serial' ? 100.0 : (speedup / r.threads) * 100.0;

        const tr = document.createElement('tr');
        if (isFastest) tr.className = 'fastest-row';
        tr.innerHTML = `
          <td>${r.gridSize} × ${r.gridSize}</td>
          <td>${r.mode}${isFastest ? ' <span class="fastest-tag">Fastest</span>' : ''}</td>
          <td>${r.threads}</td>
          <td>${r.medianMs.toFixed(2)} ms</td>
          <td>${r.minMs.toFixed(2)} / ${r.avgMs.toFixed(2)} ms</td>
          <td>${speedup.toFixed(2)}×</td>
          <td>${effPct.toFixed(2)}%</td>
        `;
        tbody.appendChild(tr);
      });
    });

    // Populate Numerical Validation Panel from actual benchmark results
    const maxErrOverall = Math.max(...rows.map((r) => r.maxAbsError));
    const meanErrOverall = Math.max(...rows.map((r) => r.meanAbsError));
    const rmseOverall = Math.max(...rows.map((r) => r.rmse));
    const allValid = rows.every((r) => r.valid) && maxErrOverall <= 1e-12;
    document.getElementById('val-max-err').textContent = `${maxErrOverall.toExponential(3)} °C`;
    document.getElementById('val-mean-err').textContent = `${meanErrOverall.toExponential(3)} °C`;
    document.getElementById('val-rmse').textContent = `${rmseOverall.toExponential(3)} °C`;
    document.getElementById('val-finite').textContent = allValid ? 'PASS' : 'FAIL';
    document.getElementById('val-boundary').textContent = allValid ? 'PASS (27.0 °C)' : 'FAIL';
    const valOverall = document.getElementById('val-overall');
    valOverall.textContent = allValid ? 'PASS' : 'FAIL';
    valOverall.className = `badge ${allValid ? 'badge-ready' : 'badge-error'}`;

    statusEl.textContent = `Loaded ${rows.length} measured configurations`;
    statusEl.className = 'badge badge-ready';

    // Re-render when tab becomes visible or window resizes
    window.addEventListener('resize', () => {
      if (!document.getElementById('view-performance').classList.contains('hidden')) {
        renderAllCharts();
      }
    });

    return { renderAllCharts };
  } catch (err) {
    console.error(err);
    statusEl.textContent = `Error: ${err.message}`;
    statusEl.className = 'badge badge-error';
    return { renderAllCharts: () => {} };
  }
}
