import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  ButtonV2Component,
  IconButtonV2Component,
  LinkV2Component,
  PromptLinkV2Component,
} from '@coherence/ui';
import type {
  ButtonV2Size,
  ButtonV2Variant,
  IconButtonV2Size,
  IconButtonV2Variant,
} from '@coherence/ui';

import { CopyCodeV2Component } from '@coherence/ui/copy-code-v2';
import { OrbButtonV2Component } from '@coherence/ui/orb-button-v2';
import { RippleButtonV2Component } from '@coherence/ui/ripple-button-v2';
import { SlideButtonV2Component } from '@coherence/ui/slide-button-v2';

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchComponentFrameComponent } from '../../workbench-component-frame/workbench-component-frame.component';
import { injectWorkbenchSlug } from '../../workbench.catalog';
import { ACTIONS_COPY } from './workbench-actions.copy';

/**
 * Workbench — Actions.
 *
 * One group page of the identity v2 workbench, lazy-loaded under the shared
 * shell (`/workbench/actions/<component>`). The route names the component; the
 * frame (breadcrumb, H1, docs region, prev / next) wraps its sections, and this
 * page owns those sections, their demo state and their bilingual copy.
 */
@Component({
  selector: 'site-workbench-actions-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CopyCodeV2Component,
    OrbButtonV2Component,
    RippleButtonV2Component,
    SlideButtonV2Component,
    WorkbenchComponentFrameComponent,
    ButtonV2Component,
    IconButtonV2Component,
    LinkV2Component,
    PromptLinkV2Component,
  ],
  templateUrl: './workbench-actions.page.html',
  styleUrls: ['./workbench-actions.page.scss'],
})
export class WorkbenchActionsPage {
  private readonly language = inject(LanguageService);

  /** Every rendered string resolves through here. */
  readonly t = computed(() => ACTIONS_COPY[this.language.lang()]);

  /** The component this route shows; the frame and the template render only that one. */
  readonly slug = injectWorkbenchSlug();

  readonly variants: ButtonV2Variant[] = ['primary', 'secondary', 'ghost', 'destructive'];

  readonly sizes: ButtonV2Size[] = ['xs', 'sm', 'md', 'lg'];

  // Icon button — shares the button's variants; sizes are sm/md/lg (no xs).
  readonly iconButtonVariants: IconButtonV2Variant[] = ['primary', 'secondary', 'ghost', 'destructive'];

  readonly iconButtonSizes: IconButtonV2Size[] = ['sm', 'md', 'lg'];

  readonly labels = computed<Record<ButtonV2Variant, string>>(() => ({
    primary: this.t().btnPrimary,
    secondary: this.t().btnSecondary,
    ghost: this.t().btnGhost,
    destructive: this.t().btnDestructive,
  }));

  readonly simulating = signal(false);

  onSimulate(): void {
    if (this.simulating()) {
      return;
    }

    this.simulating.set(true);
    setTimeout(() => this.simulating.set(false), 2000);
  }


}
