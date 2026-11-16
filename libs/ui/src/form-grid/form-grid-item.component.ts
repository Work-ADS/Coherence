import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type FormGridSpan = 1 | 2 | 'full';

/**
 * Wrapper for a field that spans more than one track or starts a new row. Only
 * wrap what needs it: a plain field is a grid item on its own. The placement
 * rules live in the grid's stylesheet (`form-grid.component.scss`).
 */
@Component({
  selector: 'afi-form-grid-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './form-grid-item.component.html',
  styleUrls: ['./form-grid-item.component.scss'],
  host: {
    '[attr.data-span]': 'span() === 1 ? null : span()',
    '[attr.data-new-row]': 'newRow() ? "" : null',
    '[attr.data-trailing]': 'trailing() ? "" : null',
  },
})
export class FormGridItemComponent {
  /** Tracks wide: 1, 2, or `full` (the whole row; only names and free text). */
  readonly span = input<FormGridSpan>(1);
  /** Start a new row. */
  readonly newRow = input(false);
  /** Sit in the grid's trailing column (the action beside a repeater row). */
  readonly trailing = input(false);
}
