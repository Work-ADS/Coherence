import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewEncapsulation, computed, inject, input, signal } from '@angular/core';

/** Container widths (CSS px) where the summary bar gives way to the pill. */
const SUMMARY_MAX_WIDTH = 640;
const PILL_MIN_WIDTH = 768;

export type ActionBarV2Variant = 'summary' | 'pill';

/** The running summary of the `summary` variant. */
export interface ActionBarV2Summary {
  label: string;
  value: string;
  note?: string;
  /** Shown instead of `note` while `empty`. */
  emptyNote?: string;
}

/**
 * ActionBar — identity v2 (foundations-modern). DS: ActionBar.
 *
 * `summary` (default): the phone bottom bar with a running summary on the start side
 * (caption, figure, a note line) and the primary action on the end side. STICKY at the
 * bottom of its container, not fixed: it never covers content and releases at the end of
 * the list. Phone only (`phoneOnly` false for every width). `empty` shows "—" and
 * `summary.emptyNote` (bind `[disabled]="empty"` on the projected primary yourself).
 * Bleeds to the container edges with `--action-bar-bleed` (default 24 px page padding;
 * 0 disables).
 *
 * `pill`: the DESKTOP bar, a centred floating rounded pill (sticky above the bottom,
 * hairline, `--elevation-4`, width = its content); shows above 768 px only.
 *
 * Responsive: the bar answers to the width of its CONTAINER (its parent element), not the
 * window: the summary bar shows in a container up to 640 wide (any width with `phoneOnly`
 * false); the pill shows above 768 and, as in the DS, gives way to the summary bar below it
 * unless `pillOnPhones` keeps it.
 *
 * Slots: default (leading controls), `[slot=secondary]`, `[slot=primary]`; the
 * `.afi-action-bar-v2__sep` span draws the divider inside a pill.
 *
 * Motion: spring entrance on mount (`enter`, `--action-bar-delay` to stagger after a page
 * transition; the phone summary waits for it by default); it leaves on the exit tokens
 * when `hidden` (also automatic under any open `<dialog>`). Glass surface from
 * `--bar-glass-*`. Reduced motion: no entrance, no transition. `role="group"`, the summary
 * is `aria-live="polite"`.
 */
@Component({
  selector: 'afi-action-bar-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './action-bar-v2.component.html',
  styleUrls: ['./action-bar-v2.component.scss'],
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '[class]': 'hostClass()',
    '[attr.data-empty]': 'empty() ? "true" : null',
    '[attr.data-hidden]': 'hidden() ? "true" : null',
    '[attr.data-enter]': 'enter() && variant() === "summary" ? "true" : null',
  },
})
export class ActionBarV2Component {
  readonly variant = input<ActionBarV2Variant>('summary');
  readonly summary = input<ActionBarV2Summary | null>(null);
  readonly empty = input<boolean>(false);
  readonly hidden = input<boolean>(false);
  /** Spring entrance on mount (summary only). */
  readonly enter = input<boolean>(true);
  readonly phoneOnly = input<boolean>(true);
  readonly label = input<string>('Acciones');
  /** Keep the pill in narrow containers too (the DS swaps it for the summary bar there). */
  readonly pillOnPhones = input<boolean>(false);

  /** Width of the container (the parent element), measured. */
  private readonly containerWidth = signal(Number.POSITIVE_INFINITY);

  protected readonly note = computed(() => (this.empty() ? this.summary()?.emptyNote : this.summary()?.note));
  protected readonly hostClass = computed(() => {
    const parts = ['afi-action-bar-v2', `afi-action-bar-v2--${this.variant()}`];
    const width = this.containerWidth();
    const show =
      this.variant() === 'pill'
        ? this.pillOnPhones() || width > PILL_MIN_WIDTH
        : !this.phoneOnly() || width <= SUMMARY_MAX_WIDTH;
    if (show) parts.push('afi-action-bar-v2--show');
    return parts.join(' ');
  });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const parent = host.parentElement;
      if (!parent) return;
      this.containerWidth.set(parent.clientWidth);
      if (typeof ResizeObserver === 'undefined') return;
      const ro = new ResizeObserver(() => this.containerWidth.set(parent.clientWidth));
      ro.observe(parent);
      destroyRef.onDestroy(() => ro.disconnect());
    });
  }
}
