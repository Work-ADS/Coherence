# Chunk 6b-2 — FormGrid

**Project:** [index](2026-10-14-traditional-ds-0-index.md) · **Parent:** [6b brief](2026-10-16-traditional-ds-6b-forms.md) · **Branch:** `traditional-ds-6b-2-form-grid` · **Source:** newer zip `components/forms/FormGrid.*`, `tools/formgrid-md-drawer-tests.html`, `formgrid.card.html`, `formgrid-reveal.card.html`, `guidelines/pattern-form-field-widths.card.html`. Findings live in this file.

## Goal

The one responsive form layout: `afi-form-grid` and `afi-form-grid-item`. No new tokens.

## API (Angular)

- `afi-form-grid`: `columns` (2 or 3), `trailing`, `as` (`grid` or `section`; the input is `layout` with alias `as`, because `@if` reserves the word in templates), `label` (names the section stack); slot `[slot=footer]` (a hairline row under the grid).
- `afi-form-grid-item`: `span` (1, 2, `full`), `newRow`, `trailing`.

## How it works

- **Ladder:** container queries on the grid host (`container-type: inline-size`): three-up from 588 px, two-up 400 to 587, one-up below; trailing variants step 68 px earlier.
- **Layout script** (`form-grid.layout.ts`, DOM measuring with `ResizeObserver` and `MutationObserver`, ported from the zip's hooks): pads labels so a wrapped label does not push its neighbours' controls down; centres a Switch or a Button on the control row; marks the field that auto-placed into the trailing slot so it starts the next row; makes a grid inside a reveal take the outermost grid's column lines (one-up under 300 px).
- **Unencapsulated sheet:** `ViewEncapsulation.None` (precedent: icon-button), namespaced `afi-form-grid`, because the grid places projected fields and `::ng-deep` is banned.

## Findings

- **Done 2026-10-16.** Component, item, layout script, doc page `/componentes/form-grid` with real Input, Select, ValueField, Switch with `#reveal`, IconButton and a nested grid; route and landing entry. `tsc`, `npm run build` and clean-code green.
- **Verified in the browser** (container resized by class on the frame): wide 224/224/224, medium 228/228, narrow 320; revealed grid keeps the outer lines (first track minus the inset: 188 wide, 192 medium) and goes one-up in a narrow frame; trailing steps to 320/320/32, 200/200/32, 264/32, with the IconButton centred on the control row; `span="full"` spans the row; a long first label wraps and the second label gets 24 px padding so both inputs share one top.
- **Deviations from the zip:** display:contents wrappers (template mounts) are looked through for alignment but do not get the trailing placement rules (Angular's `ng-container` makes no element, so this case should not occur); no `LABELS` entry for Segmented or Radio groups (their labels are legends, not `afi-field-label`).
- **Not verified:** a form in a real Drawer md and in a Modal, Search and MultiSelect labels, a Switch beside labelled fields in one row (centring), a button in a row, 375 px, reduced motion, a screen reader pass.
- **Guardian:** REQUEST_CHANGES on the doc table only (omitted demo rows for `--space-xl`, type and colour tokens, frame widths; AFI-only qualifier on `--border-subtle`; font wording); fixed. Component SCSS passed. Accepted: measured padding, margin and `fr` tracks written inline by the layout script (runtime geometry, cleared when not needed); `ViewEncapsulation.None` with a namespaced sheet. Open: the grid host uses `--font-family-sans` (field text carries its own type tokens), so a brand font would not reach it.
