import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, model, output } from '@angular/core';

import { CardV2Component } from '../../card-v2/card-v2.component';
import { CheckboxV2Component } from '../../checkbox-v2/checkbox-v2.component';
import { DrawerV2Component } from '../../drawer-v2/drawer-v2.component';
import type { DrawerV2Size } from '../../drawer-v2/drawer-v2.variants';
import { LinkV2Component } from '../../link-v2/link-v2.component';

/**
 * MeasureRow — pattern (Afi Apps Design System → Patterns → MeasureRow).
 *
 * One measure in a Medidas list (Sarevi): checkbox, name, tags / badges, an
 * optional note when it is blocked, the amount with the administrative fee, and
 * a "Detalles" link that opens the measure in a Drawer. Clicking anywhere on the
 * card toggles it. Selected = strong border; blocked = 60 % and not clickable;
 * locked = mandatory (cannot be unticked).
 *
 * Slots: `[slot=tags]` (`afi-tag-v2` / `afi-badge-v2`), `[slot=details]` (the
 * Drawer body) and `[slot=footer]` (the Drawer actions, each button direct).
 * `hasDetails` shows the link and mounts the Drawer; `detailsOpen` is two-way,
 * so a footer button can close it. `actionClicked` fires on the link too, for a
 * consumer that opens its own drawer instead.
 *
 * Put rows in an element with `role="list"`; the host is the `listitem`.
 * Drawer note: `afi-drawer-v2` takes its description as a string, so the DS
 * "tags under the title" line is not repeated in the Drawer header.
 */
@Component({
  selector: 'afi-measure-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CardV2Component, CheckboxV2Component, DrawerV2Component, LinkV2Component],
  host: { role: 'listitem', class: 'afi-measure-row-host' },
  templateUrl: './measure-row.component.html',
  styleUrls: ['./measure-row.component.scss'],
})
export class MeasureRowComponent {
  readonly name = input.required<string>();
  readonly note = input<string | null>(null);
  readonly amount = input.required<string>();
  readonly fee = input<string | null>(null);
  readonly selected = model<boolean>(false);
  readonly blocked = input<boolean>(false);
  readonly locked = input<boolean>(false);
  readonly actionLabel = input<string>('Detalles');
  readonly hasDetails = input<boolean>(false);
  readonly detailsOpen = model<boolean>(false);
  readonly drawerSize = input<DrawerV2Size>('sm');
  readonly actionClicked = output<void>();

  readonly canToggle = computed(() => !this.blocked() && !this.locked());
  readonly ariaLabel = computed(() => `Incluir ${this.name()}`);

  onCard(event: MouseEvent): void {
    if (!this.canToggle()) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("button, a, input, select, textarea, label, [role='button'], dialog")) return;
    this.selected.set(!this.selected());
  }

  onAction(): void {
    this.actionClicked.emit();
    if (this.hasDetails()) this.detailsOpen.set(true);
  }
}
