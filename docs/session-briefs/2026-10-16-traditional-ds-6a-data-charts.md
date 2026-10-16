# Chunk 6a — New components: data

**Project:** [index](2026-10-14-traditional-ds-0-index.md) · **Evidence:** [appendix D](2026-10-15-traditional-ds-4-audit-detail-D-data-charts.md), [audit report](2026-10-15-traditional-ds-4-components-audit-report.md) · **Method from:** [5d](2026-10-15-traditional-ds-5d-overlays.md), [5e](2026-10-16-traditional-ds-5e-navigation.md), [5g](2026-10-16-traditional-ds-5g-catch-up.md) · **Branches:** `traditional-ds-6a-1-marks` and one per later slice · **Source:** the newer zip, `~/Downloads/Afi Wealth Planner (19).zip` (`components/data/*`, `components/display/Meter.*`, `tokens/summary.css`, `tools/*-tests.html`, `*.card.html`).

## Goal

Create the zip's data components that `libs/ui` does not have: Meter, RankedBars, Sparkline, FigureStrip, SummaryPanel, ReturnRuler, DataSection. Token-only styling. Every component uses the 3-file shape. `npm run build` after every API commit. The multi-mode chart and ChartPanel are not in these slices (see below).

## Out of scope

- `afi-chart` (the zip's ~45-prop multi-mode `Chart`) and `ChartPanel`. Decision 2 (2026-10-15) gives them their own brief; the existing per-shape charts stay until it ships. Re-homed here only as a pointer: it also settles the "allowed, not built" rows in `data-viz-skill.md` and replaces the demo-local `LiquidezEvolucionChartComponent`.
- `*-v2`, `foundations-modern/`, white-label brand files (frozen). Table (done in 5f). EmptyState, InlineNotice (6d).
- Deprecated or dead zip props are not ported: Sparkline `state` and `goal`, ReturnRuler `showGap`, DataSection `readout.placement: 'below'` (the zip says it is not for new charts).

## Facts that shape the work

- **SummaryPanel does not exist in `libs/ui`.** It is a new build with the newer zip's `meta`, `tone` + `status`, `visual` from day one (carry-forward in the 5g brief). Nothing to catch up.
- **Chart tokens already exist** in `libs/tokens/semantic.scss` (data-primary, muted, subtle; value-positive/negative/caution with `-ink`, `-label`, `-mark`; scale 1-4 and `-ink`; annotation-ink and inverse; neutral-axis and label; `--radius-chart-bar`). To create in `libs/tokens/components.scss`: a METER block (`--meter-fill-*`, light and dark; zip `semantic.css:522`, dark `:996`) and a SUMMARY block (`--summary-*`; zip `tokens/summary.css`).
- **No demo-local copies** of these components exist in `apps/site`.
- **Dependencies:** SummaryPanel `visual` takes a Meter or a Sparkline (6a-1 first). DataSection's `figures` slot takes a FigureStrip and its detail takes RankedBars. DataSection body is projected, so it does not need the new chart.
- The newer zip dropped `[data-theme]` selectors from its own CSS (nested dark themes stop re-resolving). We use token overrides in the `[data-theme="dark"]` block, which is the same effect.

## Slices

| Slice | Branch | Scope | Status |
|---|---|---|---|
| **6a-1** | `traditional-ds-6a-1-marks` | Meter, RankedBars, Sparkline, `--meter-fill-*` tokens, three doc pages. | in progress |
| 6a-2 | `traditional-ds-6a-2-figures` | FigureStrip and SummaryPanel (shared status chip), `--summary-*` tokens, doc pages. | planned |
| 6a-3 | `traditional-ds-6a-3-return-ruler` | ReturnRuler full and compact, bands, range, one-sentence `role=img`. | planned |
| 6a-4 | `traditional-ds-6a-4-data-section` | DataSection frame and slots, legend swatch kinds, Gráfico/Tabla toggle, `appearance: compact`, `detail`, `readout` side placement. | planned |
| 6a-chart | own brief | `afi-chart` and ChartPanel. | not started |

Order matters only for 6a-2 (needs 6a-1 merged to demo `visual`) and 6a-4 (needs 6a-1 and 6a-2). Each slice branches from Azure `main`.

## Decisions (proposed 2026-10-16, approved at the plan gate)

1. Selectors `afi-meter`, `afi-ranked-bars`, `afi-sparkline`, `afi-figure-strip`, `afi-summary-panel`, `afi-return-ruler`, `afi-data-section`. Inputs mirror the zip's names. Slots for node-valued props (`visual`, `footer`, `figures`, `filters`, `action`).
2. Sparkline measures its container with `ResizeObserver` (first read on init, observer as follow-up) and draws in px; the `width` input fixes it. The label plate is sized from the rendered text.
3. Spanish defaults copied from the zip («Cifras clave», «Mostrar como», «Necesaria», «Actual»).
4. Meter tone fills become component tokens with dark overrides, instead of the zip's per-theme selectors.

## Acceptance criteria (mined from the zip tests)

Per slice in its findings section. 6a-1 follows `tools/meter-tests.html`: `role=meter` with min, max, now; name from the label, description from `meta`; `figure` becomes `aria-valuetext` and its visual copy is hidden; fill clamped to the track while `aria-valuenow` keeps the real value; non-numeric value gives an empty track and no `aria-valuenow`; unknown tone falls back to neutral; reference marker 2px dashed outside the clip; reduced motion removes the fill transition.

## Method

Plan gate before each slice. Full AGENTS.md read order plus `data-viz-skill.md`, reuse before building, `_pre-flight.md`, `ds-token-guardian` on token and SCSS diffs, `bash scripts/clean-code-check.sh`, `npm run build` after every API commit, browser verification in light and dark, push to `origin-afi` only, Richard merges each Azure PR. Shared hot spots (`componentes.routes.ts`, `componentes.landing.ts`, `components.scss`): expect to merge `main` in before each PR.

## Findings from the session

- **2026-10-16, planning.** Branch cut from Azure `main` (PR 53980 verified in `origin-afi/main` with `git merge-base --is-ancestor`). Plan approved by Richard at the gate: slices 6a-1 to 6a-4, chart separate.
