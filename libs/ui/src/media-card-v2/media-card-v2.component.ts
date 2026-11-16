import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type MediaCardV2Layout = 'vertical' | 'horizontal';
export type MediaCardV2ActionStyle = 'pill' | 'ghost';
let uid = 0;

/**
 * MediaCard — identity v2 (Afi Apps Design System → MediaCard).
 *
 * A product-style card: title, subtitle, a rounded media panel (project any
 * node into `[slot=media]`, e.g. `<afi-property-model>`, which grows its trees
 * while the card is hovered or focused) and a footer with a two-line caption and
 * a compact pill. The whole card is ONE interactive element: a `<button>` (or an
 * `<a>` with `tag="a"` + `href`). The pill is a non-interactive span, so there is
 * a single tab stop, one name and no nested controls. Accessible name = title +
 * action; subtitle and caption are the description; the media is decorative.
 *
 * Hover and keyboard focus-visible: border colour change, a small lift (none under
 * reduced motion) and the media's hover tint. `layout="horizontal"`: media left,
 * copy right, action bottom right; stacks on narrow screens. `actionStyle`
 * `ghost` renders the action as a quiet text pill with an arrow that nudges.
 * `spring` swaps the lift for the spring recipe (bigger lift, press scale, media grows).
 */
@Component({
  selector: 'afi-media-card-v2',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './media-card-v2.component.html',
  styleUrls: ['./media-card-v2.component.scss'],
})
export class MediaCardV2Component {
  readonly title = input.required<string>();
  readonly subtitle = input<string | null>(null);
  readonly caption = input<string | null>(null);
  readonly action = input<string | null>(null);
  readonly actionStyle = input<MediaCardV2ActionStyle>('pill');
  readonly layout = input<MediaCardV2Layout>('vertical');
  /** Root element: a `<button>` (default) or an `<a>` with `href`. */
  readonly tag = input<'button' | 'a'>('button');
  readonly href = input<string | null>(null);
  readonly spring = input<boolean>(false);

  readonly clicked = output<{ event: MouseEvent }>();

  private readonly uid = ++uid;
  protected readonly ids = { t: `afi-media-card-v2-t${this.uid}`, s: `afi-media-card-v2-s${this.uid}`, c: `afi-media-card-v2-c${this.uid}`, a: `afi-media-card-v2-a${this.uid}` };
  protected readonly labelledBy = computed(() => (this.action() ? `${this.ids.t} ${this.ids.a}` : this.ids.t));
  protected readonly describedBy = computed(() => [this.subtitle() && this.ids.s, this.caption() && this.ids.c].filter(Boolean).join(' ') || null);
  protected readonly classes = computed(() => {
    const parts = ['afi-media-card-v2'];
    if (this.layout() === 'horizontal') parts.push('afi-media-card-v2--horizontal');
    if (this.spring()) parts.push('afi-media-card-v2--spring');
    return parts.join(' ');
  });
}
