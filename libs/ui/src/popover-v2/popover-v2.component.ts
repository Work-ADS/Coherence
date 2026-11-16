import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';

import { presenceV2 } from '../motion-v2';
import type { PopoverV2Align } from './popover-v2.variants';

let nextId = 0;

/**
 * Popover — identity v2 (foundations-modern).
 *
 * A small anchored panel (Dialog surface) opened by a trigger. Click (or Enter /
 * Space on a button trigger) toggles it; Esc, a click outside or the close
 * button closes it and returns focus to the trigger. Opens on the spring under
 * the trigger and leaves on the exit curve (`closeWithMotion` via `presenceV2`);
 * on phones (narrow viewports) it becomes a bottom sheet. `open` is two-way.
 *
 * Slots: `[slot=trigger]` (the first button / link inside it receives
 * `aria-expanded`, `aria-controls`, `aria-haspopup="dialog"`), default content
 * (body), `[slot=footer]` (trailing action row).
 *
 * A11y: `role="dialog"` with `aria-modal="false"`, labelled by the title; focus
 * moves into the panel on open (an `[autofocus]` element, then the first
 * control in body / footer, else the panel itself).
 */
@Component({
  selector: 'afi-popover-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './popover-v2.component.html',
  styleUrls: ['./popover-v2.component.scss'],
  host: { class: 'afi-popover-v2' },
})
export class PopoverV2Component {
  readonly title = input<string | null>(null);
  readonly description = input<string | null>(null);
  readonly open = model<boolean>(false);
  readonly align = input<PopoverV2Align>('start');
  /** Any CSS length; overrides the default panel width. */
  readonly width = input<string | null>(null);
  readonly closeLabel = input<string>('Cerrar');

  readonly panelId = `afi-popover-v2-${nextId++}`;
  readonly titleId = `${this.panelId}-t`;
  readonly panelClasses = computed(() => `afi-popover-v2__panel afi-popover-v2__panel--${this.align()}`);

  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly trigger = viewChild.required<ElementRef<HTMLElement>>('trigger');
  readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  readonly presence = presenceV2(this.open, () => this.panel(), { kind: 'pop' });

  constructor() {
    // ARIA wiring on the projected trigger control.
    effect(() => {
      const isOpen = this.open();
      const control = this.triggerControl();
      if (!control) return;
      control.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      control.setAttribute('aria-controls', this.panelId);
      control.setAttribute('aria-haspopup', 'dialog');
    });

    // Outside click + Esc while open.
    effect((onCleanup) => {
      if (!this.open()) return;
      const onDoc = (e: Event) => {
        if (!this.root().nativeElement.contains(e.target as Node)) this.open.set(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          this.close();
        }
      };
      document.addEventListener('pointerdown', onDoc);
      document.addEventListener('keydown', onKey);
      onCleanup(() => {
        document.removeEventListener('pointerdown', onDoc);
        document.removeEventListener('keydown', onKey);
      });
    });

    // Move focus into the panel when it appears.
    effect(() => {
      const panel = this.panel()?.nativeElement;
      if (!panel || !this.open()) return;
      const focusable = "input, select, textarea, button, [href], [tabindex]:not([tabindex='-1'])";
      const body = panel.querySelector('.afi-popover-v2__body');
      const footer = panel.querySelector('.afi-popover-v2__footer');
      const target =
        panel.querySelector<HTMLElement>('[autofocus]') ??
        body?.querySelector<HTMLElement>(focusable) ??
        footer?.querySelector<HTMLElement>(focusable) ??
        panel.querySelector<HTMLElement>(focusable) ??
        panel;
      target.focus({ preventScroll: true });
    });
  }

  toggle(): void {
    this.open.update((v) => !v);
  }

  /** Closes the panel and returns focus to the trigger. */
  close(): void {
    this.open.set(false);
    this.triggerControl()?.focus();
  }

  private triggerControl(): HTMLElement | null {
    const wrap = this.trigger().nativeElement;
    const first = wrap.firstElementChild as HTMLElement | null;
    if (!first) return null;
    return (first.matches('button,[href],[tabindex]') ? first : first.querySelector<HTMLElement>('button,[href],[tabindex]')) ?? first;
  }
}
