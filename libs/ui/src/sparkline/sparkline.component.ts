import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

export type SparklineType = 'bar' | 'line';

interface BarShape {
  d: string;
  cls: string;
}

/** Plot padding in px: room for the objective label, and the floor under the bars. */
const PAD_TOP_LABEL = 16;
const PAD_TOP = 2;
const PAD_BOTTOM = 2;
const DEFAULT_WIDTH = 96;
const DEFAULT_BAR_RADIUS = 2;

/**
 * Cell-sized figure: bars or a line, no axes, no legend, no hover, with an
 * optional objective line labelled on the plot itself. Sits in a table cell or
 * a narrow drawer row, where a whole chart would be furniture around almost no
 * data.
 *
 * It measures its container (first read on init, a ResizeObserver after), so
 * the objective label stays at its declared size at any width. Bars are
 * sign-keyed when the data crosses zero: values at or above zero take the
 * positive role, below take the negative role, and the plot grows a zero
 * baseline. With no sign change the series is the lead series
 * (`--chart-data-primary`), the trailing value in full and the others one
 * step down.
 */
@Component({
  selector: 'afi-sparkline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sparkline.component.html',
  styleUrls: ['./sparkline.component.scss'],
  host: {
    '[class.afi-sparkline--trail]': 'highlightLast()',
    '[style.width.px]': 'width()',
  },
})
export class SparklineComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly data = input<number[]>([]);
  /** `bar` (default) or `line` with a faint area fill. */
  readonly type = input<SparklineType>('bar');
  /** Fixed width in px. Omit and the strip measures its container. */
  readonly width = input<number | null>(null);
  /** Plot height in px. Default 32, a table cell. */
  readonly height = input(32);
  /** Draws a thin dashed reference rule at this value. */
  readonly objective = input<number | null>(null);
  /** Text drawn on the objective line. Needs extra height. */
  readonly goalLabel = input<string | null>(null);
  /** The trailing value keeps the primary colour and the others step down. False draws all at full primary. */
  readonly highlightLast = input(true);
  /** Accessible description of the figure. The strip is hidden from assistive technology without one. */
  readonly ariaLabel = input<string | null>(null);

  private readonly measured = signal(DEFAULT_WIDTH);
  private readonly barRadius = signal(DEFAULT_BAR_RADIUS);
  private readonly labelBox = signal<{ y: number; w: number; h: number } | null>(null);
  private readonly labelEl = viewChild<ElementRef<SVGTextElement>>('goalLabelEl');

  protected readonly w = computed(() => this.width() ?? this.measured());

  private readonly geometry = computed(() => {
    const values = this.data().length ? this.data() : [0];
    const ref = this.objective();
    const h = this.height();
    const padTop = this.goalLabel() ? PAD_TOP_LABEL : PAD_TOP;
    const signed = values.some((v) => v < 0);
    const hi = Math.max(...values, ref ?? -Infinity, 0) * 1.06 || 1;
    const lo = signed ? Math.min(...values, ref ?? Infinity) * 1.06 : 0;
    const y = (v: number): number => padTop + (h - padTop - PAD_BOTTOM) * (1 - (v - lo) / (hi - lo || 1));
    return { values, ref, h, signed, y, zero: y(0) };
  });

  protected readonly viewBox = computed(() => `0 0 ${this.w()} ${this.height()}`);

  protected readonly bars = computed<BarShape[]>(() => {
    if (this.type() !== 'bar') return [];
    const { values, h, signed, y, zero } = this.geometry();
    const n = values.length;
    const gap = n > 24 ? 1 : n > 12 ? 2 : 3;
    const bw = Math.max(1, (this.w() - gap * (n - 1)) / n);
    const last = this.highlightLast();
    return values.map((v, i) => {
      const down = v < 0;
      const height = Math.max(1, Math.abs(y(v) - (signed ? zero : h - PAD_BOTTOM)));
      const cls = signed
        ? down
          ? 'afi-sparkline__bar afi-sparkline__bar--negative'
          : 'afi-sparkline__bar afi-sparkline__bar--positive'
        : last && i === n - 1
          ? 'afi-sparkline__bar afi-sparkline__bar--last'
          : 'afi-sparkline__bar';
      return { cls, d: this.barPath(i * (bw + gap), down ? zero : y(v), bw, height, down) };
    });
  });

  protected readonly linePath = computed(() => {
    if (this.type() !== 'line') return null;
    const { values, y } = this.geometry();
    const w = this.w();
    const step = values.length > 1 ? w / (values.length - 1) : w;
    const d = values
      .map((v, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)} ${y(v).toFixed(1)}`)
      .join(' ');
    return { line: d, area: `${d} L${w} ${this.height() - PAD_BOTTOM} L0 ${this.height() - PAD_BOTTOM} Z` };
  });

  protected readonly objectiveY = computed(() => {
    const { ref, y } = this.geometry();
    return ref === null ? null : y(ref);
  });

  protected readonly labelY = computed(() => Math.max(11, (this.objectiveY() ?? 0) - 5));

  protected readonly plate = computed(() => {
    const box = this.labelBox();
    return box && this.goalLabel() && this.objectiveY() !== null ? box : null;
  });

  constructor() {
    afterNextRender(() => {
      this.readBarRadius();
      this.observe();
    });

    // The plate is sized from the rendered text box, measured after paint. Until
    // it is measured the text draws unplated for one frame rather than under a
    // guessed rectangle that would clip a longer label.
    afterRenderEffect(() => {
      this.goalLabel();
      this.objectiveY();
      this.w();
      const el = this.labelEl()?.nativeElement;
      if (!el) {
        this.labelBox.set(null);
        return;
      }
      try {
        const box = el.getBBox();
        if (!box.width) return;
        const prev = this.labelBox();
        if (!prev || prev.w !== box.width || prev.y !== box.y) {
          this.labelBox.set({ w: box.width, h: box.height, y: box.y });
        }
      } catch {
        // getBBox throws on a detached or display:none svg; the label stays unplated.
      }
    });
  }

  /** Same corner as the chart bars: `--radius-chart-bar`, top only (bottom below zero), capped at a third of the width. */
  private readBarRadius(): void {
    const raw = getComputedStyle(this.host.nativeElement).getPropertyValue('--radius-chart-bar');
    const parsed = parseFloat(raw);
    if (Number.isFinite(parsed)) this.barRadius.set(parsed);
  }

  private observe(): void {
    const el = this.host.nativeElement;
    // Direct read first: a ResizeObserver only reports on change, and where it
    // is throttled the strip would keep its default width forever.
    const measure = (): void => {
      const next = Math.round(el.getBoundingClientRect().width);
      if (next > 0) this.measured.set(next);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      this.destroyRef.onDestroy(() => window.removeEventListener('resize', measure));
      return;
    }
    const ro = new ResizeObserver((entries) => {
      const next = Math.round(entries[0]?.contentRect.width ?? 0);
      if (next > 0) this.measured.set(next);
    });
    ro.observe(el);
    this.destroyRef.onDestroy(() => ro.disconnect());
  }

  private barPath(x: number, y: number, bw: number, h: number, down: boolean): string {
    const r = Math.min(this.barRadius(), bw / 3, h);
    if (!(r > 0)) return `M${x},${y}h${bw}v${h}h${-bw}Z`;
    const arc = `A${r},${r} 0 0 1`;
    return down
      ? `M${x},${y}H${x + bw}V${y + h - r}${arc} ${x + bw - r},${y + h}H${x + r}${arc} ${x},${y + h - r}Z`
      : `M${x},${y + h}V${y + r}${arc} ${x + r},${y}H${x + bw - r}${arc} ${x + bw},${y + r}V${y + h}Z`;
  }
}
