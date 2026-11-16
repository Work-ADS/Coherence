import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/**
 * ShellBar — identity v2 (foundations-modern). DS: `.afi-shell__bar`.
 *
 * The sticky bar at the top of the product shell column: it sits on the shell canvas
 * (`--canvas-shell`, default `--control-background-hover`) and turns into the glass
 * surface (`--bar-glass-*`, plus a hairline) as the page scrolls, driven by the scroll
 * position of its nearest scrolling ancestor (`animation-timeline: scroll(nearest)`: the
 * page, or the panel the bar sits in) running `afi-shell-glass` over the first
 * `--dimension-6` of scroll): no JS, no listener. Browsers without scroll timelines keep
 * the plain canvas bar. Reduced motion: no animation. Project an `afi-navbar-v2`; its own
 * surface and bottom border go transparent so the glass shows through.
 */
@Component({
  selector: 'afi-shell-bar-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './shell-bar-v2.component.html',
  styleUrls: ['./shell-bar-v2.component.scss'],
  host: { class: 'afi-shell-bar-v2' },
})
export class ShellBarV2Component {}
