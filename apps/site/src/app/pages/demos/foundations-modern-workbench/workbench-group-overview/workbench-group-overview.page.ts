import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { CardV2Component } from '@coherence/ui';

import { LanguageService } from '../../../../services/language.service';
import { WORKBENCH_SHELL_COPY } from '../foundations-modern-workbench.copy';
import { WORKBENCH_GROUPS } from '../workbench.catalog';
import { WORKBENCH_OVERVIEW_COPY } from './workbench-group-overview.copy';

interface OverviewCard {
  slug: string;
  name: string;
  summary: string;
}

/**
 * Overview of one workbench group (`/workbench/<group>`): the group title and a
 * grid of cards, one per component, each linking to the component's page.
 */
@Component({
  selector: 'site-workbench-group-overview-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardV2Component, RouterLink],
  templateUrl: './workbench-group-overview.page.html',
  styleUrls: ['./workbench-group-overview.page.scss'],
})
export class WorkbenchGroupOverviewPage {
  private readonly language = inject(LanguageService);
  private readonly route = inject(ActivatedRoute);

  readonly t = computed(() => WORKBENCH_SHELL_COPY[this.language.lang()]);

  private readonly groupPath = toSignal(
    this.route.data.pipe(map((data) => String(data['group'] ?? ''))),
    { initialValue: '' },
  );

  readonly group = computed(() => WORKBENCH_GROUPS.find((entry) => entry.path === this.groupPath()));

  readonly title = computed(() => {
    const entry = this.group();
    return entry ? this.t()[entry.label] : '';
  });

  readonly path = computed(() => this.group()?.path ?? '');

  readonly cards = computed<OverviewCard[]>(() => {
    const entry = this.group();
    if (!entry) return [];
    const summaries = WORKBENCH_OVERVIEW_COPY[this.language.lang()];
    return entry.components.map((component) => ({
      slug: component.slug,
      name: component.name,
      summary: summaries[component.slug] ?? '',
    }));
  });
}
