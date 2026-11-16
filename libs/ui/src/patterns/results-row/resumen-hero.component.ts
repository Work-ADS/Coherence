import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

import { CardV2Component } from '../../card-v2/card-v2.component';

/**
 * ResumenHero — pattern (Afi Apps Design System → Patterns → ResumenHero).
 *
 * The savings card that opens the Sarevi Resumen. Afi blue gradient, white
 * text: a `label`, the big `value` with its `unit`, an optional `foot` line,
 * then the energy grade scale at the bottom of the card. Sits first in an
 * `afi-results-row`, next to two `afi-comparison-card`s.
 *
 * The grade scale is projected into `[slot=grade]` (the DS EnergyScale with its
 * `fill` + `inverse` + `still` modifiers, "Ahora" → "Tras la reforma"); the
 * `afi-energy-scale` primitive is not in Coherence yet, so nothing is imported
 * here. The grade block (title + separator) renders only when `gradeTitle` is set.
 */
@Component({
  selector: 'afi-resumen-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CardV2Component],
  templateUrl: './resumen-hero.component.html',
  styleUrls: ['./resumen-hero.component.scss'],
  host: { class: 'afi-resumen-hero-host' },
})
export class ResumenHeroComponent {
  readonly label = input<string>('Ahorro anual estimado');
  readonly value = input.required<string>();
  readonly unit = input<string | null>('€');
  readonly foot = input<string | null>(null);
  readonly gradeTitle = input<string | null>('Etiqueta energética');
}
