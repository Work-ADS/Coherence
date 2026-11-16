import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';

import { CardV2Component } from '../../card-v2/card-v2.component';
import { LoadingOverlayComponent } from '../../loading-overlay/loading-overlay.component';

export interface FinancingTile {
  label: string;
  value: string;
  unit?: string;
  footer?: string;
  /** Grid columns out of 6: 3 for the two instalments, 2 (default) for commission, TIN and TAE. */
  span?: 2 | 3 | 6;
  /** The Afi blue gradient tile. */
  highlight?: boolean;
}

export interface FinancingFeature {
  overline?: string;
  /** 0–100: how much of the instalment the savings pay. */
  percent: number;
  /** What a screen reader hears for the ring. */
  label?: string;
  /** May contain `<b>`. */
  text?: string;
  /** The pill under the text. */
  chip?: string;
}

const RING_RADIUS = 42;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/**
 * FinancingBento — pattern (Afi Apps Design System → Patterns → FinancingBento).
 *
 * The loan figures of the Sarevi Resumen, usually inside the Préstamo ECO
 * `afi-offer-card-v2`. Left: a grid of metric tiles (6 columns). Right: the
 * feature card with the ring ("Su ahorro paga parte de la cuota") that draws in
 * when it appears. Under both: the legal `note` (may contain `<b>` / `<sup>`).
 * `busy` covers the figures with the spinner while the server recalculates.
 * Stacks on narrow screens; one tile per row on phones.
 *
 * The tiles use the DS MetricCard markup and classes; the `afi-metric-card`
 * primitive is not in Coherence yet, so the few rules needed live in this
 * component's SCSS, scoped under `.afi-financing` (drop them when it lands).
 */
@Component({
  selector: 'afi-financing-bento',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CardV2Component, LoadingOverlayComponent],
  templateUrl: './financing-bento.component.html',
  styleUrls: ['./financing-bento.component.scss'],
  host: { class: 'afi-financing-host' },
})
export class FinancingBentoComponent {
  readonly tiles = input<readonly FinancingTile[]>([]);
  readonly feature = input<FinancingFeature | null>(null);
  readonly note = input<string | null>(null);
  readonly busy = input<boolean>(false);
  readonly busyLabel = input<string>('Calculando la financiación…');

  protected readonly ringLength = RING_LENGTH.toFixed(1);
  protected readonly ringRadius = RING_RADIUS;
  protected readonly percent = computed(() => Math.max(0, Math.min(100, Number(this.feature()?.percent) || 0)));
  protected readonly dashOffset = computed(() => (RING_LENGTH * (1 - this.percent() / 100)).toFixed(1));
}
