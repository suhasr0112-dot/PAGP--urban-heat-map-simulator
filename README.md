# Parallel Urban Heat Island Simulation Using OpenMP (C++17)

An academic Parallel Algorithms and GPU/Grid Programming (PAGP) project simulating 2D Urban Heat Island (UHI) thermal dynamics in **sequential C++17** and **parallel OpenMP**, with numerical equivalence verification, multi-scale benchmarking, Python visualizations, and a clean CSV/JSON handoff format for future Unity integration.

> **Disclaimer:** This is a **simplified academic thermal model** using **illustrative** material coefficients and abstract grid/time units. It is **not** an experimentally validated weather or microclimate prediction model.

---

## 1. The Urban Heat Island Problem & Simulation Objectives
Urban areas are typically warmer than surrounding rural environments because dark, impervious surfaces (asphalt roads, building rooftops, concrete) absorb solar radiation and dissipate heat slowly, whereas vegetation and water cool their surroundings via shading and evaporation.

**Objectives:**
1. Model 2D spatial temperature evolution across five urban surface materials.
2. Demonstrate heat absorption, 4-neighbor diffusion, and Newtonian cooling toward ambient temperature.
3. Implement a clean sequential C++17 baseline and a race-free OpenMP parallel solver using the **exact same mathematical model**.
4. Verify numerical equivalence between serial and OpenMP solvers across `1, 2, 4, 8` threads within `1e-12 °C`.
5. Benchmark execution time, speedup, and parallel efficiency across `256x256`, `512x512`, `1024x1024`, and `2048x2048` grids.

---

## 2. System Architecture

```text
+-------------------------------------------------------------------+
|                     Shared Core (C++17 Headers)                   |
|  simulation_config.hpp : Material table, SimulationConfig, CFL    |
|  city_grid.hpp         : CityGrid (materials + current/next)      |
|  heat_solver.hpp       : Shared compute_next_cell() + solver APIs |
+---------------------------------+---------------------------------+
                                  |
         +------------------------+------------------------+
         |                                                 |
         v                                                 v
+-------------------------+                     +-------------------------+
|  src/serial_solver.cpp  |                     |   src/omp_solver.cpp    |
|  run_serial_simulation  |                     |   run_omp_simulation    |
|  (Sequential baseline)  |                     |  (#pragma omp parallel) |
+-------------------------+                     +-------------------------+
         |                                                 |
         +------------------------+------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                 Executables & Output Pipeline                     |
|  tests_serial.exe : 4 unit/analytical correctness tests           |
|  serial_sim.exe   : Standalone sequential runner + CSV export     |
|  compare_omp.exe  : Serial vs OpenMP (1,2,4,8T) equivalence + CSV |
|  benchmark.exe    : Multi-grid timing -> benchmark_results.csv    |
|  visualize.py     : Material map, heatmaps, speedup/eff plots     |
+-------------------------------------------------------------------+
```

---

## 3. Mathematical Model & Parameters

### Governing Equation
$$\frac{\partial T}{\partial t} = \alpha \nabla^2 T + H_m - C_m (T - T_a)$$

### Finite-Difference Discretization (`compute_next_cell`)
For each interior cell $(i, j)$ at step $n$:

$$T_{i,j}^{n+1} = T_{i,j}^n + r \left( T_{i-1,j}^n + T_{i+1,j}^n + T_{i,j-1}^n + T_{i,j+1}^n - 4 T_{i,j}^n \right) + \Delta t \cdot Q_m - \Delta t \cdot \gamma_m \left( T_{i,j}^n - T_a \right)$$

where $r = \frac{\alpha \Delta t}{\Delta x^2}$.

### Simulation Parameters (Illustrative)
| Parameter | Value | Meaning |
| :--- | :---: | :--- |
| $T_a$ (`ambient_temp`) | `27.0 °C` | Initial temperature and fixed outer boundary |
| $\alpha$ (`alpha`) | `0.15` | Effective thermal diffusion coefficient (abstract units) |
| $\Delta t$ (`dt`) | `1.0` | Time step size |
| $\Delta x$ (`dx`) | `1.0` | Grid spacing (abstract simulation unit) |
| $r = \alpha \Delta t / \Delta x^2$ | `0.15` | Diffusion number ($r \le 0.25$ satisfied) |
| Stability check | `8r + dt * gamma_max = 1.24 <= 2.0` | Also satisfies `4r + dt * gamma_max = 0.64 <= 1.0` (non-oscillatory) |

### Material Properties (Illustrative)
| ID | Material | $Q_m$ (Absorption) | $\gamma_m$ (Cooling) | Isolated Equilibrium $T_{\text{eq}} = 27 + Q_m/\gamma_m$ |
| :-: | :--- | :---: | :---: | :---: |
| `0` | **Asphalt** | `0.22` | `0.010` | `49.0 °C` |
| `1` | **Rooftops** | `0.18` | `0.012` | `42.0 °C` |
| `2` | **Concrete** | `0.14` | `0.014` | `37.0 °C` |
| `3` | **Vegetation** | `0.04` | `0.025` | `28.6 °C` |
| `4` | **Water** | `0.02` | `0.040` | `27.5 °C` |

