import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * StepperBar — identity v2 (foundations-modern). DS: StepperBar.
 *
 * The stepper as its own bar below the app header: a translucent blurred surface
 * (control background at 90 % + backdrop blur and saturate), a bottom hairline, the
 * projected `afi-stepper` centred and an `[slot=end]` (reference code and its Copiar
 * button) at the end. Sticky under the header at `--stepper-bar-top` (default
 * `--ctl-h` + `--hdr-h`). Wraps to two rows on phones.
 *
 * `stuck`: once the page has scrolled under the bar it takes exactly the glass of the
 * stuck `afi-app-header-v2` (`--bar-glass-background` / `--bar-glass-filter`); toggle
 * both bars with the same scroll condition. `compact` (phone): `true` fades the bar out
 * and lifts it on the exit tokens while `afi-step-progress-v2` slides in on the same
 * flag; keyboard focus inside brings it back; above the phone breakpoint it changes
 * nothing. Leave it `null` for no `data-compact` and no transition. Reduced motion:
 * no transition. `observeAppBars()` (motion-v2) publishes `--hdr-h` / `--sh-h`.
 */
@Component({
  selector: 'afi-stepper-bar-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stepper-bar-v2.component.html',
  styleUrls: ['./stepper-bar-v2.component.scss'],
  host: {
    class: 'afi-stepper-bar-v2',
    '[class.afi-stepper-bar-v2--stuck]': 'stuck()',
    '[attr.data-compact]': 'compact() === null ? null : compact() ? "true" : "false"',
  },
})
export class StepperBarV2Component {
  readonly stuck = input<boolean>(false);
  readonly compact = input<boolean | null>(null);
}
