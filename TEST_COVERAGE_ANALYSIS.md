# Test Coverage Analysis

## Current State

**Test coverage: 0%** — The codebase contains no test files whatsoever. There are 8 source
modules (TS/TSX) across ~256 lines of code, and none of them have corresponding tests.

The `Counter.tsx` source comments (Part 3) explicitly call for tests to be written, and the
`ViteReact/deno.json` defines a `"test"` task (`deno test --allow-env`), but no test files
have been created.

---

## Proposed Test Areas (Priority Order)

### 1. `Counter/Counter.tsx` — HIGH priority

This is the core interactive component and the most testable unit.

| What to test | Why |
|---|---|
| Renders initial count as 0 when no `initialCount` prop is passed | Validates default prop behavior |
| Renders the provided `initialCount` value | Validates prop passthrough |
| Clicking "Increment" increases the displayed count by 1 | Core feature — state update on click |
| Clicking "Increment" multiple times accumulates correctly | Guards against stale-closure bugs (note: `count + 1` pattern is used instead of functional updater) |
| Clicking "Reset" returns the count to `initialCount` (not always 0) | Reset resets to `initialCount`, not hardcoded 0 — an important distinction |
| `color` prop is applied as backgroundColor on the Increment button | Validates style passthrough |
| No backgroundColor when `color` is not provided | Validates absence of spurious styling |

**Potential bug to surface via testing:** The increment handler uses `setCount(count + 1)`
instead of `setCount(c => c + 1)`. Under React 18 batching this is usually fine, but a test
with rapid successive clicks could document this behavior.

**Suggested tool:** Deno's built-in test runner + a lightweight DOM testing library, or
`@testing-library/react` with a JSDOM environment.

---

### 2. `Counter/CounterApp.tsx` — HIGH priority

This component has async data fetching, loading state, and a reset mechanism worth testing.

| What to test | Why |
|---|---|
| Displays "Loading..." while data is being fetched | Validates loading state |
| Renders three `Counter` components after data loads | Validates data-driven rendering |
| Each counter receives the correct `initialCount` and `color` | Validates prop forwarding from API data |
| "Reset Counts" button resets all counters to their initial values | Validates the key-remounting reset strategy (`key={id + reset}`) |
| "Refetch Data" button triggers a new fetch and re-renders | Validates refetch flow |
| `getCounters` returns expected shape | Unit-test the data function in isolation |

**Potential bug to surface via testing:** The `useEffect` dependency array includes
`[setCounters, setIsLoading]` — these are stable references from `useState`, so the effect
runs only once. But `resetCounters` captures stale `reset` due to closure. Repeated resets
without re-renders could produce unexpected results. A test would document this.

**Testing approach:** Mock the `delay` from `jsr:@std/async` or the `getCounters` function
to avoid the 500ms wait in tests.

---

### 3. `log.ts` — MEDIUM priority

A pure utility function — easy to test, high value per effort.

| What to test | Why |
|---|---|
| Returns the same result as the wrapped function | Core contract: transparent wrapper |
| Calls `console.log` with formatted function name, args, and result | Validates logging side effect |
| Works with functions that have zero, one, and multiple arguments | Edge cases |
| Works with functions that return `undefined` | Edge case for void functions |
| Handles anonymous functions (empty `fn.name`) | Edge case |

---

### 4. `ViteReact/App.tsx` — MEDIUM priority

Simple component, but still worth a basic smoke test.

| What to test | Why |
|---|---|
| Renders "Vite + React" heading | Smoke test |
| Counter button starts at 0 and increments on click | Validates state behavior |
| Logo images have correct alt text | Accessibility check |

---

### 5. `shared/main.ts` — LOW priority

Bootstrap utility — harder to test due to DOM dependency.

| What to test | Why |
|---|---|
| Throws error when `<body>` is not found | Validates error path |
| Calls `createRoot` and renders the component in StrictMode | Validates happy path (requires JSDOM or similar) |

---

### 6. `server/main.ts` — LOW priority

Thin HTTP server wrapper — integration test territory.

| What to test | Why |
|---|---|
| Server responds with files from `./client/dist` | Integration/smoke test |
| Returns 404 for missing files | Basic error handling |

---

### 7. `shared/runViteDev.ts` — LOW priority

Spawns a subprocess — difficult to unit test, best covered by E2E tests.

---

## Recommended Test Infrastructure

1. **Test runner:** Deno's built-in `deno test` — already referenced in `ViteReact/deno.json`
2. **DOM environment:** Use `@testing-library/react` with a JSDOM-compatible setup for
   component tests, or use Deno-compatible alternatives like `deno-dom`
3. **Mocking:** Use `std/testing/mock` from Deno's standard library for spying on
   `console.log`, mocking `getCounters`, etc.
4. **File naming convention:** `*.test.ts` / `*.test.tsx` colocated with source files

## Summary

| Module | Priority | Estimated Tests | Complexity |
|---|---|---|---|
| Counter.tsx | HIGH | 7 | Low |
| CounterApp.tsx | HIGH | 6 | Medium (async, mocking) |
| log.ts | MEDIUM | 5 | Low |
| ViteReact/App.tsx | MEDIUM | 3 | Low |
| shared/main.ts | LOW | 2 | Medium (DOM setup) |
| server/main.ts | LOW | 2 | Medium (integration) |
| **Total** | | **~25** | |

Starting with `Counter.tsx` and `log.ts` would give the best coverage-per-effort, followed
by `CounterApp.tsx` which covers the most complex logic in the codebase.
