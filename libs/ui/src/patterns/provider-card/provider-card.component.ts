import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

import { CardV2Component } from '../../card-v2/card-v2.component';

/**
 * ProviderCard — pattern (Afi Apps Design System → Patterns → ProviderCard).
 *
 * The partner who can prepare the budget (Sarevi Resumen, end of the page): the
 * logo on the left (`logo` as an image URL, or a projected `[slot=logo]`;
 * without either, a labelled placeholder box), then the `description`, contact
 * `lines`, a highlighted `question` and one projected `[slot=action]` (an
 * `afi-button-v2`). Stacks on narrow screens.
 */
@Component({
  selector: 'afi-provider-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CardV2Component],
  templateUrl: './provider-card.component.html',
  styleUrls: ['./provider-card.component.scss'],
  host: { class: 'afi-provider-card-host' },
})
export class ProviderCardComponent {
  readonly logo = input<string | null>(null);
  readonly logoLabel = input<string>('Logotipo del proveedor');
  readonly description = input<string | null>(null);
  readonly lines = input<readonly string[]>([]);
  readonly question = input<string | null>(null);
}
