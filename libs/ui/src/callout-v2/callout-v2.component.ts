import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { CalloutV2Icon, CalloutV2Tone } from './callout-v2.variants';

/**
 * Callout — identity v2 (foundations-modern).
 *
 * A quiet note inside a panel or under a section (how figures are estimated, a
 * condition, a caveat). `tone="error"` marks a blocking problem and announces
 * as `role="alert"`. Not for page-level alerts — use Toast or a field error.
 *
 * Icon: `info` (default) or `alert` (default for the error tone); decorative.
 * Content is projected; `title` renders the bold lead line.
 */
@Component({
  selector: 'afi-callout-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './callout-v2.component.html',
  styleUrls: ['./callout-v2.component.scss'],
})
export class CalloutV2Component {
  readonly title = input<string | null>(null);
  readonly tone = input<CalloutV2Tone>('default');
  readonly icon = input<CalloutV2Icon | null>(null);

  readonly iconName = computed<CalloutV2Icon>(() => this.icon() ?? (this.tone() === 'error' ? 'alert' : 'info'));
  readonly classes = computed(() =>
    this.tone() === 'error' ? 'afi-callout-v2 afi-callout-v2--error' : 'afi-callout-v2',
  );
}