---

## 4. City Layout & Boundary Conditions
- **Deterministic City Layout (`src/city_layout.cpp`):** Generated with a fixed `std::mt19937` seed (default `42`) using proportional coordinates: concrete urban base, rectangular rooftop clusters, an asphalt road network, two large vegetation parks, and an elliptical lake with a vegetated shore.
- **Boundary Conditions:** Fixed Dirichlet boundary at `27.0 °C`. Outer border cells (`row == 0`, `row == H-1`, `col == 0`, `col == W-1`) are explicitly preserved at `27.0 °C` every iteration; only interior cells are updated.

---

## 5. Sequential vs. OpenMP Implementation, Double Buffering & Synchronization
- **Double Buffering:** `CityGrid` stores two flat `std::vector<double>` arrays (`current` and `next`). Every step reads exclusively from `current` and writes to `next`, then swaps them in $O(1)$ via `std::swap(grid.current, grid.next)`.
- **Sequential (`src/serial_solver.cpp`):** Updates interior cells row-by-row and swaps buffers each iteration.
- **OpenMP (`src/omp_solver.cpp`):**
  1. Opens **one** `#pragma omp parallel num_threads(threads)` region outside the time-step loop (avoiding per-step thread spawn overhead).
  2. Uses `#pragma omp for schedule(static)` over interior rows (`row = 1 .. H - 2`), assigning disjoint row blocks to each thread (no locks, atomics, or critical sections).
  3. The implicit barrier at the end of `#pragma omp for` ensures all threads finish writing `next` before any buffer swap.
  4. A `#pragma omp single` block swaps `current` and `next` and preserves the boundary of the new `next` buffer; its implicit barrier ensures all threads see the swapped buffers before starting the next step.

---

## 6. Build & Run Instructions (Windows / MSVC)

### Prerequisites
- Visual Studio 2026 (MSVC `cl.exe` with C++17 and OpenMP `/openmp`)
- Python 3 with `numpy` and `matplotlib` (for visualization)

### Build All Executables
```bat
build.bat
```
This compiles `serial_sim.exe`, `tests_serial.exe`, `compare_omp.exe`, and `benchmark.exe` with `/std:c++17 /O2 /EHsc /W4` (and `/openmp` for parallel targets).

### Run Commands
```bat
REM 1. Serial correctness tests (4 tests)
tests_serial.exe

REM 2. Serial vs OpenMP equivalence (1, 2, 4, 8 threads) + CSV export
compare_omp.exe --size 256 --steps 500 --seed 42 --export

REM 3. Standalone serial simulation
serial_sim.exe --size 256 --steps 500 --seed 42

REM 4. Full benchmark suite (256, 512, 1024, 2048)
benchmark.exe

REM 5. Generate Python visualizations
python visualization\visualize.py
```

---

## 7. Measured Correctness & Benchmark Results

All measurements below were recorded on **Intel Core i5-8265U (4 physical cores, 8 logical processors), Windows, MSVC `/O2 /openmp`**. Timing strictly excludes city generation, memory allocation, validation, and CSV I/O.

### Serial Correctness Tests (`tests_serial.exe`)
- Test 1 (Zero-heating uniform ambient remains `27 °C`): **PASS**
- Test 2 (Single-material Asphalt approaches `49 °C` at `1500` steps): **PASS** (`diff = 1.31715e-05 °C`)
- Test 3 (City layout finite, within `[27, 49] °C`, boundary preserved): **PASS**
- Test 4 (Fixed seed determinism): **PASS**

### Serial vs. OpenMP Equivalence (`256 x 256`, `500` steps, `seed = 42`, tolerance `1e-12 °C`)
| Threads | Time (ms) | Speedup | Max Abs Error | Mean Abs Error | Boundary | Equiv | Overall |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Serial | 132.658 | 1.00x | — | — | PASS | — | PASS |
| OpenMP 1T | 143.489 | 0.92x | `0.000e+00` | `0.000e+00` | PASS | PASS | PASS |
| OpenMP 2T | 85.844 | 1.54x | `0.000e+00` | `0.000e+00` | PASS | PASS | PASS |
| OpenMP 4T | 76.814 | 1.72x | `0.000e+00` | `0.000e+00` | PASS | PASS | PASS |
| OpenMP 8T | 83.397 | 1.59x | `0.000e+00` | `0.000e+00` | PASS | PASS | PASS |

