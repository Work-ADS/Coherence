import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { MeterPillV2Tone } from './meter-pill-v2.variants';

/**
 * MeterPill — identity v2 (foundations-modern).
 *
 * One figure as a pill-shaped bar on a tick track, the value written inside the
 * fill at its end. `tone="before"` = neutral grey (today), `"after"` = the Afi
 * blue gradient (after the change). `value / max` sets the width. `role="meter"`.
 */
@Component({
  selector: 'afi-meter-pill-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './meter-pill-v2.component.html',
  styleUrls: ['./meter-pill-v2.component.scss'],
})
export class MeterPillV2Component {
  readonly value = input<number>(0);
  readonly max = input<number>(100);
  readonly label = input<string | null>(null);
  readonly tone = input<MeterPillV2Tone>('after');
  readonly ariaLabel = input<string | null>(null);

  readonly pct = computed(() => {
    const max = Number(this.max()) || 100;
    return Math.max(0, Math.min(100, ((Number(this.value()) || 0) / max) * 100));
  });
  readonly fillSize = computed(() => `max(${this.pct()}%, var(--dimension-10))`);
  readonly classes = computed(() => `afi-meter-pill-v2 afi-meter-pill-v2--${this.tone()}`);
}
