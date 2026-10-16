# Chunk 6a-3 — ReturnRuler

**Project:** [index](2026-10-14-traditional-ds-0-index.md) · **Parent:** [6a brief](2026-10-16-traditional-ds-6a-data-charts.md) · **Branch:** `traditional-ds-6a-3-return-ruler` · **Source:** newer zip `components/data/ReturnRuler.*`, `tools/returnruler-tests.html`, `returnruler.card.html`. Findings live in this file (not the 6a brief) to keep merges clean.

## Goal

Port the «Regla de rentabilidad»: how much return the plan needs and how hard that is. Token-only styling, 3-file shape, no new tokens (it reads the existing `--chart-scale-*`, `--chart-data-primary`, `--chart-neutral-axis`).

## Not ported

`showGap` (draws nothing in the zip); `rangeLabels: true | false` (the Angular input is `[string, string] | null`); `format` stays an input. The zip's exported `bandIndexOf` is exported from the barrel.

## Findings

- **Done 2026-10-16.** `afi-return-ruler`, variants `full` and `compact`, `bands`, `tickStep`, `showRange` with `range`, `note`, `requiredLabel`, `actualLabel`, `rangeLabels`, `ariaLabel`. Doc page `/componentes/return-ruler` with controls for variant, needed return and range; route and landing entry added.
- **Behaviour carried over:** the needed band gets a thick outline (full only); marks are 2px lines crossing the band, Actual dashed and Necesaria solid on top, nudged 1px apart when closer than 4px; mark labels are placed in px after measuring (centred, aligned to the mark near an edge, pushed apart when two would touch); tick labels thin out on narrow rulers; one `role="img"` sentence («Necesaria 4,6 %, actual 2,4 %, tramo exigente de 4 a 7 %») with everything inside hidden from assistive technology.
- **Verified in the browser:** sentence text for three cases, labels placed and visible (Actual 0,2 % starts on its mark near the left edge, Necesaria 9,8 % ends on its mark near the right), exactly one outlined band, 11 tick labels at 480px, range bracket with Pesimista and Optimista below, compact variant (figure, chip, slim ruler, end labels, legend without the Necesaria value); no console errors; `tsc` and `npm run build` green.
- **Guardian:** REQUEST_CHANGES on the doc tables only (wrong surface primitive, incomplete Labels pairing, about a dozen omitted tokens); fixed. The 4px closeness and 1px nudge are runtime geometry kept in named constants, not tokens (guardian agreed).
- **Not verified:** dark mode on screen, reduced motion (the component has no motion), a screen reader pass, a live resize (ResizeObserver does not run in the hidden pane, though the first measure did), custom `bands` with other than four bands.
