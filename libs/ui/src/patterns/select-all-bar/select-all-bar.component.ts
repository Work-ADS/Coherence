import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, model } from '@angular/core';

import { CheckboxV2Component } from '../../checkbox-v2/checkbox-v2.component';
import { StickyBarV2Component } from '../../sticky-bar-v2/sticky-bar-v2.component';

/**
 * SelectAllBar — pattern (Afi Apps Design System → Patterns → SelectAllBar).
 *
 * The "Seleccionar todas" bar above a list (Sarevi Medidas): a tri-state
 * checkbox and a live count. Built on `afi-sticky-bar-v2`: it sticks under the
 * app header with the glass look, and once stuck it shows the projected
 * `[slot=stuck]` content (Sarevi: the measure-type segmented control); on narrow
 * widths that sits in a tray under the bar.
 */
@Component({
  selector: 'afi-select-all-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CheckboxV2Component, StickyBarV2Component],
  templateUrl: './select-all-bar.component.html',
  styleUrls: ['./select-all-bar.component.scss'],
  host: { class: 'afi-select-all-bar-host' },
})
export class SelectAllBarComponent {
  readonly label = input<string>('Seleccionar todas');
  readonly checked = model<boolean>(false);
  readonly indeterminate = input<boolean>(false);
  /** Live count, e.g. "3 de 9 seleccionadas". */
  readonly count = input<string | null>(null);
}
