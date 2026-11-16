import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CardV2Component } from '@coherence/ui';

import { HyperTextDirective } from '../../../../directives/hyper-text.directive';
import { LanguageService } from '../../../../services/language.service';
import { WORKBENCH_SHELL_COPY } from '../foundations-modern-workbench.copy';
import { WORKBENCH_GROUPS } from '../workbench.catalog';
import { WORKBENCH_LANDING_COPY } from './workbench-landing.copy';

interface LandingCard {
  path: string;
  name: string;
  summary: string;
  /** "7 componentes", or the "coming next" label while the group is empty. */
  meta: string;
}

/**
 * Landing page of the workbench (`/workbench`): the page title once, then one
 * card per group — name, a line about it and how many components it holds —
 * linking to the group's overview.
 */
@Component({
  selector: 'site-workbench-landing-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardV2Component, HyperTextDirective, RouterLink],
  templateUrl: './workbench-landing.page.html',
  styleUrls: ['./workbench-landing.page.scss'],
})
export class WorkbenchLandingPage {
  private readonly language = inject(LanguageService);

  readonly t = computed(() => WORKBENCH_SHELL_COPY[this.language.lang()]);

  /** The active language, so the title replays its decode when the language flips. */
  readonly lang = this.language.lang;

  readonly cards = computed<LandingCard[]>(() => {
    const shell = this.t();
    const landing = WORKBENCH_LANDING_COPY[this.language.lang()];
    return WORKBENCH_GROUPS.map((group) => ({
      path: group.path,
      name: shell[group.label],
      summary: landing.groups[group.path] ?? '',
      meta:
        group.components.length > 0
          ? `${group.components.length} ${landing.components}`
          : landing.soon,
    }));
  });
}
