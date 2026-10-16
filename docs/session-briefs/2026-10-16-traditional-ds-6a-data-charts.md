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
| **6a-1** | `traditional-ds-6a-1-marks` | Meter, RankedBars, Sparkline, `--meter-fill-*` tokens, three doc pages. | done 2026-10-16 |
| 6a-2 | `traditional-ds-6a-2-figures` | FigureStrip and SummaryPanel (shared status chip), `--summary-*` tokens, doc pages. | done 2026-10-16 |
| 6a-3 | `traditional-ds-6a-3-return-ruler` | ReturnRuler full and compact, bands, range, one-sentence `role=img`. See the [6a-3 brief](2026-10-16-traditional-ds-6a-3-return-ruler.md). | done 2026-10-16 |
| 6a-4 | `traditional-ds-6a-4-data-section` | DataSection frame and slots, legend swatch kinds, Gráfico/Tabla toggle, `appearance: compact`, `detail`. See the [6a-4 brief](2026-10-16-traditional-ds-6a-4-data-section.md). | done 2026-10-16 |
| 6a-5 | not started | DataSection `readout` with `placement: 'side'`: pinned-year panel beside the chart (sticky glass header and footer, step chevrons, close, milestones, columns, expandable groups, controlled open keys). Moved out of 6a-4 because it is as large as the rest of DataSection and only makes sense with the new chart's pin and hover. Build with or right after `afi-chart`. | planned |
| 6a-chart | own brief | `afi-chart` (multi-mode: bar, line, donut, line-comparison, stacked-bar; hover readout, tooltip model, selection, reference, markers, milestones, band) and ChartPanel (tooltip, readout and scrub modes, section chrome). Sub-slices: bar and line core with measured width; tooltip and selection; stacked and donut; reference, markers, milestones, band; ChartPanel. Also settles the `data-viz-skill.md` "allowed, not built" rows, the reference dash mismatch (`3 5` in the zip, Sparkline and DataSection legend vs `6 4` in `chart-bar`), and the demo-local `LiquidezEvolucionChartComponent`. | not started |

Order matters only for 6a-2 (needs 6a-1 merged to demo `visual`) and 6a-4 (needs 6a-1 and 6a-2). Each slice branches from Azure `main`. Azure PRs: 6a-1 53985, 6a-2 53988; 6a-3 and 6a-4 merged 2026-10-16.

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
- **6a-1 done 2026-10-16** on `traditional-ds-6a-1-marks`.
  - **Built:** `afi-meter` (all zip props; node-valued `label`, `figure`, `meta` are strings here), `afi-ranked-bars`, `afi-sparkline` (bar and line, signed bars with zero baseline, cased objective line with a plate sized from the rendered text, container measuring). Three doc pages under `/componentes/` (meter, ranked-bars, sparkline) with the real components; routes and landing entries added. Sparkline gained an optional `ariaLabel` (zip hides it entirely); without it the strip is decorative.
  - **Tokens** (`libs/tokens/components.scss`): METER block `--meter-track-height`, `--meter-fill-neutral/positive/caution/negative/data/muted`, dark overrides in the dark block. Replaces the zip's per-theme selectors.
  - **Deviation from the zip:** RankedBars non-focused bars use `--meter-fill-muted`. The zip paints them `--chart-data-muted`, which equals `--control-track-background` in light (control-200), so the bar is invisible on its own track.
  - **Verified in the browser (light, dark for Meter):** Meter `role=meter`, valuenow/valuetext (`96.300 €, +12.300 €`), labelledby, describedby (ref then meta), fill 82 %/66 %/80 %/94 %, track 8px, reference dashes and legend; RankedBars bar widths proportional (86 % for 1,2 M of 1,39 M), shortfall in the negative colour; Sparkline measured widths (96 and 416), bar and line, signed bars green and red, plate drawn; no console errors; `tsc` and `npm run build` green.
  - **Bug found and fixed:** the trail rule outranked the sign rules, so signed bars drew grey.
  - **Guardian:** REQUEST_CHANGES, fixed: `--meter-fill-neutral` and `--meter-fill-data` re-aliased in the dark block (nested dark themes), doc-page tables name primitives correctly and list every token read. Not changed, accepted: `--meter-fill-muted` points at a primitive (the file already does this; a semantic role can come later), `rx` on the label plate and `opacity` on the area are raw SVG literals.
  - **Not verified:** the fill transition and reduced motion (the Browser pane freezes animations), ResizeObserver on a live resize, a screen reader pass, Sparkline and RankedBars in dark. The initial bundle shows a budget warning (1.13 MB against 1.10 MB) in `npm run build`; 5g reported only the Sarevi warning, so I could not tell whether it predates this branch.
