import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';

import type { CalloutV2Icon, CalloutV2Tone } from './callout-v2.variants';

/**
 * Callout — identity v2 (foundations-modern).
 *
 * A quiet note inside a panel or under a section (how figures are estimated, a
 * condition, a caveat). `tone="error"` marks a blocking problem and announces
 * as `role="alert"`. Not for page-level alerts — use Toast or a field error.
 *
 * `tone="info"` is the blue note (`--info-*`). Icon: `info` (default) or `alert` (default
 * for the error tone); decorative; `[icon]="false"` removes it. Content is projected;
 * `title` renders the bold lead line. `[slot=action]` puts a link or ghost button at the
 * end of the callout (it takes the callout's colour).
 */
@Component({
  selector: 'afi-callout-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './callout-v2.component.html',
  styleUrls: ['./callout-v2.component.scss'],
})
export class CalloutV2Component {
  readonly title = input<string | null>(null);
  readonly tone = input<CalloutV2Tone>('default');
  /** `false` drops the icon. */
  readonly icon = input<CalloutV2Icon | false | null>(null);

  readonly showIcon = computed(() => this.icon() !== false);
  readonly iconName = computed<CalloutV2Icon>(() => {
    const icon = this.icon();
    if (icon === 'info' || icon === 'alert') return icon;
    return this.tone() === 'error' ? 'alert' : 'info';
  });
  readonly classes = computed(() => (this.tone() === 'default' ? 'afi-callout-v2' : `afi-callout-v2 afi-callout-v2--${this.tone()}`));
}
