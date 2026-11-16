import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, output } from '@angular/core';

import { ButtonV2Component } from '../button-v2/button-v2.component';

export type FileChipV2Icon = 'file-text' | 'file' | 'image';

/**
 * FileChip — identity v2 (Afi Apps Design System → FileChip).
 *
 * A file already chosen or attached: icon, name, size (`meta`) and, when
 * `removable`, a destructive ghost "Quitar" (`aria-label="Quitar <name>"`). A flat
 * grey block (`--background-selected`), so it never reads as a text field. Long
 * names truncate with an ellipsis. Not the drop zone: that is FileDrop.
 * `icon` picks a built-in glyph; project your own into `[slot=icon]` to replace it.
 */
@Component({
  selector: 'afi-file-chip-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component],
  templateUrl: './file-chip-v2.component.html',
  styleUrls: ['./file-chip-v2.component.scss'],
  host: { class: 'afi-file-chip-v2-host' },
})
export class FileChipV2Component {
  readonly name = input.required<string>();
  readonly meta = input<string | null>(null);
  readonly icon = input<FileChipV2Icon>('file-text');
  /** Shows the "Quitar" button; listen to `remove`. */
  readonly removable = input<boolean>(false);
  readonly removeLabel = input<string>('Quitar');

  readonly remove = output<void>();

  protected readonly text = computed(() => (this.meta() ? `${this.name()} · ${this.meta()}` : this.name()));
  protected readonly removeAria = computed(() => `${this.removeLabel()} ${this.name()}`);
}
