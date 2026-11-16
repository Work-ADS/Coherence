import { ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, computed, effect, inject, input, output, signal, viewChild } from '@angular/core';

import { ButtonV2Component } from '../../button-v2/button-v2.component';
import { MenuItemV2Component } from '../../menu-v2/menu-item-v2.component';
import { MenuV2Component } from '../../menu-v2/menu-v2.component';
import { presenceV2 } from '../../motion-v2';

export interface BudgetMenuOption {
  value: string;
  title: string;
  description?: string;
}

let nextId = 0;

/**
 * BudgetMenu — pattern (Afi Apps Design System → Patterns → BudgetMenu).
 *
 * A secondary button that opens a menu of rich choices ABOVE it (Sarevi
 * "Presupuesto personalizado" in the Resumen action bar): a question as the menu
 * title, then options with a title and a line of description. Opens on the
 * spring, the options stagger in, the chevron turns. The menu lines up with the
 * button's right edge when the button sits in the right half of the screen, else
 * with its left edge, so it never runs off screen. Keyboard: arrows move, Enter
 * picks, Esc or a click outside closes and returns focus to the button.
 */
@Component({
  selector: 'afi-budget-menu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component, MenuItemV2Component, MenuV2Component],
  templateUrl: './budget-menu.component.html',
  styleUrls: ['./budget-menu.component.scss'],
  host: { class: 'afi-budget-menu' },
})
export class BudgetMenuComponent {
  readonly label = input<string>('Presupuesto personalizado');
  readonly title = input<string | null>('¿Con quién quiere el presupuesto?');
  readonly options = input<readonly BudgetMenuOption[]>([]);
  readonly size = input<'sm' | 'md'>('md');
  readonly selected = output<string>();

  protected readonly open = signal(false);
  protected readonly align = signal<'start' | 'end'>('end');
  protected readonly panelId = `afi-budget-menu-${nextId++}`;
  protected readonly panelClass = computed(() => `afi-budget-menu__panel afi-budget-menu__panel--${this.align()}`);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly panel = viewChild<unknown, ElementRef<HTMLElement>>('panel', { read: ElementRef });
  protected readonly presence = presenceV2(this.open, () => this.panel(), { kind: 'pop' });

  constructor() {
    effect((onCleanup) => {
      if (!this.open()) return;
      const onDoc = (e: Event) => {
        if (!this.host.nativeElement.contains(e.target as Node)) this.open.set(false);
      };
      document.addEventListener('pointerdown', onDoc);
      onCleanup(() => document.removeEventListener('pointerdown', onDoc));
    });

    // Focus the first option once the panel is there.
    effect(() => {
      const panel = this.panel()?.nativeElement;
      if (panel && this.open()) panel.querySelector<HTMLElement>('[role="menuitem"]')?.focus({ preventScroll: true });
    });
  }

  protected toggle(): void {
    if (!this.open()) {
      const r = this.host.nativeElement.getBoundingClientRect();
      this.align.set(r.left + r.width / 2 > document.documentElement.clientWidth / 2 ? 'end' : 'start');
    }
    this.open.set(!this.open());
  }

  protected pick(value: string): void {
    this.open.set(false);
    this.selected.emit(value);
  }

  protected onKey(event: KeyboardEvent): void {
    const panel = this.panel()?.nativeElement;
    if (!panel) return;
    const items = Array.from(panel.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      (items[i + 1] ?? items[0])?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      (items[i - 1] ?? items[items.length - 1])?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.open.set(false);
      this.host.nativeElement.querySelector<HTMLElement>('button')?.focus();
    } else if (event.key === 'Tab') {
      this.open.set(false);
    }
  }
}
