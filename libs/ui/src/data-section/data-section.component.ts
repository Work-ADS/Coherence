import {
  AfterContentChecked,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';

import { SegmentedControlComponent, type SegmentedOption } from '../segmented-control';
import { DataSectionContext } from './data-section.context';

export type DataSectionAppearance = 'framed' | 'compact';
export type DataSectionViewOption = SegmentedOption;

export interface DataSectionLegendItem {
  label: string;
  /** Swatch colour (any CSS colour or token). Default the muted data colour. For `line`, the line colour. */
  color?: string;
  /**
   * `fill` (default): a small square. `line`: a piece of a series line (colour, width, stroke).
   * `reference`: the objective rule, drawn like the chart's rule: thin, its own short dash,
   * the neutral reference colour unless `color` is set. A `line` without `stroke` reads as `reference`.
   */
  kind?: 'fill' | 'line' | 'reference';
  /** `line` only: the drawn line's stroke. */
  stroke?: 'solid' | 'dashed' | 'dotted';
  /** `line` only: the drawn line's width. Default 2. */
  width?: number;
  /** `line` only: the series' end mark, centred on the line piece, as in the chart legend. */
  shape?: 'circle' | 'triangle' | 'square';
  key?: string | number;
}

interface SwatchShape {
  kind: 'fill' | 'line' | 'reference';
  color: string;
  w: number;
  h: number;
  cap: number;
  dash: string | null;
  shape: 'circle' | 'triangle' | 'square' | null;
  triangle: string;
  cx: number;
  cy: number;
  r: number;
  square: { x: number; y: number; size: number };
  x1: number;
  x2: number;
  viewBox: string;
}

const DEFAULT_VIEWS: SegmentedOption[] = [
  { value: 'chart', label: 'Gráfico' },
  { value: 'table', label: 'Tabla' },
];

// The chart's reference-rule dash: no series stroke uses it.
const REF_DASH = '3 5';
const SWATCH_WIDTH = 16;
const END_SHAPE_RADIUS = 3.5;
const END_SHAPES = ['circle', 'triangle', 'square'];
// Marks on a legend line piece (SVG user units, same geometry as the chart's end mark).
const END_SHAPE_HEIGHT = 10;
const DASHED = '6 4';
const DOTTED = '2 3';
const TRIANGLE_TOP = 1.1;
const TRIANGLE_BASE = 0.8;
const SQUARE_HALF = 0.9;

function swatchKind(it: DataSectionLegendItem): 'fill' | 'line' | 'reference' {
  // `line` without `stroke` is the legacy spelling of `reference`.
  const ref = it.kind === 'reference' || (it.kind === 'line' && !it.stroke);
  return ref ? 'reference' : it.kind === 'line' ? 'line' : 'fill';
}

/**
 * The «Sección de datos» pattern as one component: one framed box, rows split
 * by hairlines, never cards inside. Rows in order: header (title, context,
 * filters, action), answer, figures, body (optional legend and view toggle,
 * then the chart or table), detail (one or two columns), footer. Every slot is
 * optional and an empty slot draws no row.
 *
 * Slots: `[slot=filters]`, `[slot=action]`, `[slot=answer]` (one sentence with
 * the result; wrap figures in `<b>`), `[slot=figures]` (a FigureStrip, edge to
 * edge), default content (the body: a chart or a flush table),
 * `[slot=detail]` (`afi-data-section-detail` columns) and `[slot=footer]`.
 *
 * Not in this slice: the readout panel beside a chart (`placement: 'side'`).
 */
@Component({
  selector: 'afi-data-section',
  standalone: true,
  imports: [SegmentedControlComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './data-section.component.html',
  styleUrls: ['./data-section.component.scss'],
  providers: [{ provide: DataSectionContext, useExisting: forwardRef(() => DataSectionComponent) }],
  host: {
    '[class]': '"afi-data-section--" + appearance()',
    '[class.afi-data-section--head-bare]': 'headBare()',
  },
})
export class DataSectionComponent extends DataSectionContext implements AfterContentChecked {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** `framed` (default) is the bordered box. `compact` has no frame, for a narrow drawer under a chart panel. */
  readonly appearance = input<DataSectionAppearance>('framed');
  /** Section title. Labels the section. */
  readonly title = input<string | null>(null);
  /** Tertiary line under the title: only the basis or units, never a restatement of the filters. */
  readonly context = input<string | null>(null);
  /** Level of the title element (1 to 5). Detail headings use the next level. */
  readonly headingLevel = input<1 | 2 | 3 | 4 | 5>(2);
  /** Legend above the body. */
  readonly legend = input<DataSectionLegendItem[] | null>(null);
  /** A short note at the end of the legend row, right-aligned. */
  readonly legendTrailing = input<string | null>(null);
  /** Current body view. With a value, the Gráfico/Tabla toggle shows at the right of the legend row. */
  readonly view = model<string | null>(null);
  readonly viewOptions = input<SegmentedOption[]>(DEFAULT_VIEWS);
  /** Accessible name of the toggle. */
  readonly viewLabel = input('Mostrar como');
  /** Announce detail changes politely. */
  readonly detailLive = input(true);
  /** Accessible name when there is no `title`. */
  readonly ariaLabel = input<string | null>(null);

  protected readonly swatchWidth = SWATCH_WIDTH;

  protected readonly hasToggle = computed(() => this.view() !== null);
  protected readonly hasBodyHead = computed(
    () => this.legend() !== null || !!this.legendTrailing() || this.hasToggle(),
  );

  // Which slots hold content. A projected node cannot be asked "are you empty?"
  // from the template, so the host looks for the slot attributes after every
  // check of its content. An empty slot draws no row.
  private readonly hasAnswer = signal(false);
  private readonly hasFigures = signal(false);
  private readonly hasDetail = signal(false);
  private readonly hasFooter = signal(false);
  private readonly hasTools = signal(false);
  private readonly hasBodyContent = signal(false);

  protected readonly showHead = computed(() => !!this.title() || !!this.context() || this.hasTools());
  protected readonly showAnswer = this.hasAnswer.asReadonly();
  protected readonly showFigures = this.hasFigures.asReadonly();
  protected readonly showBody = computed(() => this.hasBodyContent() || this.hasBodyHead());
  protected readonly showDetail = this.hasDetail.asReadonly();
  protected readonly showFooter = this.hasFooter.asReadonly();

  /** The first row that draws, which takes no hairline above it. */
  protected readonly firstRow = computed(() => {
    const order: [string, boolean][] = [
      ['head', this.showHead()],
      ['answer', this.showAnswer()],
      ['figures', this.showFigures()],
      ['body', this.showBody()],
      ['detail', this.showDetail()],
      ['footer', this.showFooter()],
    ];
    return order.find(([, shown]) => shown)?.[0] ?? null;
  });

  /** A title-only header (no context, filters, action or answer) draws no hairline under it. */
  protected readonly headBare = computed(
    () => !!this.title() && !this.context() && !this.hasTools() && !this.hasAnswer(),
  );

  ngAfterContentChecked(): void {
    const el = this.host.nativeElement;
    const has = (slot: string): boolean => !!el.querySelector(`[slot="${slot}"]`);
    this.hasAnswer.set(has('answer'));
    this.hasFigures.set(has('figures'));
    this.hasDetail.set(has('detail'));
    this.hasFooter.set(has('footer'));
    this.hasTools.set(has('filters') || has('action'));
    const body = el.querySelector('.afi-data-section__row--body');
    // Everything in the body row except the legend and toggle row is body content.
    this.hasBodyContent.set(!!body && body.querySelector(':scope > :not(.afi-data-section__bodyhead)') !== null);
  }

  readonly detailHeadingLevel = (): number => Math.min(this.headingLevel() + 1, 6);

  protected readonly legendItems = computed(() =>
    (this.legend() ?? []).map((it, index) => ({ key: it.key ?? index, label: it.label, swatch: this.swatch(it) })),
  );

  private swatch(it: DataSectionLegendItem): SwatchShape {
    const kind = swatchKind(it);
    const ref = kind === 'reference';
    const shape = kind === 'line' && it.shape && END_SHAPES.includes(it.shape) ? it.shape : null;
    const w = ref ? 1 : (it.width ?? 2);
    const h = shape ? END_SHAPE_HEIGHT : Math.max(2, Math.ceil(w));
    const cx = SWATCH_WIDTH / 2;
    const cy = h / 2;
    const s = END_SHAPE_RADIUS;
    return {
      kind,
      color: it.color ?? (kind === 'fill' ? 'var(--chart-data-muted)' : ref ? 'var(--chart-reference-neutral)' : 'var(--chart-data-primary)'),
      w,
      h,
      cap: ref ? 0 : w / 2,
      dash: ref ? REF_DASH : it.stroke === 'dashed' ? DASHED : it.stroke === 'dotted' ? DOTTED : null,
      shape,
      triangle: `M${cx},${cy - s * TRIANGLE_TOP}L${cx + s * TRIANGLE_TOP},${cy + s * TRIANGLE_BASE}L${cx - s * TRIANGLE_TOP},${cy + s * TRIANGLE_BASE}Z`,
      cx,
      cy,
      r: s,
      square: { x: cx - s * SQUARE_HALF, y: cy - s * SQUARE_HALF, size: s * SQUARE_HALF * 2 },
      x1: ref ? 0 : w / 2,
      x2: SWATCH_WIDTH - (ref ? 0 : w / 2),
      viewBox: `0 0 ${SWATCH_WIDTH} ${h}`,
    };
  }
}
