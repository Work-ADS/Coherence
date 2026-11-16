# Chunk 6b-1 — ValueField, FieldReveal, ExpandableCheckRow, Switch reveal

**Project:** [index](2026-10-14-traditional-ds-0-index.md) · **Parent:** [6b brief](2026-10-16-traditional-ds-6b-forms.md) · **Branch:** `traditional-ds-6b-1-field-parts` · **Source:** newer zip `components/forms/{ValueField,FieldReveal,ExpandableCheckRow,Switch}.*`, `tools/switch-reveal-tests.html`, `*.card.html`. Findings live in this file.

## Goal

Three form parts the zip has and `libs/ui` lacks, plus the Switch's opt-in reveal that reuses FieldReveal. No new tokens: everything reads existing semantic tokens.

## API (Angular)

- `afi-value-field`: `label`, `value`, `hint`, `layout` (`stacked` | `inline`). Host is a labelled `role=group`; inline turns the hint into `title` and `aria-description`.
- `afi-field-reveal`: `open`, `label`, `inset` (number = px, or any CSS length). Closed renders nothing (host `hidden`, content not rendered). Nesting is detected from the DOM (`closest('afi-field-reveal')` after render) and drops the second line and indent.
- `afi-expandable-check-row`: two-way `checked` and `expanded`, `title`, `value`, `subtitle`, `summary`, `summaryExtra`, `checkboxLabel`, `offNote`, `actionLabel`, `disabled`, `first`, `toggleOnRowClick`; slot `[slot=meta]`; settings in `<ng-template #body>`.
- **Switch (opt-in):** `<ng-template #reveal>` inside `afi-switch` shows its fields through `afi-field-reveal` while on, inset to the track centre (20 px md, 16 px sm), with `aria-expanded` and `aria-controls` on the switch button. No template, no change.
- **Button (additive):** `expanded` and `controls` inputs put `aria-expanded` and `aria-controls` on the real `<button>` (an attribute on the `afi-button` host does not reach it). Used by ExpandableCheckRow.

## Findings

- **Done 2026-10-16.** Three components, Switch reveal, Button disclosure inputs, three doc pages (`/componentes/value-field`, `field-reveal`, `expandable-check-row`) with the real components, routes and landing entries. `tsc`, `npm run build` and `clean-code-check.sh` green.
- **Angular differences from the zip:** node-valued props (`children`, `meta`) are a `#body` template and a `[slot=meta]` slot; the summary is a real `<button>` (the zip uses a `span role=button`); FieldReveal drops the host `id` so a parent (Switch) can set its own for `aria-controls`.
- **Verified in the browser:** FieldReveal under a Select and a Segmented (guide centred under the value start, nested reveal has no second line or indent, padding 29 px outer and 0 nested), Switch reveals (host `block`, `aria-expanded` true, `aria-controls` points at the group, nested Switch under the outer line, three inputs mounted); ExpandableCheckRow (checked/off notes, summary opens the row, button reads Editar/Contraer with `aria-expanded` and `aria-controls` on the real button, unchecking another row drops its body); ValueField (group labelled and described, bottoms of Input, ValueField and Select align at 728 px, value row 32 px, inline hint becomes title and `aria-description`, dark value colour resolves).
- **Not verified:** reduced motion and the open animation (Browser pane freezes animations), a screen reader pass, keyboard walk of the summary and the Switch, `toggleOnRowClick`, the guide under a RadioGroup (`inset` 9), `size="sm"` Switch, full dark page (only the token colour was read), 375 px.
- **Guardian:** REQUEST_CHANGES on doc tables only (omitted `--font-family-sans` on all three, five rows on ExpandableCheckRow, `--space-2xs` on FieldReveal; vague `--control-h-md` and `--border-focus` primitives); fixed. Token existence and every colour primitive passed. Accepted: components read `--dimension-*` directly (49 other files do too); FieldReveal turns a numeric `inset` into px (the bridge is documented).
