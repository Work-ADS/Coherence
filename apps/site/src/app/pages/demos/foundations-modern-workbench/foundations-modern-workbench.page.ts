import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { provideAfiUiCopy } from '@coherence/ui';

import { LanguageService } from '../../../services/language.service';
import { WORKBENCH_SHELL_COPY, WORKBENCH_UI_CHROME } from './foundations-modern-workbench.copy';
import { WORKBENCH_GROUPS } from './workbench.catalog';

/**
 * Identity v2 workbench — the foundations-modern proving ground.
 *
 * The shell of the workbench: the side menu (a Workbench home entry, then one entry per
 * component group) and the `<router-outlet>` the pages render into
 * (`/workbench/<group>` overview, `/workbench/<group>/<component>` page, each
 * lazy-loaded). Under the group being shown the menu lists its components as
 * links; the map of groups and components is `workbench.catalog.ts`.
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
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './foundations-modern-workbench.page.html',
  styleUrls: ['./foundations-modern-workbench.page.scss'],
  providers: [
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

  /** Every rendered string resolves through here. */
  readonly t = computed(() => WORKBENCH_SHELL_COPY[this.language.lang()]);

  /** The side menu: every group, and under the current one its components. */
  readonly menuGroups = WORKBENCH_GROUPS;
}