### Multi-Grid Benchmark (`benchmark.exe`, `500` iterations, median execution time)
| Grid Size | Mode / Threads | Median Time (ms) | Speedup $S(p)$ | Efficiency $E(p)$ | Max Abs Error | Valid |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **256 x 256** | Serial | 134.53 | 1.00x | 100.00% | — | PASS |
| 256 x 256 | OpenMP 1T | 129.67 | 1.04x | 103.75% | `0.00e+00` | PASS |
| 256 x 256 | OpenMP 2T | 78.05 | 1.72x | 86.19% | `0.00e+00` | PASS |
| 256 x 256 | OpenMP 4T | 75.08 | 1.79x | 44.80% | `0.00e+00` | PASS |
| 256 x 256 | OpenMP 8T | 51.07 | 2.63x | 32.93% | `0.00e+00` | PASS |
| **512 x 512** | Serial | 582.51 | 1.00x | 100.00% | — | PASS |
| 512 x 512 | OpenMP 1T | 659.31 | 0.88x | 88.35% | `0.00e+00` | PASS |
| 512 x 512 | OpenMP 2T | 400.37 | 1.45x | 72.75% | `0.00e+00` | PASS |
| 512 x 512 | OpenMP 4T | 367.04 | 1.59x | 39.68% | `0.00e+00` | PASS |
| 512 x 512 | OpenMP 8T | 368.62 | 1.58x | 19.75% | `0.00e+00` | PASS |
| **1024 x 1024** | Serial | 3118.38 | 1.00x | 100.00% | — | PASS |
| 1024 x 1024 | OpenMP 1T | 3130.45 | 1.00x | 99.61% | `0.00e+00` | PASS |
| 1024 x 1024 | OpenMP 2T | 1996.03 | 1.56x | 78.11% | `0.00e+00` | PASS |
| 1024 x 1024 | OpenMP 4T | 1880.58 | 1.66x | 41.46% | `0.00e+00` | PASS |
| 1024 x 1024 | OpenMP 8T | 1814.85 | 1.72x | 21.48% | `0.00e+00` | PASS |
| **2048 x 2048** | Serial | 10221.47 | 1.00x | 100.00% | — | PASS |
| 2048 x 2048 | OpenMP 1T | 10667.79 | 0.96x | 95.82% | `0.00e+00` | PASS |
| 2048 x 2048 | OpenMP 2T | 7170.81 | 1.43x | 71.27% | `0.00e+00` | PASS |
| 2048 x 2048 | OpenMP 4T | 6185.19 | 1.65x | 41.31% | `0.00e+00` | PASS |
| 2048 x 2048 | OpenMP 8T | 6885.88 | 1.48x | 18.56% | `0.00e+00` | PASS |

**Why speedup plateaus around 1.6x–1.7x (and 8T can be slower than 4T on 2048x2048):**
A 2D 5-point stencil performs very few floating-point operations per byte loaded from memory (low arithmetic intensity). On a 4-core laptop CPU (i5-8265U), 2–4 threads already saturate the shared DDR4 memory bandwidth. Moving from 4 physical cores to 8 logical Hyper-Threads adds contention for cache and memory bus without adding physical memory bandwidth.

---

## 8. Output Directory Structure
```text
results/
├── csv/
│   ├── city_materials_256.csv
│   ├── serial_temp_256.csv
│   ├── omp_temp_256.csv
│   └── metadata_256.json
├── benchmarks/
│   └── benchmark_results.csv
└── plots/
    ├── city_materials_256.png
    ├── temperature_heatmap_256.png
    ├── serial_vs_omp_comparison_256.png
    └── performance_analysis.png
```

---

## 9. Future Unity Integration
The C++ core is decoupled from visualization and ready for Unity integration:
- `results/csv/city_materials_256.csv` provides a `height x width` matrix of integer material IDs (`0=Asphalt`, `1=Rooftops`, `2=Concrete`, `3=Vegetation`, `4=Water`).
- `results/csv/omp_temp_256.csv` (or `serial_temp_256.csv`) provides a matching `height x width` matrix of temperatures in `°C`.
- `results/csv/metadata_256.json` documents grid dimensions, parameters, and material ID mappings.
- A Unity C# loader can parse these matrices (or call a thin C++ DLL wrapper around `initialize_city_grid` + `run_omp_simulation`) to spawn 3D terrain/buildings by material ID and color-map cell temperatures onto a texture or shader.

---

## 10. Presentation Guide (Quick Talking Points)
1. **Problem:** Urban surfaces (asphalt/roofs) trap heat compared to parks/water, creating Urban Heat Islands.
2. **Thermal Model:** 2D finite-difference heat diffusion + material heating - Newtonian cooling toward `27 °C` with fixed `27 °C` rural boundaries.
3. **Why Double Buffering?** Reading `current` and writing `next` prevents threads from reading partially updated neighbor values (zero data races).
4. **Why OpenMP?** Grid cells are independent within each time step; `#pragma omp for schedule(static)` splits rows across CPU cores cleanly.
5. **Synchronization:** One persistent `#pragma omp parallel` region with implicit barriers after `omp for` and `omp single` buffer swap.
6. **Correctness:** Serial and OpenMP (1, 2, 4, 8T) match bit-for-bit (`MaxErr = 0.000e+00 °C`).
7. **Performance Takeaway:** Genuine speedup up to ~1.7x–2.6x, bounded by laptop memory bandwidth and Hyper-Threading contention beyond 4 physical cores.
8. **Limitations:** Simplified 2D model (no 3D wind/airflow, humidity, or diurnal solar cycle); illustrative parameters.
