import { NgTemplateOutlet } from '@angular/common';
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

export type ReturnRulerVariant = 'full' | 'compact';

export interface ReturnRulerBand {
  /** Lower bound in %, inclusive. */
  from: number;
  /** Upper bound in %, exclusive (the last band includes it). */
  to: number;
  /** Band name, e.g. «Exigente». */
  label: string;
}

/** Marks closer than this (in px) each move aside by MARK_NUDGE_PX so the dashed line still shows beside the solid one. */
const CLOSE_MARK_PX = 4;
const MARK_NUDGE_PX = 1;

const NBSP = ' ';
const MINUS = '−';

const DEFAULT_BANDS: ReturnRulerBand[] = [
  { from: 0, to: 2, label: 'Asumible' },
  { from: 2, to: 4, label: 'Moderada' },
  { from: 4, to: 7, label: 'Exigente' },
  { from: 7, to: 10, label: 'Muy exigente' },
];

const num = (v: number, d = 1): string =>
  v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
const numShort = (v: number): string =>
  (v < 0 ? MINUS : '') + Math.abs(v).toLocaleString('es-ES', { maximumFractionDigits: 1 });
const pct1 = (v: number): string => (v < 0 ? MINUS : '') + num(Math.abs(v)) + NBSP + '%';

const isNum = (v: number | null | undefined): v is number => typeof v === 'number' && Number.isFinite(v);

/** The band holding `value`: lower bound inclusive, upper exclusive; values outside take the first or last band. */
export function bandIndexOf(bands: ReturnRulerBand[], value: number | null | undefined): number {
  const first = bands[0];
  if (!isNum(value) || !first) return -1;
  if (value < first.from) return 0;
  for (let i = 0; i < bands.length; i++) {
    const b = bands[i];
    if (b && value >= b.from && value < b.to) return i;
  }
  return bands.length - 1;
}

interface LabelItem {
  key: string;
  w: number;
  x: number;
}

/**
 * Label placement for one row, in px. Each label is centred on its mark; near
 * an edge it is aligned to the mark instead (starts or ends on it). Two labels
 * that would come within a gap of each other are pushed apart: the left one
 * ends on its mark, the right one starts on its mark; if that still touches,
 * they are shifted apart as a pair inside the ruler.
 */
function placeLabels(items: LabelItem[], width: number): Record<string, number> {
  const gap = 8;
  const out: Record<string, number> = {};
  const clamp = (left: number, w: number): number => Math.max(0, Math.min(width - w, left));
  const one = (it: LabelItem): number => {
    const centred = it.x - it.w / 2;
    if (centred < 0) return clamp(it.x - 1, it.w);
    if (centred + it.w > width) return clamp(it.x + 1 - it.w, it.w);
    return centred;
  };
  const sorted = items.slice().sort((a, b) => a.x - b.x);
  sorted.forEach((it) => (out[it.key] = one(it)));
  const a = sorted[0];
  const b = sorted[1];
  if (sorted.length === 2 && a && b) {
    if ((out[a.key] ?? 0) + a.w + gap > (out[b.key] ?? 0)) {
      let l = clamp(a.x + 1 - a.w, a.w);
      let r = clamp(b.x - 1, b.w);
      if (l + a.w + gap > r) {
        const need = l + a.w + gap - r;
        const moveLeft = Math.min(l, need / 2 + Math.max(0, need / 2 - (width - b.w - r)));
        l -= moveLeft;
        r = Math.min(width - b.w, r + (need - moveLeft));
      }
      out[a.key] = l;
      out[b.key] = r;
    }
  }
  return out;
}

/**
 * «Regla de rentabilidad»: how much return does the plan need, and how hard is
 * that? A horizontal ruler in difficulty bands (one hue, light to dark), the
 * «Actual» mark (escenario medio, dashed line) and the «Necesaria» mark (solid
 * line), both crossing the band. `full` fits a narrow drawer; `compact` is a
 * label, the figure, a band chip and a slim ruler.
 *
 * The visual is one `role="img"` with a single sentence for assistive
 * technology; everything inside is hidden from it. The difficulty thresholds
 * are Afi's own, not a market standard; the band colours are a sequence, not
 * a verdict, so green and red never appear.
 */
@Component({
  selector: 'afi-return-ruler',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './return-ruler.component.html',
  styleUrls: ['./return-ruler.component.scss'],
  host: {
    '[class]': 'hostClass()',
  },
})
export class ReturnRulerComponent {
  private readonly destroyRef = inject(DestroyRef);

