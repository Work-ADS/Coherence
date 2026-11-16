import type { Type } from '@angular/core';
import type { Routes } from '@angular/router';

import { WORKBENCH_GROUPS } from './workbench.catalog';

/** Lazy loaders of the group pages; each renders the component its route names. */
const GROUP_PAGES: Record<string, () => Promise<Type<unknown>>> = {
  actions: () =>
    import('./groups/actions/workbench-actions.page').then((m) => m.WorkbenchActionsPage),
  forms: () => import('./groups/forms/workbench-forms.page').then((m) => m.WorkbenchFormsPage),
  navigation: () =>
    import('./groups/navigation/workbench-navigation.page').then((m) => m.WorkbenchNavigationPage),
  feedback: () =>
    import('./groups/feedback/workbench-feedback.page').then((m) => m.WorkbenchFeedbackPage),
  'data-display': () =>
    import('./groups/data-display/workbench-data-display.page').then(
      (m) => m.WorkbenchDataDisplayPage,
    ),
  motion: () => import('./groups/motion/workbench-motion.page').then((m) => m.WorkbenchMotionPage),
  patterns: () =>
    import('./groups/patterns/workbench-patterns.page').then((m) => m.WorkbenchPatternsPage),
};

const titleCase = (path: string): string =>
  path.replace(/-/g, ' ').replace(/^./, (first) => first.toUpperCase());

const loadOverview = () =>
  import('./workbench-group-overview/workbench-group-overview.page').then(
    (m) => m.WorkbenchGroupOverviewPage,
  );

/**
 * Workbench routes, all built from the catalog: `/workbench` is a shell (the menu)
 * around the landing page; `/workbench/<group>` is the group overview and
 * `/workbench/<group>/<component>` one component's page. The bare path lands on
 * the landing page.
 */
export const workbench_routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./foundations-modern-workbench.page').then((m) => m.FoundationsModernWorkbenchPage),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./workbench-landing/workbench-landing.page').then((m) => m.WorkbenchLandingPage),
        title: 'Workbench',
      },
      ...WORKBENCH_GROUPS.map((group) => ({
        path: group.path,
        children: [
          {
            path: '',
            pathMatch: 'full' as const,
            loadComponent: loadOverview,
            data: { group: group.path },
            title: `${titleCase(group.path)} · Workbench`,
          },
          ...group.components.map((component) => ({
            path: component.slug,
            loadComponent: GROUP_PAGES[group.path] as () => Promise<Type<unknown>>,
            data: { component: component.slug },
            title: `${component.name} · Workbench`,
          })),
        ],
      })),
    ],
  },
];
