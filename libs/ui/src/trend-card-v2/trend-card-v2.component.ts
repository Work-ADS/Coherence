import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { IconButtonV2Component } from '../icon-button-v2/icon-button-v2.component';

export type TrendCardV2Trend = 'up' | 'down' | 'flat';

const fmt = (n: number): string => new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(n);
let uid = 0;

/**
 * TrendCard — identity v2 (Afi Apps Design System → TrendCard).
 *
 * One measure over time where the direction matters more than exact values:
 * title and quiet period pill, label + large light figure with a direction
 * arrow, a straight-segment line with a vertical gradient fill and one
 * highlighted point, and a footer sentence with a round arrow button.
 * Static (no motion). The period pill is a button when `periodInteractive`.
 */
@Component({
  selector: 'afi-trend-card-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconButtonV2Component],
  templateUrl: './trend-card-v2.component.html',
  styleUrls: ['./trend-card-v2.component.scss'],
})
export class TrendCardV2Component {
  readonly title = input.required<string>();
  readonly period = input<string | null>(null);
  readonly periodInteractive = input<boolean>(false);
  readonly label = input<string | null>(null);
  readonly value = input.required<string>();
  readonly unit = input<string | null>(null);
  readonly trend = input<TrendCardV2Trend>('flat');
  readonly series = input.required<number[]>();
  /** Point to mark; defaults to the last. */
  readonly highlightIndex = input<number | null>(null);
  /** Overrides the generated chart description. */
  readonly chartLabel = input<string | null>(null);
  readonly footer = input<string | null>(null);
  /** Shows the round arrow button. */
  readonly action = input<boolean>(false);
  readonly actionLabel = input<string>('Ver detalle');

  readonly periodClicked = output<void>();
  readonly actionClicked = output<void>();

  protected readonly gid = `afi-trend-card-v2-${++uid}`;
  protected readonly n = computed(() => this.series().length);
  private readonly hi = computed(() => {
    const n = this.n();
    return n ? Math.max(0, Math.min(n - 1, this.highlightIndex() ?? n - 1)) : 0;
  });
  private readonly range = computed(() => {
    const s = this.series();
    return { min: Math.min(...s), max: Math.max(...s) };
  });
  private x(i: number): number {
    const n = this.n();
    return n > 1 ? (i / (n - 1)) * 100 : 50;
  }
  private y(v: number): number {
    const { min, max } = this.range();
    return 10 + (1 - (v - min) / (max - min || 1)) * 80;
  }
  protected readonly line = computed(() => this.series().map((v, i) => `${i ? 'L' : 'M'}${this.x(i)} ${this.y(v)}`).join(' '));
  protected readonly area = computed(() => {
    const n = this.n();
    return n ? `${this.line()} L${this.x(n - 1)} 100 L${this.x(0)} 100 Z` : '';
  });
  protected readonly pointX = computed(() => this.x(this.hi()));
  protected readonly pointY = computed(() => this.y(this.series()[this.hi()] ?? 0));
  protected readonly aria = computed(() => {
    const s = this.series();
    const n = s.length;
    if (!n) return null;
    return (
      this.chartLabel() ??
      `${this.label() ? this.label() + ': ' : ''}serie de ${n} valores, empieza en ${fmt(s[0]!)} y termina en ${fmt(s[n - 1]!)}; punto destacado ${fmt(s[this.hi()]!)}.`
    );
  });
  protected readonly srTrend = computed(() => (this.trend() === 'up' ? 'Sube' : this.trend() === 'down' ? 'Baja' : 'Estable'));
}
