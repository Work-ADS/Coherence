import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type FigureTone = 'ok' | 'problem';

/**
 * The verdict chip shared by FigureStrip and SummaryPanel: a ✓ (ok) or ✕
 * (problem) mark and a short text, in the success or error feedback roles. The
 * mark is decorative; the text carries the verdict, so the colour never does
 * on its own. Use no chip rather than a neutral one.
 */
@Component({
  selector: 'afi-figure-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './figure-status.component.html',
  styleUrls: ['./figure-status.component.scss'],
  host: { '[class]': '"afi-figure-status--" + tone()' },
})
export class FigureStatusComponent {
  readonly tone = input.required<FigureTone>();
  readonly text = input<string | null>(null);
}
