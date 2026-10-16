import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  model,
  TemplateRef,
} from '@angular/core';

import { ButtonComponent } from '../button';
import { CheckboxComponent } from '../checkbox';

let nextId = 0;

/** Elements inside the row that keep their own click: a click on them never toggles the checkbox. */
const OWN_CLICK =
  '.afi-xcr__check, .afi-xcr__end, .afi-xcr__summary, .afi-xcr__body, button, input, select, textarea, a, label, [role="button"], [tabindex]';

/**
 * A checkable row that expands to its own settings («Generación de liquidez ›
 * Configurar»). Stack rows directly in a column and pass `first` on the first.
 *
 * Unchecked: no button and no summary; `offNote` shows. `disabled` makes the
 * row read-only. Checked and collapsed: the `summary` (a keyboard-operable
 * button that expands the row) and `summaryExtra`. Expanded: the settings, in
 * an `<ng-template #body>`, start flush with the checkbox. The settings are
 * rendered only while the row is open, so focus never lands in hidden fields.
 *
 * Slot `[slot=meta]` holds at most a tooltip icon and a soft Badge sm.
 */
@Component({
  selector: 'afi-expandable-check-row',
  standalone: true,
  imports: [NgTemplateOutlet, ButtonComponent, CheckboxComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './expandable-check-row.component.html',
  styleUrls: ['./expandable-check-row.component.scss'],
  host: {
    class: 'afi-xcr',
    '[class.afi-xcr--first]': 'first()',
  },
})
export class ExpandableCheckRowComponent {
  readonly checked = model(false);
  readonly expanded = model(false);
  readonly title = input.required<string>();
  /** Figure at the right of the title («180.000 €»). */
  readonly value = input<string | null>(null);
  readonly subtitle = input<string | null>(null);
  /** Collapsed-state text that expands the row when pressed. */
  readonly summary = input<string | null>(null);
  /** Extra line under the collapsed summary, in primary ink. */
  readonly summaryExtra = input<string | null>(null);
  /** Accessible name of the checkbox. Default: the title. */
  readonly checkboxLabel = input<string | null>(null);
  /** Shown instead of the summary while unchecked. */
  readonly offNote = input<string | null>(null);
  /** Name of the expand button. Default «Editar» / «Contraer». */
  readonly actionLabel = input<string | null>(null);
  readonly disabled = input(false);
  readonly first = input(false);
  /** A click on the blank part of the row toggles the checkbox. */
  readonly toggleOnRowClick = input(false);

  /** The settings, rendered only while the row is checked and expanded. */
  readonly bodyTpl = contentChild<TemplateRef<unknown>>('body');

  protected readonly bodyId = `afi-xcr-${nextId++}-body`;

  protected readonly hasBody = computed(() => this.bodyTpl() !== undefined);
  protected readonly canToggle = computed(
    () => this.checked() && !this.disabled() && this.hasBody(),
  );
  protected readonly open = computed(() => this.checked() && this.expanded() && this.hasBody());
  protected readonly buttonLabel = computed(
    () => this.actionLabel() ?? (this.expanded() ? 'Contraer' : 'Editar'),
  );
  protected readonly showSummary = computed(
    () => this.checked() && !this.expanded() && (this.summary() !== null || this.summaryExtra() !== null),
  );

  protected setChecked(value: boolean): void {
    this.checked.set(value);
  }

  protected toggle(): void {
    if (!this.canToggle()) return;
    this.expanded.set(!this.expanded());
  }

  protected onRowClick(event: MouseEvent): void {
    if (!this.toggleOnRowClick() || this.disabled()) return;
    const row = event.currentTarget as HTMLElement;
    const target = event.target as HTMLElement;
    const hit = target.closest?.(OWN_CLICK);
    if (hit && row.contains(hit)) return;
    this.setChecked(!this.checked());
  }
}
