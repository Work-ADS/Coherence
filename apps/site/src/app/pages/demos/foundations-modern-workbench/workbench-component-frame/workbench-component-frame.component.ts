import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LanguageService } from '../../../../services/language.service';
import { WORKBENCH_SHELL_COPY } from '../foundations-modern-workbench.copy';
import { WORKBENCH_GROUPS } from '../workbench.catalog';

/**
 * The frame of one workbench component page: breadcrumb back to the group, the
 * component name as the page's H1, the projected states, an empty `docs` region
 * for the documentation that will be written later, and previous / next links
 * within the group.
 *
 * Group pages project the sections of the selected component as default content.
 * Documentation goes in through the named slot `[slot=docs]`, so it can be added
 * without restructuring a page.
 */
@Component({
  selector: 'site-workbench-component-frame',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './workbench-component-frame.component.html',
  styleUrls: ['./workbench-component-frame.component.scss'],
})
export class WorkbenchComponentFrameComponent {
  private readonly language = inject(LanguageService);

  /** Route segment of the group, e.g. `actions`. */
  readonly group = input.required<string>();

  /** Route segment of the component, e.g. `icon-button`. */
  readonly slug = input.required<string>();

  readonly t = computed(() => WORKBENCH_SHELL_COPY[this.language.lang()]);

  private readonly groupEntry = computed(() =>
    WORKBENCH_GROUPS.find((entry) => entry.path === this.group()),
  );

  readonly groupLabel = computed(() => {
    const entry = this.groupEntry();
    return entry ? this.t()[entry.label] : '';
  });

  private readonly position = computed(
    () => this.groupEntry()?.components.findIndex((c) => c.slug === this.slug()) ?? -1,
  );

  readonly current = computed(() => this.groupEntry()?.components[this.position()]);

  readonly previous = computed(() => {
    const index = this.position();
    return index > 0 ? this.groupEntry()?.components[index - 1] : undefined;
  });

  readonly next = computed(() => {
    const index = this.position();
    return index >= 0 ? this.groupEntry()?.components[index + 1] : undefined;
  });
}
