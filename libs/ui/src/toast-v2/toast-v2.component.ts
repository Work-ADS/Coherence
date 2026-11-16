import { ChangeDetectionStrategy, Component, effect, ElementRef, HostListener, input, output, signal, viewChild } from '@angular/core';

import { KbdComponent } from '../kbd';
import { presenceV2 } from '../motion-v2';
import type { ToastV2Placement } from './toast-v2.variants';

/**
 * Toast v2 — identity v2 (foundations-modern).
 *
 * The v2 successor of `afi-toast`: same anatomy and same contract, restyled onto
 * the modern semantic layer (inverse surface, Libre Franklin, control gaps,
 * motion tokens). Renders correctly only inside a `[data-foundation="modern"]`
 * scope.
 *
 * Anatomy, left to right: [undo action + optional keycap] · divider · message ·
 * divider · dismiss.
 *
 * Stateless by design — the parent owns visibility and the auto-dismiss timer,
 * so the same component serves a 5s undo toast and a sticky error. `shortcut`
 * renders an inline `<afi-kbd>` (e.g. `['⌘', 'Z']`); display-only, the binding
 * lives in the consumer.
 *
 * A11y: the pill is a `role="status"` / `aria-live="polite"` region, so the
 * message is announced without stealing focus. Both controls are real buttons
 * with explicit labels.
 */
@Component({
  selector: 'afi-toast-v2',
  standalone: true,
  imports: [KbdComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toast-v2.component.html',
  styleUrls: ['./toast-v2.component.scss'],
})
export class ToastV2Component {
  readonly message = input<string>('');
  readonly undoLabel = input<string>('Deshacer');
  readonly visible = input<boolean>(false);
  readonly showUndo = input<boolean>(true);
  readonly shortcut = input<string[]>([]);
  readonly placement = input<ToastV2Placement>('bottom-center');
  /** Overrides the dismiss control's accessible name. */
  readonly dismissLabel = input<string>('Cerrar aviso');

  private readonly pill = viewChild('pill', { read: ElementRef });

  /**
   * Keeps the pill mounted until it has left: it drops back to its resting pose
   * (down, smaller, blurred) on `--mo-dur-exit`. Showing it again mid-exit
   * reverses the exit.
   */
  readonly presence = presenceV2(this.visible, () => this.pill(), { kind: 'drop' });

  /**
   * CSS selector of an element to centre the toast on (a card), instead of the
   * viewport. Sets the toast's `--toast-l` / `--toast-r` from that element's
   * bounds while visible; the same variables can be set on the host by hand.
   */
  readonly container = input<string | null>(null);

  readonly bounds = signal<{ l: number; r: number } | null>(null);

  constructor() {
    effect(() => {
      if (this.visible() && this.container()) this.measure();
      else this.bounds.set(null);
    });
  }

  @HostListener('window:resize')
  measure(): void {
    const selector = this.container();
    const el = selector ? document.querySelector(selector) : null;
    if (!el) {
      this.bounds.set(null);
      return;
    }
    const rect = el.getBoundingClientRect();
    this.bounds.set({ l: rect.left, r: document.documentElement.clientWidth - rect.right });
  }

  readonly undo = output<void>();
  readonly dismissed = output<void>();
}
