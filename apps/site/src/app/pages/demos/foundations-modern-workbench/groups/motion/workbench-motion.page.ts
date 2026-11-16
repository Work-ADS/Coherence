import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, viewChildren } from '@angular/core';

import { LanguageService } from '../../../../../services/language.service';
import { WORKBENCH_SHELL_COPY } from '../../foundations-modern-workbench.copy';
import { WorkbenchIndexService } from '../../workbench-index.service';

/**
 * Workbench — Motion.
 *
 * Placeholder group page: hover, press and open/close motion land here next.
 * The route and the menu entry exist already so the page can fill in place.
 */
@Component({
  selector: 'site-workbench-motion-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './workbench-motion.page.html',
  styleUrls: ['./workbench-motion.page.scss'],
})
export class WorkbenchMotionPage {
  private readonly language = inject(LanguageService);

  readonly t = computed(() => WORKBENCH_SHELL_COPY[this.language.lang()]);

  /** The component titles, read by the shell's side index. */
  readonly groupTitles = viewChildren<ElementRef<HTMLElement>>('wbGroup');

  constructor() {
    inject(WorkbenchIndexService).register(this.groupTitles);
  }
}