  /** Return the plan needs, in % (4.6 = 4,6 %). The solid mark; picks the outlined band. */
  readonly required = input.required<number>();
  /** Current expected return (escenario medio), in %. The dashed mark. */
  readonly actual = input<number | null>(null);
  /** Scenario span [pesimista, optimista] in %. Drawn only in `full` with `showRange`. */
  readonly range = input<[number, number] | null>(null);
  readonly showRange = input(false);
  readonly variant = input<ReturnRulerVariant>('full');
  /** Difficulty bands, low to high. The ruler spans the first `from` to the last `to`. */
  readonly bands = input<ReturnRulerBand[]>(DEFAULT_BANDS);
  /** Tick spacing in % (full only). */
  readonly tickStep = input(1);
  /** Compact only: the line above the figure, e.g. «Rentabilidad necesaria». */
  readonly label = input<string | null>(null);
  /** Optional note under the ruler. */
  readonly note = input<string | null>(null);
  readonly requiredLabel = input('Necesaria');
  readonly actualLabel = input('Actual');
  /** Formats a % value. Default es-ES one decimal: 4.6 gives «4,6 %». */
  readonly format = input<(value: number) => string>(pct1);
  /** With `showRange`: names for the two range ends. Default «Pesimista» and «Optimista». */
  readonly rangeLabels = input<[string, string] | null>(null);
  /** Overrides the one-sentence accessible name. */
  readonly ariaLabel = input<string | null>(null);

  private readonly viz = viewChild<ElementRef<HTMLElement>>('viz');
  private readonly width = signal(0);
  private readonly placed = signal<Record<string, number> | null>(null);

  protected readonly isCompact = computed(() => this.variant() === 'compact');
  protected readonly rangeOn = computed(() => {
    const r = this.range();
    return this.showRange() && !this.isCompact() && !!r && isNum(r[0]) && isNum(r[1]);
  });

  protected readonly hostClass = computed(
    () => `afi-rr afi-rr--${this.isCompact() ? 'compact' : 'full'}${this.rangeOn() ? ' afi-rr--range' : ''}`,
  );

  private readonly min = computed(() => (this.bands()[0]?.from ?? 0));
  private readonly max = computed(() => (this.bands()[this.bands().length - 1]?.to ?? 10));
  private readonly span = computed(() => this.max() - this.min() || 1);

  protected pos(value: number): number {
    return Math.max(0, Math.min(100, ((value - this.min()) / this.span()) * 100));
  }

  protected readonly hasReq = computed(() => isNum(this.required()));
  protected readonly hasAct = computed(() => isNum(this.actual()));
  protected readonly bandIdx = computed(() => bandIndexOf(this.bands(), this.required()));
  protected readonly band = computed(() => (this.bandIdx() >= 0 ? this.bands()[this.bandIdx()] : null));

  /** The band's colour step, 1 to 4, whatever the number of bands. */
  protected tone(index: number): number {
    return Math.min(4, Math.max(1, Math.round(((index + 1) / this.bands().length) * 4)));
  }

  protected readonly bandShapes = computed(() =>
    this.bands().map((b, i) => ({
      tone: this.tone(i),
      on: i === this.bandIdx() && !this.isCompact(),
      left: this.pos(b.from),
      width: this.pos(b.to) - this.pos(b.from),
      name: b.label,
      range: `${numShort(b.from)}–${numShort(b.to)}${NBSP}%`,
      fr: Math.max(b.to - b.from, 0),
      isCurrent: i === this.bandIdx(),
    })),
  );

  protected readonly gridColumns = computed(() =>
    this.bandShapes().map((b) => `minmax(0, ${b.fr}fr)`).join(' '),
  );

  /** Marks closer than a few px each move one px apart (Actual keeps its side) so the dashed line still shows. */
  protected readonly marks = computed(() => {
    const req = this.hasReq() ? this.required() : null;
    const act = this.hasAct() ? (this.actual() as number) : null;
    const w = this.width();
    const close =
      req !== null && act !== null &&
      (w ? (Math.abs(this.pos(req) - this.pos(act)) * w) / 100 < CLOSE_MARK_PX : this.pos(req) === this.pos(act));
    const side = act !== null && req !== null && act <= req ? -1 : 1;
    return {
      actual: act === null ? null : close ? `calc(${this.pos(act)}% + ${side * MARK_NUDGE_PX}px)` : `${this.pos(act)}%`,
      required: req === null ? null : close ? `calc(${this.pos(req)}% - ${side * MARK_NUDGE_PX}px)` : `${this.pos(req)}%`,
    };
  });

