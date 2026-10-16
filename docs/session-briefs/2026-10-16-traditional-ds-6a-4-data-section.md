# Chunk 6a-4 — DataSection (frame and slots)

**Project:** [index](2026-10-14-traditional-ds-0-index.md) · **Parent:** [6a brief](2026-10-16-traditional-ds-6a-data-charts.md) · **Branch:** `traditional-ds-6a-4-data-section` · **Source:** newer zip `components/data/DataSection.*`, `tools/datasection-tests.html`, `datasection-readout-side-tests.html`, `datasection.card.html`. Findings live in this file.

## Goal

The «Sección de datos» frame: one framed box, rows split by hairlines, never cards inside. Rows: header (title, context, filters, action), answer, figures, body (legend with swatch kinds and the Gráfico/Tabla toggle, then the chart or table), detail, footer. Empty slots draw no row. Appearance `framed` and `compact`.

## Scope change from the 6a plan: the side readout is its own slice (6a-5)

The zip's `readout` with `placement: 'side'` (a pinned-year panel beside the chart: sticky glass header and footer, step chevrons, close, milestones, columns, expandable groups, controlled open keys) is about as large as the rest of DataSection. It also only makes sense next to the new chart (pin, hover, `selectedIndex`), which does not exist yet. So 6a-5 builds it, ideally together with or right after `afi-chart`. `readout` placement `below` stays out (the zip says not for new charts).

## API (Angular)

Inputs `appearance`, `title`, `context`, `headingLevel`, `legend` (items: label, color, kind `fill|line|reference`, stroke, width, shape, key), `legendTrailing`, `view` (two-way; the toggle shows when set), `viewOptions`, `viewLabel`, `detailLive`, `ariaLabel`. Slots `[slot=filters]`, `[slot=action]`, `[slot=answer]`, `[slot=figures]`, default (body), `[slot=detail]` (`afi-data-section-detail` columns with `title`, heading one level below the section's), `[slot=footer]`. Custom legend nodes are not supported (legend items only).

## Findings

- **Done 2026-10-16.** Component, detail column, doc page `/componentes/data-section` with the real FigureStrip, RankedBars, Table, ChartBar, Select and IconButton, route and landing entry. No new tokens.
- **Empty rows:** a projected node cannot be asked if it is empty from the template, so the host looks for `[slot=...]` after every content check and hides unused rows (`hidden`); the first row that draws loses its top hairline. A title-only header draws no hairline under it (verified by the doc page's second example: answer, figures, detail and footer rows hidden).
- **Legend:** a `line` item with no `stroke` reads as `reference` (the zip's legacy rule), so scenario lines must pass `stroke: 'solid'`. Swatch geometry is computed in the component (named SVG-unit constants).
- **Verified in the browser:** header, answer, figure strip with pinning, legend (fill, reference, trailing note), Gráfico/Tabla toggle switching real chart and table (6 table rows), detail columns with `h3` under an `h2` title, hidden rows in the title-only example, compact appearance (no border, no background, no body padding, secondary-ink title); no console errors; `tsc` and `npm run build` green.
- **Guardian:** REQUEST_CHANGES on doc tables (a semantic name in the primitive column, light-only primitives, omitted tokens, raw px in the primitive column) and on swatch literals repeated across HTML, TS and SCSS; all fixed (table rewritten with dark values and primitive names; swatch geometry moved into TS constants). Not changed, flagged: `84ch` answer measure is a raw length; the host reads its own slots with `querySelector` (clean-code rule 7 bans `document.querySelector`; this is on the host element, for a reason a template cannot express).
- **Open:** the legend's reference dash (`3 5`, as in the zip's chart and our Sparkline) differs from `chart-bar`'s reference rule (`6 4`). It should be settled when `afi-chart` replaces the per-shape charts.
- **Not verified:** the Unicaja segmented-control playground (the segmented-control primitive is untouched, only used through its public API), dark mode on screen, compact inside a real drawer, keyboard walk, screen reader.
