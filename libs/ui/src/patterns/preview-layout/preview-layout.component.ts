import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, signal } from '@angular/core';

import { SheetBarV2Component } from '../../sheet-bar-v2/sheet-bar-v2.component';

export type PreviewLayoutMobile = 'stack' | 'sheet';

let nextId = 0;

/**
 * PreviewLayout — pattern (Afi Apps Design System → Patterns → PreviewPanel).
 *
 * One column on phones. On wide screens the content is on the left and the panel
 * (a fixed-width column) on the right, the panel sticking under the header while it fits
 * on screen, and the actions row under both. `mobile="sheet"` (Sarevi Datos):
 * on narrow screens the panel becomes an `afi-sheet-bar-v2` pinned to the bottom of
 * the content that opens it (`sheetSummary` is its line).
 *
 * Slots: default = main content, `[slot=panel]` (an `afi-preview-panel`) and
 * `[slot=actions]` (the Anterior / Continuar buttons, as direct children).
 */
@Component({
  selector: 'afi-preview-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [SheetBarV2Component],
  templateUrl: './preview-layout.component.html',
  styleUrls: ['./preview-layout.component.scss'],
  host: { class: 'afi-preview-layout', '[class.afi-preview-layout--sheet]': "mobile() === 'sheet'" },
})
export class PreviewLayoutComponent {
  readonly mobile = input<PreviewLayoutMobile>('stack');
  /** One-line summary shown on the sheet bar (mobile="sheet"). */
  readonly sheetSummary = input<string>('');

  protected readonly open = signal(false);
  protected readonly panelId = `afi-preview-${nextId++}`;
}
