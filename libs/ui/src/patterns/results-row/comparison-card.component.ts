import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

import { CardV2Component } from '../../card-v2/card-v2.component';
import { ComparisonMeterV2Component } from '../../comparison-meter-v2/comparison-meter-v2.component';
import type { ComparisonMeterV2Row } from '../../comparison-meter-v2/comparison-meter-v2.variants';

/**
 * ComparisonCard — pattern (Afi Apps Design System → Patterns → ComparisonCard).
 *
 * "Reducción del consumo" / "Emisiones evitadas" beside the `afi-resumen-hero`:
 * the `title`, the big `value` ("-61 %"), a `caption`, and the Actual / Tras la
 * reforma `afi-comparison-meter-v2` (`before` / `after`) pinned to the bottom so
 * the dividers of the three cards line up.
 */
@Component({
  selector: 'afi-comparison-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CardV2Component, ComparisonMeterV2Component],
  templateUrl: './comparison-card.component.html',
  styleUrls: ['./comparison-card.component.scss'],
  host: { class: 'afi-comparison-card-host' },
})
export class ComparisonCardComponent {
  readonly title = input.required<string>();
  readonly value = input.required<string>();
  readonly caption = input<string | null>(null);
  readonly before = input<ComparisonMeterV2Row | null>(null);
  readonly after = input<ComparisonMeterV2Row | null>(null);
}
