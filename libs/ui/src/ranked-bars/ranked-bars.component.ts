import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export interface RankedBarsItem {
  label: string;
  /** Raw number; bars are proportional to |value|. Negative = shortfall. */
  value: number;
  key?: string | number;
}

const eurDefault = (value: number): string =>
  `${value.toLocaleString('es-ES', { maximumFractionDigits: 0 })} €`;

/**
 * A breakdown as a ranked list: label, value and a proportional bar per row,
 * largest first. Grey bars, the top one in primary, shortfalls in the negative
 * role. For the detail row of a data section, not a replacement for a chart:
 * up to about six rows, group the tail into «Otros». No frame of its own.
 */
@Component({
  selector: 'afi-ranked-bars',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ranked-bars.component.html',
  styleUrls: ['./ranked-bars.component.scss'],
})
export class RankedBarsComponent {
  readonly items = input.required<RankedBarsItem[]>();
  /** Value formatter. Default es-ES euros, no decimals. */
  readonly format = input<(value: number) => string>(eurDefault);
  /** Sort descending by value. Default true; false keeps the given order. */
  readonly sort = input(true);
  /** The first (largest) row in the primary data colour, the rest muted. */
  readonly focusFirst = input(true);
  readonly ariaLabel = input<string | null>(null);

  protected readonly rows = computed(() => {
    const list = this.sort() ? [...this.items()].sort((a, b) => b.value - a.value) : this.items();
    const max = Math.max(1, ...list.map((it) => Math.abs(it.value)));
    const fmt = this.format();
    return list.map((it, index) => ({
      key: it.key ?? index,
      label: it.label,
      text: fmt(it.value),
      negative: it.value < 0,
      focus: this.focusFirst() && index === 0 && it.value >= 0,
      width: (Math.abs(it.value) / max) * 100,
    }));
  });
}
