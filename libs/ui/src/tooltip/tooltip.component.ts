import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  OnDestroy,
  signal,
  viewChild,
} from '@angular/core';
import { FloatingPanel, onOverlayEscape } from '../floating-panel';
import { closeWithMotion, openWithMotion } from '../motion-v2';
import { KbdComponent } from '../kbd';
import { TooltipAlign, TooltipPosition } from './tooltip.variants';

let nextId = 0;

/**
 * Tooltip — wraps any element and shows a label on hover/focus.
 *
 * Usage:
 *   <afi-tooltip text="Guardar cambios">
 *     <button>💾</button>
 *   </afi-tooltip>
 *
 *   <!-- With keyboard shortcut hint -->
 *   <afi-tooltip text="Renombrar" [shortcut]="['Enter']">
 *     <button>✏️</button>
 *   </afi-tooltip>
 *
 *   <!-- Help text: opens on click and tap too, wraps over several lines -->
 *   <afi-tooltip text="…" [openOnClick]="true" [multiline]="true" [maxWidth]="280">…</afi-tooltip>
 *
 * The bubble is portalled to <body> (or the open dialog) and positioned fixed,
 * so a scroll container around the trigger can neither clip it nor grow a
 * scrollbar because of it. It follows the trigger on scroll and flips at the
 * viewport edge. Escape closes an open tooltip and stops there, so a dialog or
 * drawer behind it stays open (see overlay-escape).
 */
@Component({
  selector: 'afi-tooltip',
  standalone: true,
  imports: [KbdComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tooltip.component.html',
  styleUrls: ['./tooltip.component.scss'],
})
export class TooltipComponent implements OnDestroy {
  readonly text = input.required<string>();
  /** `auto` picks top, bottom, right or left, whichever fits, and stays inside the viewport. */
  readonly position = input<TooltipPosition>('bottom');

  /** `start` anchors the bubble to the trigger's start edge instead of centring it. */
  readonly align = input<TooltipAlign>('center');

  /** Renders this word as the trigger, with a dotted underline (a definition) instead of projected content. */
  readonly term = input<string>('');

  /** A click on the trigger toggles the bubble pinned open (hover / focus can no longer close it);
   *  Escape and a click outside close it. The trigger's `aria-expanded` is not set here: the
   *  consumer's own control owns its semantics. */
  readonly pinnable = input<boolean>(false);
  readonly disabled = input<boolean>(false);

  /** Keyboard shortcut keys to display via afi-kbd inside the tooltip. */
  readonly shortcut = input<string[] | null>(null);

  /** Delay in ms before showing on hover or focus. */
  readonly delayMs = input<number>(250);

  /** Also opens on click or tap. Focus alone misses a trigger that already has
   *  focus after Escape, browsers that do not focus buttons on click, and touch.
   *  Opens, never toggles, so a click after hover does not close it. */
  readonly openOnClick = input<boolean>(false);

  /** Wraps the bubble over several lines (help text) instead of one line. */
  readonly multiline = input<boolean>(false);

  /** Widest the bubble grows, as a pixel number or any CSS length. Default `--tooltip-max-width`. */
  readonly maxWidth = input<number | string | null>(null);

  private readonly anchorEl = viewChild<ElementRef<HTMLElement>>('anchorEl');
  private readonly bubbleEl = viewChild<ElementRef<HTMLElement>>('bubbleEl');

  /** Logical state: the pointer or focus is on the trigger, or the bubble is pinned. */
  private readonly visible = signal(false);
  /** The bubble is on screen: true while open and while its exit plays. */
  private readonly shown = signal(false);
  private readonly dismissed = signal(false);
  private readonly pinned = signal(false);
  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly floating = new FloatingPanel();
  private disposeEscape: (() => void) | null = null;

  readonly tooltipId = `afi-tooltip-${nextId++}`;

  readonly popClass = computed(() => {
    const parts = ['tooltip__pop'];
    if (this.shown()) parts.push('tooltip__pop--in');
    if (this.multiline()) parts.push('tooltip__pop--multiline');
    return parts.join(' ');
  });

  readonly maxWidthStyle = computed(() => {
    const w = this.maxWidth();
    return w === null ? null : typeof w === 'number' ? `${w}px` : w;
  });

  constructor() {
    // After the template has applied `--in`, so the bubble has a size to place.
    afterRenderEffect(() => {
      const bubble = this.bubbleEl()?.nativeElement;
      const anchor = this.anchorEl()?.nativeElement;
      if (this.shown() && bubble && anchor) {
        this.floating.attach(bubble, anchor, {
          side: this.resolveSide(bubble, anchor),
          align: this.align() === 'start' ? 'start' : 'center',
          onOutside: this.pinned() ? () => this.dismiss() : undefined,
        });
        this.disposeEscape ??= onOverlayEscape(() => this.dismiss());
      } else {
        this.release();
      }
    });
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.release();
  }

  onEnter(): void {
    this.dismissed.set(false);
    this.clearTimer();
    const delay = this.delayMs();
    if (delay <= 0) this.show();
    else this.showTimer = setTimeout(() => this.show(), delay);
  }

  onLeave(): void {
    this.clearTimer();
    if (this.pinned()) return;
    this.hide();
  }

  onClick(): void {
    if (this.disabled()) return;
    if (this.pinnable()) {
      if (this.pinned()) {
        this.dismiss();
      } else {
        this.dismissed.set(false);
        this.clearTimer();
        this.pinned.set(true);
        this.show();
      }
      return;
    }
    if (!this.openOnClick()) return;
    this.dismissed.set(false);
    this.clearTimer();
    this.show();
  }

  private show(): void {
    if (this.disabled() || this.dismissed()) return;
    this.visible.set(true);
    this.shown.set(true);
    // Coming back while the exit plays reverses it from where it is (no jump).
    void openWithMotion(this.bubbleEl()?.nativeElement);
  }

  private dismiss(): void {
    this.pinned.set(false);
    this.dismissed.set(true);
    this.hide();
  }

  /** Plays the exit (`pop`, `--mo-dur-exit`), then takes the bubble off screen. */
  private hide(): void {
    this.visible.set(false);
    const bubble = this.bubbleEl()?.nativeElement;
    if (!this.shown()) return;
    void closeWithMotion(bubble, {
      kind: 'pop',
      onDone: () => {
        if (!this.visible()) this.shown.set(false);
      },
    });
  }

  /** `auto`: the first of top, bottom, right, left whose bubble fits the viewport, else the roomiest. */
  private resolveSide(bubble: HTMLElement, anchor: HTMLElement): Exclude<TooltipPosition, 'auto'> {
    const side = this.position();
    if (side !== 'auto') return side;
    const a = anchor.getBoundingClientRect();
    const p = bubble.getBoundingClientRect();
    const cs = getComputedStyle(bubble);
    const gapY = parseFloat(cs.marginTop) || 0;
    const gapX = parseFloat(cs.marginLeft) || 0;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    if (a.top - gapY - p.height >= 0) return 'top';
    if (a.bottom + gapY + p.height <= vh) return 'bottom';
    if (a.right + gapX + p.width <= vw) return 'right';
    if (a.left - gapX - p.width >= 0) return 'left';
    return 'bottom';
  }

  private clearTimer(): void {
    if (this.showTimer) clearTimeout(this.showTimer);
    this.showTimer = null;
  }

  private release(): void {
    this.floating.detach();
    this.disposeEscape?.();
    this.disposeEscape = null;
  }
}
