import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type MeterTone = 'neutral' | 'positive' | 'caution' | 'negative' | 'data' | 'muted';

const TONES: readonly MeterTone[] = ['neutral', 'positive', 'caution', 'negative', 'data', 'muted'];

let nextId = 0;

/**
 * Inline meter: completion or coverage inside page or Card content («Necesidad
 * cubierta»). A label, an optional figure, a thin track and optional supporting
 * text. Not a progress indicator for a running task (that is the loading
 * overlay) and not a chart.
 *
 * The track is `role="meter"`. The fill is clamped to the track; the reported
 * `aria-valuenow` is the real value, so 120 % coverage is announced as 120
 * while the bar is full. A plain-text `figure` becomes `aria-valuetext` and its
 * visual copy is hidden from assistive technology, so the value is read once.
 */
@Component({
  selector: 'afi-meter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './meter.component.html',
  styleUrls: ['./meter.component.scss'],
  host: {
    '[class]': 'hostClasses()',
  },
})
export class MeterComponent {
  /** Visible label, above the track on the left. Names the meter. */
  readonly label = input<string | null>(null);
  /** Current value. Reported unchanged as `aria-valuenow`, even outside min to max. */
  readonly value = input.required<number | null>();
  readonly min = input(0);
  readonly max = input(100);
  /** Displayed figure, right of the label («82 %», «410.000 € de 500.000 €»). Also the `aria-valuetext`. */
  readonly figure = input<string | number | null>(null);
  /** Supporting text under the track, linked with `aria-describedby`. */
  readonly meta = input<string | null>(null);
  /**
   * Fill role. `neutral` is the default; `positive`, `caution` and `negative`
   * follow the product's verdict (the component never derives it from the
   * number); `data` is the brand data blue for a quantity, not a verdict;
   * `muted` is the normal grey for the other rows of a comparison.
   */
  readonly tone = input<MeterTone>('neutral');
  /** Reference value on the same scale (a target, a benchmark), drawn as a dashed line. */
  readonly reference = input<number | null>(null);
  /** What the reference is («Objetivo: 75 %»). Give it whenever `reference` is set. */
  readonly referenceLabel = input<string | null>(null);
  /** Print `referenceLabel` under the row as a legend line. Set it on the last row of a group. */
  readonly referenceLegend = input(false);
  /** The difference beside the figure («+12.300 €»), in plain grey text, never a sign colour. */
  readonly delta = input<string | null>(null);
  /** The row in focus: bold, primary-ink name. Pair with `tone="data"`. */
  readonly strong = input(false);
  /** Accessible value text when the figure is not plain text. */
  readonly valueText = input<string | null>(null);
  /** Accessible name when there is no visible label. */
  readonly ariaLabel = input<string | null>(null);

  private readonly uid = `afi-meter-${nextId++}`;
  protected readonly labelId = `${this.uid}-label`;
  protected readonly metaId = `${this.uid}-meta`;
  protected readonly refId = `${this.uid}-ref`;

  protected readonly safeTone = computed<MeterTone>(() =>
    TONES.includes(this.tone()) ? this.tone() : 'neutral',
  );

  protected readonly hostClasses = computed(
    () => `afi-meter afi-meter--${this.safeTone()}${this.strong() ? ' afi-meter--strong' : ''}`,
  );

  private readonly span = computed(() => this.max() - this.min());

  /** Fill width, clamped to the track. A non-numeric value or an empty range draws an empty track. */
  protected readonly fillPct = computed(() => {
    const v = this.value();
    const span = this.span();
    if (v === null || !Number.isFinite(v) || !(span > 0)) return 0;
    return Math.max(0, Math.min(100, ((v - this.min()) / span) * 100));
  });

  protected readonly numericValue = computed(() => {
    const v = this.value();
    return v !== null && Number.isFinite(v) ? v : null;
  });

  protected readonly hasReference = computed(() => {
    const r = this.reference();
    return r !== null && Number.isFinite(r) && this.span() > 0;
  });

  protected readonly refPct = computed(() => {
    const r = this.reference();
    if (!this.hasReference() || r === null) return 0;
    return Math.max(0, Math.min(100, ((r - this.min()) / this.span()) * 100));
  });

  /** The figure is read once, with its difference: «96.300 €, +12.300 €». */
  protected readonly valuetext = computed<string | null>(() => {
    const explicit = this.valueText();
    if (explicit !== null) return explicit;
    const figure = this.figure();
    if (figure === null) return null;
    const delta = this.delta();
    return delta !== null ? `${figure}, ${delta}` : String(figure);
  });

  protected readonly describedBy = computed<string | null>(() => {
    const ids: string[] = [];
    if (this.hasReference() && this.referenceLabel()) ids.push(this.refId);
    if (this.meta()) ids.push(this.metaId);
    return ids.length ? ids.join(' ') : null;
  });

  protected readonly refLeft = computed(
    () => `clamp(0%, calc(${this.refPct()}% - var(--meter-reference-width) / 2), calc(100% - var(--meter-reference-width)))`,
  );
}
