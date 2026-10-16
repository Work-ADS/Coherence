import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, TemplateRef, input } from '@angular/core';

import { FigureStatusComponent, type FigureTone } from '../figure-strip/figure-status.component';

export interface SummaryPanelItem {
  /** Short label above the value. */
  label: string;
  /** Finished value: a formatted figure («24.120 €») or a short status («Ordinaria»). */
  value: string;
  /** `figure` (default): the large brand figure. `pill`: a brand pill for a short status word. */
  kind?: 'figure' | 'pill';
  /** Reference line under the value: what the figure is measured against («72 % de su salario actual»). */
  meta?: string;
  /** Optional verdict chip before `meta`, as in FigureStrip. Needs `status`. */
  tone?: FigureTone;
  /** Chip text («Cubre el objetivo», «Déficit»). Only rendered with `tone`. */
  status?: string;
  /** A small visual under the line: a template holding a Sparkline or a Meter. Supporting evidence, never a second figure. */
  visual?: TemplateRef<unknown> | null;
}

/**
 * Summary of 2–4 key figures at the top of a page, on a tinted surface: label
 * over a large brand figure or a pill, optional reference line, verdict chip
 * and small visual, and an optional footer under a hairline (a disclosure
 * button and what it reveals, projected into `[slot=footer]`).
 *
 * Use it once, at the top of a page, above the sections. Never inside a table,
 * a framed section or a Card. More than four figures is a table or a
 * FigureStrip. FigureStrip is the in-section variant.
 */
@Component({
  selector: 'afi-summary-panel',
  standalone: true,
  imports: [NgTemplateOutlet, FigureStatusComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './summary-panel.component.html',
  styleUrls: ['./summary-panel.component.scss'],
  host: {
    '[style.--afi-summary-surface]': 'surface()',
    '[style.max-inline-size]': 'maxWidth()',
  },
})
export class SummaryPanelComponent {
  readonly items = input.required<SummaryPanelItem[]>();
  /** Panel surface as a CSS colour (default `--surface-subtle`). Also sets `--surface-context`. */
  readonly surface = input<string | null>(null);
  /** Max width as a CSS length. Default none. */
  readonly maxWidth = input<string | null>(null);
  /** Show the footer row. Set it when `[slot=footer]` content is projected. */
  readonly hasFooter = input(false);
}