- **6a-1 merged** as Azure PR 53985; 6a-2 was cut from the 6a-1 branch while Azure still lagged, then rebased onto `origin-afi/main` before the push.
- **6a-2 done 2026-10-16** on `traditional-ds-6a-2-figures`.
  - **Built:** `afi-figure-strip` and `afi-summary-panel`, sharing an `afi-figure-status` chip (✓ ok / ✕ problem, text carries the verdict) that lives in `figure-strip/` and is not in the public API. Tokens: SUMMARY block in `components.scss` (`--summary-label-size`, `-figure-size`, `-item-min`, `-label-foreground`, `-pill-background`, dark overrides for the last two). Two doc pages, routes and landing entries.
  - **API differences from the zip (Angular):** SummaryPanel `visual` is a `TemplateRef` (a node cannot sit in a data array); `footer` is projected into `[slot=footer]` with `hasFooter` to show the row; `surface` and `maxWidth` are CSS strings. FigureStrip pins with `(pin)` output and a `pinned` input; a cell with `at` is the toggle button. The narrow-width query is an unnamed `@container` on the host (`container-type: inline-size`), because the clean-code script exempts only that form.
  - **Verified in the browser:** SummaryPanel figures 30px, pill, chips (✕ Déficit, ✓ Cubre el objetivo), a Meter and a Sparkline in `visual`, footer shown and hidden, three 232px columns; FigureStrip pin toggles `aria-pressed` and the 2px primary underline, group name «Cifras clave», cells stack and dividers turn horizontal when the container is 400px, dark chip colours resolve; no console errors; `tsc` and `npm run build` green.
  - **Guardian:** REQUEST_CHANGES on the doc tables only (six wrong primitive names, missing rows); fixed. Tokens and SCSS passed. Accepted: `--summary-label-size` and `-figure-size` are raw lengths in `components.scss` (zip values); `--dimension-6-5` and `--dimension-2-5` are off the 4px grid (zip values).
  - **Not verified:** a screen reader pass, keyboard walk of the pin buttons (focus ring), SummaryPanel in dark mode on screen, the footer disclosure with a real button.
- **6a-1 to 6a-4 merged 2026-10-16.** Seven components shipped (Meter, RankedBars, Sparkline, FigureStrip, SummaryPanel, ReturnRuler, DataSection plus its detail column) and two token blocks (`--meter-*`, `--summary-*`). Each doc page previews the real component. The guardian rejected every slice's first pass on the doc token tables (wrong primitive names, omitted rows); checking the table against `libs/tokens` before the review would save a round.
- **Carry-forward.** (1) 6a-5 side readout and `afi-chart` + ChartPanel, see the table. (2) The SummaryPanel and FigureStrip `visual`/`figures` slots take projected or template content; consumers (chunk 7) pass `TemplateRef`s for `visual`. (3) `--chart-data-muted` equals the track colour in light, so grey bars on a track need `--meter-fill-muted`; worth a semantic role if more components need it. (4) The initial bundle budget warning (1.13 MB against 1.10 MB) appeared during 6a-1 and was not traced to a cause. (5) Slice branch hygiene: each slice was rebased onto `main` after the previous PR merged, with append-only conflicts in `componentes.routes.ts`, `componentes.landing.ts` and `public-api.ts`.
