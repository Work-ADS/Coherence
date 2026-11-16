import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * ProgressSegments — identity v2 (foundations-modern).
 *
 * Equal segments for the parts of ONE step ("Paso 1 de 2" under a page title).
 * `done` = how many are complete. Not the flow-wide step progress.
 * `role="progressbar"`; the accessible name defaults to "Paso {done} de {total}".
 */
@Component({
  selector: 'afi-progress-segments-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress-segments-v2.component.html',
  styleUrls: ['./progress-segments-v2.component.scss'],
})
export class ProgressSegmentsV2Component {
  readonly total = input<number>(2);
  readonly done = input<number>(0);
  readonly label = input<string | null>(null);

  readonly t = computed(() => Math.max(1, Math.trunc(this.total())));
  readonly d = computed(() => Math.max(0, Math.min(this.t(), Math.trunc(this.done()))));
  readonly segments = computed(() => Array.from({ length: this.t() }, (_, i) => i < this.d()));
  readonly valueText = computed(() => `Paso ${this.d()} de ${this.t()}`);
}
