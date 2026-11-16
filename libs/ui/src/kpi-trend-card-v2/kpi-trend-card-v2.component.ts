import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type KpiTrendCardV2Tone = 'good' | 'bad';
export interface KpiTrendCardV2Point {
  index?: number;
  label?: string;
  date?: string;
}

const fmt = (n: number): string => new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(n);
let uid = 0;

/**
 * KpiTrendCard — identity v2 (Afi Apps Design System → KpiTrendCard).
 *
 * Headline KPI: title, a delta badge coloured by `tone` (good / bad, independent
 * of the arrow), a quiet period pill, a very large light figure, a one-line
 * `sub`, and an area trend in the lower right of the card with one marked point,
 * a floating label to its left and a dashed vertical guide. Static (no motion).
 */
@Component({
  selector: 'afi-kpi-trend-card-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './kpi-trend-card-v2.component.html',
  styleUrls: ['./kpi-trend-card-v2.component.scss'],
})
export class KpiTrendCardV2Component {
  readonly title = input.required<string>();
  readonly value = input.required<string>();
  readonly unit = input<string | null>(null);
  readonly delta = input<string | null>(null);
  /** Arrow in the badge; defaults to `down` when `delta` starts with "-". */
  readonly direction = input<'up' | 'down' | null>(null);
  readonly tone = input.required<KpiTrendCardV2Tone>();
  readonly period = input<string | null>(null);
  readonly periodInteractive = input<boolean>(false);
  readonly sub = input<string | null>(null);
  readonly series = input<number[]>([]);
  readonly point = input<KpiTrendCardV2Point | null>(null);
  readonly chartLabel = input<string | null>(null);

  readonly periodClicked = output<void>();

  protected readonly gid = `afi-kpi-trend-card-v2-${++uid}`;
  protected readonly n = computed(() => this.series().length);
  protected readonly dir = computed(() => this.direction() ?? (this.delta()?.trim().startsWith('-') ? 'down' : 'up'));
  private readonly idx = computed(() => {
    const n = this.n();
    return n ? Math.max(0, Math.min(n - 1, this.point()?.index ?? n - 1)) : 0;
  });
  private readonly range = computed(() => {
    const s = this.series();
    return { min: Math.min(...s), max: Math.max(...s) };
  });
  private x(i: number): number {
    const n = this.n();
    return n > 1 ? 2 + (i / (n - 1)) * 94 : 50;
  }
  private y(v: number): number {
    const { min, max } = this.range();
    return 30 + (1 - (v - min) / (max - min || 1)) * 60;
  }
  protected readonly line = computed(() => this.series().map((v, i) => `${i ? 'L' : 'M'}${this.x(i)} ${this.y(v)}`).join(' '));
  protected readonly area = computed(() => {
    const n = this.n();
    return n ? `${this.line()} L${this.x(n - 1)} 100 L${this.x(0)} 100 Z` : '';
  });
  protected readonly atX = computed(() => this.x(this.idx()));
  protected readonly atY = computed(() => this.y(this.series()[this.idx()] ?? 0));
  protected readonly aria = computed(() => {
    const s = this.series();
    const n = s.length;
    if (!n) return null;
    const p = this.point();
    return (
      this.chartLabel() ??
      `${this.title()}: tendencia de ${n} valores, empieza en ${fmt(s[0]!)} y termina en ${fmt(s[n - 1]!)}; punto marcado ${p?.label ?? fmt(s[this.idx()]!)}${p?.date ? ' (' + p.date + ')' : ''}.`
    );
  });
  /** A leading figure of `sub` ("+330 € hoy") is coloured by tone. */
  protected readonly subParts = computed(() => {
    const sub = this.sub();
    const m = sub ? /^([+\-−]?[\d.,]+(?:\s?(?:%|€|kWh|kg|t)(?![\wá-ú]))?)(.*)$/.exec(sub) : null;
    return m ? { figure: m[1]!, rest: m[2]! } : null;
  });
}
