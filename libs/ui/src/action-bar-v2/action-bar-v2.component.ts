import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';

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

  protected readonly note = computed(() => (this.empty() ? this.summary()?.emptyNote : this.summary()?.note));
  protected readonly hostClass = computed(() => {
    const parts = ['afi-action-bar-v2', `afi-action-bar-v2--${this.variant()}`];
    if (this.variant() === 'summary' && !this.phoneOnly()) parts.push('afi-action-bar-v2--all');
    return parts.join(' ');
  });
}
