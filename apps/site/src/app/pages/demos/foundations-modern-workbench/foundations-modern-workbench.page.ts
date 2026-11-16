import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { provideAfiUiCopy } from '@coherence/ui';

import { HyperTextDirective } from '../../../directives/hyper-text.directive';
import { LanguageService } from '../../../services/language.service';
import { WORKBENCH_SHELL_COPY, WORKBENCH_UI_CHROME } from './foundations-modern-workbench.copy';
import type { WorkbenchShellCopy } from './foundations-modern-workbench.copy';
import { WorkbenchIndexService } from './workbench-index.service';

/** One entry of the side menu: the route segment and the copy key of its label. */
interface WorkbenchMenuGroup {
  path: string;
  label: keyof WorkbenchShellCopy;
}

/**
 * Identity v2 workbench — the foundations-modern proving ground.
 *
 * The shell of the workbench: page title, the side menu with one entry per
 * component group, and the `<router-outlet>` the group pages render into
 * (`/workbench/<group>`, each lazy-loaded). Under the group being shown the menu
 * lists that page's components, fed by `WorkbenchIndexService`.
 *
 * The `data-foundation="modern"` attribute on the root div activates the
 * scoped token mirror; the site chrome around it stays on the legacy foundation
 * on purpose.
 *
 * **Bilingual.** Strings come from `foundations-modern-workbench.copy.ts` (shell
 * and shared copy) and from each group's own copy file, so the page follows the
 * site language toggle. Component NAMES stay English in both languages.
 */
@Component({
  selector: 'site-foundations-modern-workbench-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HyperTextDirective, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './foundations-modern-workbench.page.html',
  styleUrls: ['./foundations-modern-workbench.page.scss'],
  providers: [
    WorkbenchIndexService,
    // The primitives' own chrome (× buttons, "Cargando…", select-all) follows the
    // page language through one provider instead of ~50 per-instance bindings.
    provideAfiUiCopy(() => {
      const language = inject(LanguageService);
      return computed(() => WORKBENCH_UI_CHROME[language.lang()]);
    }),
  ],
})
export class FoundationsModernWorkbenchPage {
  private readonly language = inject(LanguageService);
  protected readonly index = inject(WorkbenchIndexService);

  /** Every rendered string resolves through here. */
  readonly t = computed(() => WORKBENCH_SHELL_COPY[this.language.lang()]);

  /**
   * The active language, bound to `[siteHyperTextReplayOn]` on the page title so
   * it replays the decode when the user flips ES/EN.
   */
  readonly lang = this.language.lang;

  readonly menuGroups: WorkbenchMenuGroup[] = [
    { path: 'actions', label: 'groupActions' },
    { path: 'forms', label: 'groupForms' },
    { path: 'navigation', label: 'groupNavigation' },
    { path: 'feedback', label: 'groupFeedback' },
    { path: 'data-display', label: 'groupDataDisplay' },
    { path: 'patterns', label: 'groupPatterns' },
    { path: 'motion', label: 'groupMotion' },
  ];
}
