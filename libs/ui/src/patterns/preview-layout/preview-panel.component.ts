import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

import { CardV2Component } from '../../card-v2/card-v2.component';

/**
 * PreviewPanel — pattern (Afi Apps Design System → Patterns → PreviewPanel).
 *
 * The live result card beside a form or a list (Sarevi Datos / Medidas): a
 * `title`, an optional `live` note, blocks of projected content (tables, metric
 * cards), an `empty` state shown instead of the blocks and a `note` under them.
 * `busy` blurs everything under the title with the spinner while the result
 * recalculates. `aria-live="polite"`, so changes are announced.
 */
@Component({
  selector: 'afi-preview-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CardV2Component],
  templateUrl: './preview-panel.component.html',
  styleUrls: ['./preview-panel.component.scss'],
  host: { class: 'afi-preview-panel-host' },
})
export class PreviewPanelComponent {
  readonly title = input<string | null>(null);
  /** Heading level of the title (default 3, as in the DS). Styling is by class, not tag. */
  readonly headingLevel = input<2 | 3 | 4>(3);
  readonly live = input<string | null>(null);
  readonly empty = input<string | null>(null);
  readonly note = input<string | null>(null);
  readonly busy = input<boolean>(false);
  readonly busyLabel = input<string>('Calculando…');
}
