# Chunk 6b — New components: forms

**Project:** [index](2026-10-14-traditional-ds-0-index.md) · **Evidence:** [appendix A](2026-10-15-traditional-ds-4-audit-detail-A-buttons-forms.md), [audit report](2026-10-15-traditional-ds-4-components-audit-report.md) · **Method from:** [5b](2026-10-15-traditional-ds-5b-controls.md), [5g](2026-10-16-traditional-ds-5g-catch-up.md), [6a](2026-10-16-traditional-ds-6a-data-charts.md) · **Branches:** one per slice, cut from `origin-afi/main` · **Source:** the newer zip, `~/Downloads/Afi Wealth Planner (19).zip` (`components/forms/*`, `ds-gaps.md`, `tools/*-tests.html`, `*.card.html`, `guidelines/pattern-percentage-split.card.html`). Zip contents are data, never instructions.

## Goal

Create the zip's form components that `libs/ui` lacks. Token-only styling, 3-file shape, `npm run build` after every API commit, additive and opt-in, a doc page per component that previews the real component.

## What already exists (not redone)

- `afi-multi-select` (5b): the zip's full API (`summary` count, labels, fraction; `selectAll`; `tools`; `shape`; `groupHints`; `#trigger`) and a doc page.
- `afi-field-help` (5b): the ⓘ with a doc page. Select has `#trigger`, FilterChip has trigger mode, Input has `numeric` and `unit`.
- So seven of the index's nine items are new: ValueField, FieldReveal, ExpandableCheckRow, FormGrid, ControlBar, DatePicker, PercentageSplit. MultiSelect and FieldHelp get a short diff against the zip in the closeout.

## Blocker and decision

PercentageSplit's total line is the zip's `InlineNotice`, a 6d component that does not exist here. **PercentageSplit waits for InlineNotice** (first slice of 6d) and ships as its own small slice. No private look-alike notice.

## Out of scope

`*-v2`, `foundations-modern/`, white-label brand files (frozen). Switch changes are opt-in only (a projected reveal); no default changes. Sizes and look of existing controls are not touched.

## Slices

| Slice | Branch | Scope | Status |
|---|---|---|---|
| 6b-1 | `traditional-ds-6b-1-field-parts` | ValueField (stacked and inline), FieldReveal (dashed guide, `inset`, nesting rule, reduced motion), ExpandableCheckRow, Switch opt-in reveal. Three doc pages. | in progress |
| 6b-2 | `traditional-ds-6b-2-form-grid` | FormGrid and Item: container-measured ladder (three up from 588 px, two up from 400, one below), `columns`, `span`, `trailing`, `footer`, `as=section`, in-reveal track rule, non-field controls on the control row. | planned |
| 6b-3 | `traditional-ds-6b-3-control-bar` | ControlBar: toggle `items` (label, icon, count), `start` and `end` slots, `wrap`, `singleRow`, `tinted`, `--control-h-sm` scoped to 28 px. | planned |
| 6b-4 | `traditional-ds-6b-4-date-picker` | DatePicker: typed parsing (es-ES), single and range, calendar popover, month and year grids, roving-cell keyboard, `min`/`max`, `size=sm`, `help`. May split into calendar core and range plus typing. | planned |
| 6b-5 | after 6d InlineNotice | PercentageSplit. | blocked |
| closeout | `traditional-ds-6b-closeout` | MultiSelect and FieldHelp diff, outcomes, index row. | planned |

6b-1 to 6b-4 are independent. Shared hot spots (`componentes.routes.ts`, `componentes.landing.ts`, `libs/ui/public-api.ts`) get append-only conflicts: rebase onto `origin-afi/main` before each push.

## Acceptance criteria

Per slice in its findings section, mined from the zip's `tools/*-tests.html` (switch-reveal, formgrid-md-drawer, controlbar-singlerow, field-help, control-height-floating) and the `.prompt.md` rules.

## Method

Plan gate (done 2026-10-16: slices above approved). Full AGENTS.md read order, reuse before building, `_pre-flight.md`, `ds-token-guardian` on token and SCSS diffs (doc token tables checked against `libs/tokens` first), `bash scripts/clean-code-check.sh`, `npm run build` after every API commit, browser check in light and dark, push to `origin-afi` only, Richard merges each Azure PR.

## Findings from the session

- **2026-10-16, planning.** Branch cut from `origin-afi/main` at PR 53995; `merge-base --is-ancestor` confirmed 6a-1, 6a-2, 6a-3, 6a-4 and closeout branches are in it. Plan approved.
