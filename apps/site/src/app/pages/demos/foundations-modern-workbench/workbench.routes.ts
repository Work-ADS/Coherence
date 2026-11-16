import type { Routes } from '@angular/router';

/**
 * Workbench routes — `/workbench` is a shell (menu + title) with one lazy page
 * per component group. The bare path lands on the first group.
 */
export const workbench_routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./foundations-modern-workbench.page').then((m) => m.FoundationsModernWorkbenchPage),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'actions' },
      {
        path: 'actions',
        loadComponent: () =>
          import('./groups/actions/workbench-actions.page').then((m) => m.WorkbenchActionsPage),
      },
      {
        path: 'forms',
        loadComponent: () =>
          import('./groups/forms/workbench-forms.page').then((m) => m.WorkbenchFormsPage),
      },
      {
        path: 'navigation',
        loadComponent: () =>
          import('./groups/navigation/workbench-navigation.page').then(
            (m) => m.WorkbenchNavigationPage,
          ),
      },
      {
        path: 'feedback',
        loadComponent: () =>
          import('./groups/feedback/workbench-feedback.page').then((m) => m.WorkbenchFeedbackPage),
      },
      {
        path: 'data-display',
        loadComponent: () =>
          import('./groups/data-display/workbench-data-display.page').then(
            (m) => m.WorkbenchDataDisplayPage,
          ),
      },
      {
        path: 'patterns',
        loadComponent: () =>
          import('./groups/patterns/workbench-patterns.page').then((m) => m.WorkbenchPatternsPage),
      },
      {
        path: 'motion',
        loadComponent: () =>
          import('./groups/motion/workbench-motion.page').then((m) => m.WorkbenchMotionPage),
      },
    ],
  },
];
