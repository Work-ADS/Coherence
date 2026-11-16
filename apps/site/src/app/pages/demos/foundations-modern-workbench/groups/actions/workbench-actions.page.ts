import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChildren,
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

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchIndexService } from '../../workbench-index.service';
import { ACTIONS_COPY } from './workbench-actions.copy';

/**
 * Workbench — Actions.
 *
 * One group page of the identity v2 workbench, lazy-loaded under the shared
 * shell (`/workbench/actions`). The shell owns the side menu and the page title;
 * this page owns its sections, their demo state and their bilingual copy.
 */
@Component({
  selector: 'site-workbench-actions-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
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

  /** The component titles, read by the shell's side index. */
  readonly groupTitles = viewChildren<ElementRef<HTMLElement>>('wbGroup');

  constructor() {
    inject(WorkbenchIndexService).register(this.groupTitles);
  }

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
