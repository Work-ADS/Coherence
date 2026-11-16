import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { ComparisonMeterV2Row } from './comparison-meter-v2.variants';

interface Segment {
  on: boolean;
  k: string;
}
interface Bar {
  row: ComparisonMeterV2Row;
  kind: 'before' | 'after';
  ariaLabel: string;
  segments: Segment[];
}

/**
 * ComparisonMeter — identity v2 (foundations-modern).
 *
 * A before / after figure pair over two bars of segments (Consumo, Emisiones on
 * the Resumen). Each row: `{ label, value (shown), unit, amount (number for the
 * bar) }`. The bars share one scale (the larger amount fills every segment).
 * "after" lights in Afi blue and steps through the Afi blue gradient (`--k` per
 * segment). Each bar is `role="img"` with a Spanish label.
 */
@Component({
  selector: 'afi-comparison-meter-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './comparison-meter-v2.component.html',
  styleUrls: ['./comparison-meter-v2.component.scss'],
})
export class ComparisonMeterV2Component {
  readonly before = input<ComparisonMeterV2Row | null>(null);
  readonly after = input<ComparisonMeterV2Row | null>(null);
  readonly segments = input<number>(20);

  readonly bars = computed<Bar[]>(() => {
    const before = this.before();
    const after = this.after();
    const total = this.segments();
    const max = Math.max(Number(before?.amount) || 0, Number(after?.amount) || 0) || 1;
    const build = (row: ComparisonMeterV2Row, kind: 'before' | 'after'): Bar => {
      const n = Math.round(((Number(row.amount) || 0) / max) * total);
      return {
        row,
        kind,
        ariaLabel: `${row.label}: ${n} de ${total} segmentos encendidos`,
        segments: Array.from({ length: total }, (_, i) => ({
          on: i < n,
          k: (i / Math.max(1, total - 1)).toFixed(3),
        })),
      };
    };
    return [before && build(before, 'before'), after && build(after, 'after')].filter(
      (b): b is Bar => !!b,
    );
  });
}
