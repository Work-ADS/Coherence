import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * StepProgress — identity v2 (foundations-modern). DS: StepProgress.
 *
 * The compact progress bar for phones: the current step name, "Paso X de N" and a
 * thin segmented strip. It repeats what the stepper already says once the full
 * stepper has scrolled away, so it is `aria-hidden` and phone only (`phoneOnly`
 * false shows it at every width).
 *
 * A ZERO-HEIGHT sticky wrapper: it takes no space, so put it right before the
 * `afi-stepper-bar-v2` (same sticky offset). While `visible` the bar slides down from
 * behind the header on the spring (`--mo-dur-out-spring` / `--mo-ease-out-spring`) and
 * leaves on the exit tokens; a strip of its own surface covers the spring overshoot
 * (`::before`). Reduced motion: no transition. Decide `visible` with `scrollThreshold`
 * from `motion-v2`; give the stepper bar the same flag as `[compact]`.
 *
 * Custom properties: `--step-progress-top` (sticky offset), `--step-progress-shadow`,
 * `--step-progress-track` (strip thickness); `--step-progress-total` is set for you.
 */
@Component({
  selector: 'afi-step-progress-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-progress-v2.component.html',
  styleUrls: ['./step-progress-v2.component.scss'],
})
export class StepProgressV2Component {
  /** 1-based current step (clamped to 1..total). */
  readonly step = input<number>(1);
  readonly total = input<number>(3);
  readonly title = input<string>('');
  /** Replaces "Paso X de N". */
  readonly countText = input<string | null>(null);
  readonly visible = input<boolean>(false);
  readonly phoneOnly = input<boolean>(true);

  protected readonly current = computed(() => Math.min(Math.max(this.step(), 1), this.total()));
  protected readonly count = computed(() => this.countText() || `Paso ${this.current()} de ${this.total()}`);
  protected readonly segments = computed(() => Array.from({ length: this.total() }, (_, i) => i + 1));
}
