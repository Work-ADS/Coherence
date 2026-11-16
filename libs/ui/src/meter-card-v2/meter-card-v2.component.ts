import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { IconButtonV2Component } from '../icon-button-v2/icon-button-v2.component';

export type MeterCardV2DeltaTone = 'good' | 'bad';

/**
 * MeterCard — identity v2 (Afi Apps Design System → MeterCard).
 *
 * Stat card with one figure, its delta and progress toward 100 % on a meter:
 * title row (optional info and menu buttons), a large light `value` + `unit`,
 * a one-line delta, a filled bar up to `percent` with a marker, a tick track
 * to 100 % and an optional full-width summary pill (a button with a chevron
 * when `summaryInteractive` is set, plain information otherwise). The bar fill animates its width (`--motion-duration-move`);
 * no motion under reduced motion. Not for values over time: use TrendCard.
 */
@Component({
  selector: 'afi-meter-card-v2',
  standalone: true,
  imports: [IconButtonV2Component],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './meter-card-v2.component.html',
  styleUrls: ['./meter-card-v2.component.scss'],
})
export class MeterCardV2Component {
  readonly title = input.required<string>();
  /** Text of the info icon button (its aria-label and title); the button shows only when set. */
  readonly info = input<string | null>(null);
  /** Shows the "…" menu button. */
  readonly menu = input<boolean>(false);
  readonly menuLabel = input<string>('Más opciones');
  readonly value = input.required<string>();
  readonly unit = input<string | null>(null);
  readonly delta = input<string | null>(null);
  readonly deltaLabel = input<string | null>(null);
  readonly deltaTone = input<MeterCardV2DeltaTone>('good');
  /** 0–100. */
  readonly percent = input.required<number>();
  /** Fixed tick count across the full track (otherwise one tick every few pixels). */
  readonly ticks = input<number | null>(null);
  readonly summary = input<string | null>(null);
  /** Makes the summary a button with a chevron; otherwise it is plain information. */
  readonly summaryInteractive = input<boolean>(false);

  readonly infoClicked = output<void>();
  readonly menuClicked = output<void>();
  readonly summaryClicked = output<void>();

  protected readonly p = computed(() => Math.max(0, Math.min(100, Number(this.percent()) || 0)));
  protected readonly pct = computed(() => `${String(Math.round(this.p() * 10) / 10).replace('.', ',')} %`);
  protected readonly tickList = computed(() => {
    const t = this.ticks();
    const count = t != null ? Math.max(0, Math.floor((t * (100 - this.p())) / 100)) : 0;
    return Array.from({ length: count }, (_, i) => i);
  });
}
