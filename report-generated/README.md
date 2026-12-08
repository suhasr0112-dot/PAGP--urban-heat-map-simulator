# Generated Report (`report-generated/`)

This folder contains the LaTeX source for the final-year B.Tech CSE project report:

**Urban Heat Island Simulation Using Parallel Processing and Interactive 3D Urban Visualisation**

The report was generated from the repository's actual implementation and benchmark artifacts, using the college project-report template in `ReportTemplate/` (copied/adapted; `IEEEAccessTemplate/` and `IEEEConfTemplate/` were not used).

## Structure

- `main.tex` — main LaTeX entry point (chapter/section includes).
- `metadata.tex` — project/course/institution/guide/student placeholders and metadata.
- `preamble.tex` — packages, formatting, TikZ/listings setup.
- `sections/` — front matter:
  - `titlepage.tex`, `certificate.tex`, `declaration.tex`, `acknowledgement.tex`, `abstract.tex`, `abbreviations.tex`, `bibliography.tex`
- `chapters/` — main report chapters:
  - `introduction.tex`
  - `problem_statement.tex`
  - `literature_survey.tex`
  - `architecture.tex` (system requirements and architecture)
  - `mathematical_model.tex` (mathematical model and methodology)
  - `parallel_implementation.tex` (OpenMP + MPI implementation)
  - `visualisation.tex` (implementation and visualisation/dashboard)
  - `results.tex` (results, testing, and performance analysis)
  - `conclusion.tex` (conclusion and future scope)
- `figures/` — report figures (actual generated plots copied from `results/plots/`).
- `media/` — template logo asset (`rvce.png`) used by title/certificate pages.

## Data/Code Sources Used (verified)

- C++ implementation: `include/*.hpp`, `src/*.cpp` (serial/OpenMP/MPI solvers, validation, exporters, benchmarks).
- OpenMP benchmark CSV: `results/benchmarks/benchmark_results.csv` (canonical).
- MPI benchmark JSON: `benchmark_data/mpi_benchmarks.json` (canonical).
- Simulation export metadata: `simulation_data/metadata.json`.
- Existing generated plots: `results/plots/city_materials_256.png`, `results/plots/temperature_heatmap_256.png`, `results/plots/serial_vs_omp_comparison_256.png`, `results/plots/performance_analysis.png`.
- Web dashboard implementation: `web/src/*.js`, `web/src/environment/*.js`, `web/package.json`, `web/vite.config.js`.

## Placeholders to Fill Before Submission

Edit `metadata.tex` and front-matter files where marked `TODO`:
- Student names and USNs
- Guide name/designation
- Course code, semester, academic year
- Any signatures/dates required by department format

Do not invent personal names/signatures.

## Compilation

No LaTeX toolchain was found on PATH during generation (`pdflatex`/`xelatex`/`latexmk`/`tectonic` not available), so PDF compilation was not executed here.

To compile manually (once LaTeX is installed):

```powershell
cd report-generated
pdflatex main.tex
pdflatex main.tex
```

Or with `latexmk`:

```powershell
cd report-generated
latexmk -pdf main.tex
```

## Evidence and Limitations (transparent)

- The report uses actual repository code and benchmark artifacts; no benchmark numbers were fabricated.
- Serial tests were observed passing (`tests_serial.exe`: 4/4 PASS).
- OpenMP comparison was observed passing (`compare_omp.exe --size 256 --steps 500 --seed 42`: 1/2/4/8 threads, max/mean absolute error `0.000e+00 C`).
- MPI benchmark JSON records 12/12 PASS configurations with `max_abs_error` 0.0, but includes efficiency values above 100% and one 1024x1024/4-process serial-baseline anomaly; the report documents these as observed measurement anomalies.
- Real browser screenshots of the dashboard were **not captured** during generation (no Vite server/browser automation was launched). The report includes actual generated plots and clearly describes dashboard views from implemented frontend code. If screenshots are captured later, place them in `figures/` and reference them in `chapters/visualisation.tex`.
- The literature survey uses genuine, well-known references; verify DOI/URL details against publishers before final submission.
- The simulation is an academic model with illustrative coefficients, not a calibrated real-world meteorological forecast.
