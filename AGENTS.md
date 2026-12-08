# Parallel Urban Heat Island Simulation Using OpenMP — Project Rules (`AGENTS.md`)

## Project Overview
- **Title:** Parallel Urban Heat Island Simulation Using OpenMP
- **Language Standard:** C++17
- **Target Hardware:** Intel Core i5-8265U (4 physical cores, 8 logical processors), Windows
- **Compiler & Environment:** Visual Studio 2026 MSVC compiler with OpenMP enabled

## Directory Structure
- `src/` — C++ source files (`.cpp`), keeping serial and OpenMP implementations separate
- `include/` — C++ header files (`.h` / `.hpp`)
- `results/` — Simulation output data (e.g., temperature grids, CSVs)
- `benchmarks/` — Timing, speedup, and scaling benchmark outputs
- `visualization/` — Scripts or tools for visualizing simulation results and benchmarks

## Mandatory Project Rules

1. **Use C++17:** All code must target and compile cleanly under the C++17 standard (`/std:c++17` on MSVC).
2. **Genuine C++ Implementations:** Use genuine, idiomatic C++ implementations for both the serial and OpenMP computations.
3. **Separate Implementations:** Keep the serial implementation and the OpenMP parallel implementation clearly separated (e.g., separate files or functions/modules) so they can be compiled, verified, and benchmarked independently.
4. **Never Fabricate Benchmark Results:** Only report timings, speedups, and metrics directly observed from running the compiled binaries on this machine.
5. **Equivalent Results:** Ensure both the serial and OpenMP implementations produce equivalent numerical results (within floating-point tolerance, or exact where deterministic).
6. **Double Buffering:** Use double buffering (separate read/write grids swapped each iteration) to avoid data races in parallel stencil/grid updates.
7. **Explain Before Implementing:** Explain major implementation decisions and code changes clearly before writing or modifying code.
8. **Compile and Test Every Milestone:** Compile and run verification tests after every major milestone before moving on.
9. **No Unnecessary Dependencies:** Stick to the C++17 standard library and OpenMP; do not introduce external libraries or build dependencies unless strictly necessary and discussed.
10. **Preserve Existing Working Files:** Do not modify or delete existing working files (such as `test.cpp`, `test.exe`, `test.obj`) without explicitly asking first.
