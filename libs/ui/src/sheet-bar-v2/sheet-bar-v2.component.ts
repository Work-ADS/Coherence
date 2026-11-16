import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * SheetBar — identity v2 (foundations-modern).
 *
 * The phone bar that opens a collapsed panel or bottom sheet. One-line summary
 * and a chevron that turns when `expanded`. The page decides at which widths it
 * shows. A real `<button>` with `aria-expanded` / `aria-controls`.
 */
@Component({
  selector: 'afi-sheet-bar-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sheet-bar-v2.component.html',
  styleUrls: ['./sheet-bar-v2.component.scss'],
})
export class SheetBarV2Component {
  readonly text = input.required<string>();
  readonly expanded = input<boolean>(false);
  /** Id of the panel this bar opens (`aria-controls`). */
  readonly controls = input<string | null>(null);

  readonly clicked = output<MouseEvent>();
}
