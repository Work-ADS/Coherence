import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type ValueFieldLayout = 'stacked' | 'inline';

let nextId = 0;

/**
 * Read-only figure with the anatomy of an Input field: the label above, then a
 * row of `--control-h-md` holding the value in tabular figures. No border and
 * no background, so it reads as data and still shares the row, baseline and
 * bottom edge of the Inputs and Selects beside it. If the user cannot edit it,
 * it is a ValueField, never a boxed Input look-alike.
 *
 * `layout="inline"` puts label and value on one control-height line, as wide as
 * its content; use it where nothing else in the row has a label above. Inline
 * drops the hint line: the hint becomes the tooltip and stays in the accessible
 * description. The host is a labelled `group`; the value is plain text and
 * never focusable.
 */
@Component({
  selector: 'afi-value-field',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './value-field.component.html',
  styleUrls: ['./value-field.component.scss'],
  host: {
    '[class]': 'hostClasses()',
    role: 'group',
    '[attr.aria-labelledby]': 'label() ? labelId : null',
    '[attr.aria-describedby]': 'hint() && !isInline() ? hintId : null',
    '[attr.aria-description]': 'inlineHint()',
    '[attr.title]': 'inlineHint()',
  },
})
export class ValueFieldComponent {
  readonly label = input<string | null>(null);
  readonly value = input.required<string | number | null>();
  /** Always-visible line under the value (stacked only). */
  readonly hint = input<string | null>(null);
  readonly layout = input<ValueFieldLayout>('stacked');

  private readonly uid = `afi-value-field-${nextId++}`;
  protected readonly labelId = `${this.uid}-label`;
  protected readonly hintId = `${this.uid}-hint`;

  protected readonly isInline = computed(() => this.layout() === 'inline');

  protected readonly inlineHint = computed<string | null>(() =>
    this.isInline() && this.hint() ? this.hint() : null,
  );

  protected readonly hostClasses = computed(
    () => `afi-value-field${this.isInline() ? ' afi-value-field--inline' : ''}`,
  );
}
