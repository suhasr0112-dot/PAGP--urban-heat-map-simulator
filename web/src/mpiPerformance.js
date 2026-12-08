// MPI Performance Analysis & Serial vs OpenMP vs MPI Comparison Module
// Fetches /benchmark_data/mpi_benchmarks.json and /benchmark_data/benchmark_results.csv.
// Never invents dummy numbers: displays an explicit unavailable state if MPI JSON is absent.

const PROC_COLORS = ['#94a3b8', '#38bdf8', '#22c55e', '#f59e0b'];

function setupCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 500;
  const h = canvas.clientHeight || 235;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawLineChart(canvas, { xValues, series, yLabel, xLabel, refLine = null }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { top: 22, right: 16, bottom: 38, left: 60 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  ctx.clearRect(0, 0, w, h);

  let yMax = 0;
  series.forEach((s) => s.values.forEach((v) => { if (Number.isFinite(v) && v > yMax) yMax = v; }));
  if (refLine) refLine.values.forEach((v) => { if (v > yMax) yMax = v; });
  yMax = yMax > 0 ? yMax * 1.14 : 1;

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
    const label = val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val >= 10 ? val.toFixed(0) : val.toFixed(2);
    ctx.fillText(label, pad.left - 8, py);
  }

  ctx.strokeStyle = '#484f58';
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  const xPos = (idx) => xValues.length === 1 ? pad.left + plotW / 2 : pad.left + (plotW * idx) / (xValues.length - 1);
  const yPos = (val) => pad.top + plotH - (val / yMax) * plotH;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  xValues.forEach((xv, idx) => {
    ctx.fillStyle = '#8b949e';
    ctx.fillText(String(xv), xPos(idx), pad.top + plotH + 6);
  });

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

  series.forEach((s) => {
    ctx.strokeStyle = s.color;
    ctx.fillStyle = s.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    let started = false;
    s.values.forEach((v, idx) => {
      if (!Number.isFinite(v)) return;
      const px = xPos(idx);
      const py = yPos(v);
      if (!started) { ctx.moveTo(px, py); started = true; }
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    s.values.forEach((v, idx) => {
      if (!Number.isFinite(v)) return;
      ctx.beginPath();
      ctx.arc(xPos(idx), yPos(v), 3.8, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  let lx = pad.left + 8;
  const ly = pad.top + 8;
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const allLeg = refLine ? [...series, { label: refLine.label, color: '#6e7681' }] : series;
  allLeg.forEach((item) => {
    ctx.fillStyle = item.color;
    ctx.fillRect(lx, ly - 4, 10, 8);
    ctx.fillStyle = '#c9d1d9';
    ctx.fillText(item.label, lx + 14, ly);
    lx += ctx.measureText(item.label).width + 24;
  });

  ctx.fillStyle = '#8b949e';
  ctx.textAlign = 'center';
  ctx.fillText(xLabel, pad.left + plotW / 2, h - 12);

  ctx.save();
  ctx.translate(14, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function drawBarChart(canvas, { labels, values, colors, yLabel, suffix }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { top: 24, right: 14, bottom: 38, left: 56 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  ctx.clearRect(0, 0, w, h);

  const validVals = values.filter(Number.isFinite);
  const yMax = validVals.length ? Math.max(...validVals) * 1.18 : 1;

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
    ctx.fillText(val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val >= 10 ? val.toFixed(0) : val.toFixed(2), pad.left - 8, py);
  }

  ctx.strokeStyle = '#484f58';
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  const slotW = plotW / labels.length;
  const barW = Math.min(44, slotW * 0.62);

  labels.forEach((lbl, idx) => {
    const val = values[idx];
    const cx = pad.left + slotW * (idx + 0.5);
    if (Number.isFinite(val)) {
      const bh = (val / yMax) * plotH;
      const by = pad.top + plotH - bh;
      ctx.fillStyle = colors[idx];
      ctx.fillRect(cx - barW / 2, by, barW, bh);

      ctx.fillStyle = '#e6edf3';
      ctx.font = '10.5px ui-monospace, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`${val >= 100 ? val.toFixed(1) : val.toFixed(2)}${suffix}`, cx, by - 3);
    }
    ctx.fillStyle = '#8b949e';
    ctx.font = '10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(lbl, cx, pad.top + plotH + 6);
  });

  ctx.save();
  ctx.translate(14, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#8b949e';
  ctx.textAlign = 'center';
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function parseOmpCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = line.split(',').map((c) => c.trim());
    const obj = {};
    headers.forEach((h, i) => { obj[h] = cols[i]; });
    return {
      gridSize: parseInt(obj.grid_size, 10),
      iterations: parseInt(obj.iterations, 10),
      mode: obj.mode,
      threads: parseInt(obj.threads, 10),
      medianMs: parseFloat(obj.median_ms),
      speedup: parseFloat(obj.speedup),
      efficiencyPct: parseFloat(obj.efficiency_pct),
      maxAbsError: parseFloat(obj.max_abs_error),
      meanAbsError: obj.mean_abs_error ? parseFloat(obj.mean_abs_error) : 0.0,
      rmse: obj.rmse ? parseFloat(obj.rmse) : 0.0,
      valid: obj.valid,
    };
  });
}

export async function initMpiPerformanceAnalysis() {
  const statusEl = document.getElementById('mpi-status');
  const gridSelect = document.getElementById('mpi-grid-select');
  const unavailBanner = document.getElementById('mpi-unavail-banner');

  let ompRows = [];
  let mpiData = null;

  try {
    const ompResp = await fetch('/benchmark_data/benchmark_results.csv');
    if (ompResp.ok) ompRows = parseOmpCsv(await ompResp.text());
  } catch (e) {
    console.warn('Could not load OpenMP CSV:', e);
  }

  try {
    const mpiResp = await fetch('/benchmark_data/mpi_benchmarks.json');
    if (mpiResp.ok) {
      const json = await mpiResp.json();
      if (json && Array.isArray(json.records) && json.records.length > 0) {
        mpiData = json;
      }
    }
  } catch (e) {
    console.warn('MPI benchmarks JSON not available:', e);
  }

  if (!mpiData) {
    statusEl.textContent = 'Benchmarks Pending (Run run_mpi.bat --benchmark)';
    statusEl.className = 'badge badge-loading';
    unavailBanner.classList.remove('hidden');
    document.getElementById('mpi-kpi-status').textContent = 'Not Executed';
    document.getElementById('mpi-kpi-procs').textContent = '1, 2, 4 (Configured)';
    document.getElementById('mpi-kpi-best-time').textContent = 'Unavailable';
    document.getElementById('mpi-kpi-best-speedup').textContent = 'Unavailable';
    document.getElementById('mpi-kpi-best-eff').textContent = 'Unavailable';
    document.getElementById('mpi-kpi-correctness').textContent = 'Pending';
    return { renderAllCharts: () => {} };
  }

  unavailBanner.classList.add('hidden');
  const records = mpiData.records;
  const procCounts = mpiData.process_counts_tested;
  const gridSizes = mpiData.grid_sizes_tested;

  const mpiTime = (r) => (r && Number.isFinite(r.median_ms) ? r.median_ms : r?.avg_ms);

  // Populate overview KPIs from actual measured records
  const bestTimeRec = records.reduce((a, b) => (mpiTime(b) < mpiTime(a) ? b : a));
  const bestSpeedupRec = records.reduce((a, b) => (b.speedup > a.speedup ? b : a));
  const bestEffRec = records.reduce((a, b) => (b.efficiency_pct > a.efficiency_pct ? b : a));
  const allValid = records.every((r) => r.status === 'PASS' && r.max_abs_error <= 1e-12);

  statusEl.textContent = `Loaded ${records.length} MPI benchmark records`;
  statusEl.className = 'badge badge-ready';

  document.getElementById('mpi-kpi-status').textContent = mpiData.mpi_implementation || 'Verified';
  document.getElementById('mpi-kpi-procs').textContent = procCounts.join(', ');
  document.getElementById('mpi-kpi-best-time').textContent = `${mpiTime(bestTimeRec).toFixed(2)} ms (${bestTimeRec.grid_size}, ${bestTimeRec.processes}P)`;
  document.getElementById('mpi-kpi-best-speedup').textContent = `${bestSpeedupRec.speedup.toFixed(2)}× (${bestSpeedupRec.grid_size}, ${bestSpeedupRec.processes}P)`;
  document.getElementById('mpi-kpi-best-eff').textContent = `${bestEffRec.efficiency_pct.toFixed(1)}% (${bestEffRec.grid_size}, ${bestEffRec.processes}P)`;
  document.getElementById('mpi-kpi-correctness').textContent = allValid ? 'ALL PASS' : 'CHECK FAIL';

  const findMpi = (size, procs) => records.find((r) => r.grid_size === size && r.processes === procs);

  function renderAllCharts() {
    const selectedSize = parseInt(gridSelect.value, 10);

    // B1. MPI Execution Time for 1, 2, 4 processes (selected grid)
    drawBarChart(document.getElementById('chart-mpi-proc-time'), {
      labels: procCounts.map((p) => `${p} Process${p > 1 ? 'es' : ''}`),
      values: procCounts.map((p) => mpiTime(findMpi(selectedSize, p)) ?? NaN),
      colors: ['#94a3b8', '#38bdf8', '#22c55e'],
      yLabel: 'Median Runtime (ms)',
      suffix: ' ms',
    });

    // B2. MPI Speedup vs Process Count across all grid sizes
    drawLineChart(document.getElementById('chart-mpi-speedup'), {
      xValues: procCounts.map((p) => `${p}P`),
      xLabel: 'MPI Process Count (p)',
      yLabel: 'Speedup S(p)',
      series: gridSizes.map((s, i) => ({
        label: `${s}×${s}`,
        color: PROC_COLORS[i % PROC_COLORS.length],
        values: procCounts.map((p) => findMpi(s, p)?.speedup ?? NaN),
      })),
      refLine: { label: 'Ideal Linear', values: procCounts },
    });

    // B3. MPI Parallel Efficiency vs Process Count
    drawLineChart(document.getElementById('chart-mpi-eff'), {
      xValues: procCounts.map((p) => `${p}P`),
      xLabel: 'MPI Process Count (p)',
      yLabel: 'Efficiency (%)',
      series: gridSizes.map((s, i) => ({
        label: `${s}×${s}`,
        color: PROC_COLORS[i % PROC_COLORS.length],
        values: procCounts.map((p) => findMpi(s, p)?.efficiency_pct ?? NaN),
      })),
      refLine: { label: 'Ideal 100%', values: procCounts.map(() => 100) },
    });

    // B4. Runtime comparison across grid sizes
    drawLineChart(document.getElementById('chart-mpi-grid-time'), {
      xValues: gridSizes.map((s) => `${s}×${s}`),
      xLabel: 'Grid Size',
      yLabel: 'Median Runtime (ms)',
      series: procCounts.map((p, i) => ({
        label: `MPI ${p}P`,
        color: PROC_COLORS[(i + 1) % PROC_COLORS.length],
        values: gridSizes.map((s) => mpiTime(findMpi(s, p)) ?? NaN),
      })),
    });

    // C. Serial vs OpenMP vs MPI Comparison for selectedSize (matching iterations=500)
    const mpi1 = findMpi(selectedSize, 1);
    const mpi2 = findMpi(selectedSize, 2);
    const mpi4 = findMpi(selectedSize, 4);

    const ompSerial = ompRows.find((r) => r.gridSize === selectedSize && r.mode === 'Serial');
    const ompCandidates = ompRows.filter((r) => r.gridSize === selectedSize && r.mode === 'OpenMP');
    const bestOmp = ompCandidates.length
      ? ompCandidates.reduce((a, b) => (b.medianMs < a.medianMs ? b : a))
      : null;

    const mpiSerialMs = mpi1?.serial_ms ?? NaN;
    const ompSerialMs = ompSerial?.medianMs ?? NaN;
    const bestOmpSpeedup = (bestOmp && Number.isFinite(ompSerialMs))
      ? (ompSerialMs / bestOmp.medianMs)
      : (bestOmp?.speedup ?? NaN);
    const bestOmpEff = (bestOmp && Number.isFinite(bestOmpSpeedup))
      ? (bestOmpSpeedup / bestOmp.threads) * 100.0
      : (bestOmp?.efficiencyPct ?? NaN);

    document.getElementById('cmp3-serial').textContent = Number.isFinite(mpiSerialMs) ? `${mpiSerialMs.toFixed(2)} ms` : '--';
    document.getElementById('cmp3-omp-serial').textContent = Number.isFinite(ompSerialMs) ? `${ompSerialMs.toFixed(2)} ms` : '--';
    document.getElementById('cmp3-omp').textContent = bestOmp
      ? `${bestOmp.medianMs.toFixed(2)} ms (${bestOmp.threads}T)`
      : '--';
    document.getElementById('cmp3-mpi1').textContent = mpi1 ? `${mpiTime(mpi1).toFixed(2)} ms` : '--';
    document.getElementById('cmp3-mpi2').textContent = mpi2 ? `${mpiTime(mpi2).toFixed(2)} ms` : '--';
    document.getElementById('cmp3-mpi4').textContent = mpi4 ? `${mpiTime(mpi4).toFixed(2)} ms` : '--';

    const labels3 = [
      'Serial',
      bestOmp ? `OMP (${bestOmp.threads}T)` : 'OMP Best',
      'MPI (1P)',
      'MPI (2P)',
      'MPI (4P)',
    ];
    const colors3 = ['#94a3b8', '#f59e0b', '#60a5fa', '#38bdf8', '#22c55e'];

    drawBarChart(document.getElementById('chart-cmp3-time'), {
      labels: labels3,
      values: [
        mpiSerialMs,
        bestOmp?.medianMs ?? NaN,
        mpiTime(mpi1) ?? NaN,
        mpiTime(mpi2) ?? NaN,
        mpiTime(mpi4) ?? NaN,
      ],
      colors: colors3,
      yLabel: 'Median Time (ms)',
      suffix: ' ms',
    });

    drawBarChart(document.getElementById('chart-cmp3-speedup'), {
      labels: labels3,
      values: [
        1.0,
        bestOmpSpeedup,
        mpi1?.speedup ?? NaN,
        mpi2?.speedup ?? NaN,
        mpi4?.speedup ?? NaN,
      ],
      colors: colors3,
      yLabel: 'Speedup',
      suffix: '×',
    });

    drawBarChart(document.getElementById('chart-cmp3-eff'), {
      labels: labels3,
      values: [
        100.0,
        bestOmpEff,
        mpi1?.efficiency_pct ?? NaN,
        mpi2?.efficiency_pct ?? NaN,
        mpi4?.efficiency_pct ?? NaN,
      ],
      colors: colors3,
      yLabel: 'Efficiency (%)',
      suffix: '%',
    });

    // D. Correctness Comparison Table for selectedSize
    const tbody = document.getElementById('mpi-correctness-body');
    tbody.innerHTML = '';
    const corrRows = [
      { impl: 'Serial', cfg: 'Baseline (1 thread)', maxE: '0.000e+00', meanE: '0.000e+00', rmse: '0.000e+00', status: 'PASS' },
    ];
    if (bestOmp) {
      const ompPass = bestOmp.valid === 'PASS' && bestOmp.maxAbsError <= 1e-12;
      corrRows.push({
        impl: 'OpenMP',
        cfg: `${bestOmp.threads} threads (static)`,
        maxE: bestOmp.maxAbsError.toExponential(3),
        meanE: bestOmp.meanAbsError.toExponential(3),
        rmse: bestOmp.rmse.toExponential(3),
        status: ompPass ? 'PASS' : 'FAIL',
      });
    }
    [mpi1, mpi2, mpi4].forEach((m, idx) => {
      const p = [1, 2, 4][idx];
      const mpiPass = m && m.status === 'PASS' && m.max_abs_error <= 1e-12;
      corrRows.push({
        impl: 'MPI',
        cfg: `${p} process${p > 1 ? 'es' : ''}`,
        maxE: m ? m.max_abs_error.toExponential(3) : 'Unavailable',
        meanE: m ? m.mean_abs_error.toExponential(3) : 'Unavailable',
        rmse: m ? m.rmse.toExponential(3) : 'Unavailable',
        status: m ? (mpiPass ? 'PASS' : 'FAIL') : 'N/A',
      });
    });

    corrRows.forEach((cr) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${cr.impl}</td>
        <td>${cr.cfg}</td>
        <td>${cr.maxE}</td>
        <td>${cr.meanE}</td>
        <td>${cr.rmse}</td>
        <td style="color:${cr.status === 'PASS' ? '#4ade80' : '#f87171'}; font-weight:600;">${cr.status}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  gridSelect.addEventListener('change', renderAllCharts);
  window.addEventListener('resize', () => {
    if (!document.getElementById('view-mpi').classList.contains('hidden')) {
      renderAllCharts();
    }
  });

  return { renderAllCharts };
}
