import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';

import { FigureStatusComponent, type FigureTone } from './figure-status.component';

export interface FigureStripItem {
  /** What the figure measures, e.g. «Patrimonio a la jubilación · 67 años». */
  label: string;
  /** The figure, already formatted («1.388.620 €», «96 años»). */
  value: string;
  /** `ok` draws a ✓ chip, `problem` a ✕ chip. Omitted: no chip. */
  tone?: FigureTone;
  /** Chip text, e.g. «Supera el objetivo», «Déficit». */
  status?: string;
  /** Tertiary text after the chip, e.g. «2045». */
  meta?: string;
  /** Point the cell pins the body to. A cell with `at` is a toggle button. */
  at?: number | string;
}

/**
 * 2–4 headline figures as joined cells in one row: same height, hairline
 * dividers, no frame of its own (it sits in a framed section between the
 * section's row hairlines, never in a Card). Each cell: label, figure, then one
 * line with the verdict chip and meta text. On a narrow container the
 * cells stack and the dividers turn horizontal.
 *
 * A cell with `at` is a toggle button (`aria-pressed`); clicking it emits
 * `pin` with its `at` so the section body can pin to that point.
 */
@Component({
  selector: 'afi-figure-strip',
  standalone: true,
  imports: [NgTemplateOutlet, FigureStatusComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './figure-strip.component.html',
  styleUrls: ['./figure-strip.component.scss'],
})
export class FigureStripComponent {
  readonly items = input.required<FigureStripItem[]>();
  /** The currently pinned point; the matching cell shows `aria-pressed`. */
  readonly pinned = input<number | string | null>(null);
  /** Group name. */
  readonly ariaLabel = input('Cifras clave');
  /** Fires with the cell's `at`. */
  readonly pin = output<number | string>();

  constructor() {
    effect(() => {
      const n = this.items().length;
      if (n < 2 || n > 4) console.warn(`afi-figure-strip: use 2–4 figures (got ${n}).`);
    });
  }
}