  protected readonly ticks = computed(() => {
    const out: number[] = [];
    const step = this.tickStep();
    for (let t = this.min(); t <= this.max() + 1e-9; t += step) out.push(+t.toFixed(6));
    // Tick labels thin out when the steps are narrower than a label: every k-th
    // step is labelled, the end label always shows, and a label too close to
    // the end label is dropped. Before measuring: all shown.
    const labelMin = 30;
    const stepPx = this.width() ? (this.width() * step) / this.span() : Infinity;
    const every = Math.max(1, Math.ceil(labelMin / stepPx));
    const last = out.length - 1;
    return out.map((t, i) => ({
      left: this.pos(t),
      end: i === last,
      start: i === 0,
      text: i === last ? `${numShort(t)}${NBSP}%` : numShort(t),
      show: i === last || (i % every === 0 && (last - i) * stepPx >= labelMin + 6),
    }));
  });

  protected readonly rangeNames = computed(() => this.rangeLabels() ?? ['Pesimista', 'Optimista']);

  protected readonly rangeBracket = computed(() => {
    const r = this.range();
    if (!this.rangeOn() || !r) return null;
    const lo = Math.min(r[0], r[1]);
    const hi = Math.max(r[0], r[1]);
    return { left: this.pos(lo), width: this.pos(hi) - this.pos(lo) };
  });

  protected readonly sentence = computed(() => {
    if (this.ariaLabel()) return this.ariaLabel() as string;
    const fmt = this.format();
    const parts: string[] = [];
    if (this.hasReq()) parts.push(`${this.requiredLabel()} ${fmt(this.required())}`);
    if (this.hasAct()) parts.push(`${this.actualLabel().toLowerCase()} ${fmt(this.actual() as number)}`);
    const band = this.band();
    if (band) parts.push(`tramo ${band.label.toLowerCase()} de ${numShort(band.from)} a ${numShort(band.to)} %`);
    return parts.join(', ').split(NBSP).join(' ');
  });

  protected fmt(value: number | null): string {
    return value === null ? '' : this.format()(value);
  }

  /** Mark and range labels: placed in px once measured; hidden and centred on the mark before that. */
  protected labelStyle(group: string, key: string, value: number): Record<string, string> {
    const at = this.placed()?.[`${group}:${key}`];
    return at != null
      ? { left: `${at}px` }
      : { left: `${this.pos(value)}%`, transform: 'translateX(-50%)', visibility: 'hidden' };
  }

  protected labelX(value: number): number {
    return this.pos(value);
  }

  constructor() {
    afterNextRender(() => {
      const el = this.viz()?.nativeElement;
      if (!el || typeof ResizeObserver === 'undefined') return;
      const ro = new ResizeObserver(() => this.measure());
      ro.observe(el);
      this.destroyRef.onDestroy(() => ro.disconnect());
    });

    afterRenderEffect(() => {
      // Re-measure when anything that changes a label's text or position changes.
      this.required();
      this.actual();
      this.range();
      this.rangeLabels();
      this.requiredLabel();
      this.actualLabel();
      this.format();
      this.variant();
      this.bands();
      this.measure();
    });
  }

  private measure(): void {
    const row = this.viz()?.nativeElement;
    if (!row) return;
    const w = row.getBoundingClientRect().width;
    if (!w) return;
    if (Math.abs(this.width() - w) >= 0.5) this.width.set(w);
    const next: Record<string, number> = {};
    for (const group of ['mark', 'range']) {
      const items: LabelItem[] = [...row.querySelectorAll<HTMLElement>(`[data-label-group="${group}"]`)].map(
        (el) => ({
          key: `${group}:${el.dataset['label']}`,
          w: el.getBoundingClientRect().width,
          x: (parseFloat(el.dataset['x'] ?? '0') / 100) * w,
        }),
      );
      Object.assign(next, placeLabels(items, w));
    }
    const prev = this.placed();
    const same =
      prev &&
      Object.keys(next).length === Object.keys(prev).length &&
      Object.keys(next).every((k) => Math.abs((prev[k] ?? -1) - (next[k] ?? 0)) < 0.5);
    if (!same) this.placed.set(next);
  }
}
