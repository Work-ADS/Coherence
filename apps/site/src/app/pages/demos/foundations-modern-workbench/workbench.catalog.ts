import { inject } from '@angular/core';
import type { Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

import type { WorkbenchShellCopy } from './foundations-modern-workbench.copy';

/** One component page of the workbench: `/workbench/<group>/<slug>`. */
export interface WorkbenchComponentEntry {
  slug: string;
  /** Component names stay English in both languages. */
  name: string;
}

/** One group: its overview lives at `/workbench/<path>`. */
export interface WorkbenchGroupEntry {
  path: string;
  label: keyof WorkbenchShellCopy;
  components: readonly WorkbenchComponentEntry[];
}

/** The workbench map: the menu, the overview cards, the routes and prev/next all read it. */
export const WORKBENCH_GROUPS: readonly WorkbenchGroupEntry[] = [
  {
    path: 'actions',
    label: 'groupActions',
    components: [
      { slug: 'button', name: 'Button' },
      { slug: 'icon-button', name: 'Icon button' },
      { slug: 'link', name: 'Link' },
      { slug: 'prompt-link', name: 'Prompt link' },
      { slug: 'orb-button', name: 'Orb button' },
      { slug: 'slide-button', name: 'Slide button' },
      { slug: 'ripple-button', name: 'Ripple button' },
      { slug: 'copy-code', name: 'Copy code' },
    ],
  },
  {
    path: 'forms',
    label: 'groupForms',
    components: [
      { slug: 'input', name: 'Input' },
      { slug: 'select', name: 'Select' },
      { slug: 'toggle', name: 'Toggle' },
      { slug: 'segmented-control', name: 'Segmented control' },
      { slug: 'checkbox', name: 'Checkbox' },
      { slug: 'radio', name: 'Radio' },
      { slug: 'slider', name: 'Slider' },
      { slug: 'select-all-bar', name: 'Select all bar' },
      { slug: 'choice-card', name: 'Choice card' },
      { slug: 'custom-measure-form', name: 'Custom measure form' },
      { slug: 'number-stepper', name: 'Number stepper' },
      { slug: 'file-chip', name: 'File chip' },
      { slug: 'calendar', name: 'Calendar' },
      { slug: 'date-range', name: 'Date range' },
    ],
  },
  {
    path: 'navigation',
    label: 'groupNavigation',
    components: [
      { slug: 'menu-item', name: 'Menu item' },
      { slug: 'tabs', name: 'Tabs' },
      { slug: 'sidebar', name: 'Sidebar' },
      { slug: 'navbar', name: 'Navbar' },
      { slug: 'sticky-bar', name: 'Sticky bar' },
      { slug: 'sheet-bar', name: 'Sheet bar' },
      { slug: 'progress-segments', name: 'Progress segments' },
      { slug: 'stepper', name: 'Stepper' },
      { slug: 'step-progress', name: 'Step progress' },
      { slug: 'stepper-bar', name: 'Stepper bar' },
      { slug: 'action-bar', name: 'Action bar' },
      { slug: 'app-header', name: 'App header' },
      { slug: 'shell-bar', name: 'Shell bar' },
      { slug: 'pagination', name: 'Pagination' },
    ],
  },
  {
    path: 'feedback',
    label: 'groupFeedback',
    components: [
      { slug: 'dialog', name: 'Dialog' },
      { slug: 'drawer', name: 'Drawer' },
      { slug: 'toast', name: 'Toast' },
      { slug: 'tooltip', name: 'Tooltip' },
      { slug: 'popover', name: 'Popover' },
      { slug: 'callout', name: 'Callout' },
      { slug: 'accordion', name: 'Accordion' },
      { slug: 'recover-popover', name: 'Recover popover' },
      { slug: 'budget-menu', name: 'Budget menu' },
    ],
  },
  {
    path: 'data-display',
    label: 'groupDataDisplay',
    components: [
      { slug: 'tag', name: 'Tag' },
      { slug: 'chip', name: 'Chip' },
      { slug: 'badge', name: 'Badge' },
      { slug: 'card', name: 'Card' },
      { slug: 'table', name: 'Table' },
      { slug: 'table-apron', name: 'Table apron' },
      { slug: 'bar-chart', name: 'Bar chart' },
      { slug: 'animated-number', name: 'Animated number' },
      { slug: 'meter-pill', name: 'Meter pill' },
      { slug: 'comparison-meter', name: 'Comparison meter' },
      { slug: 'summary-list', name: 'Summary list' },
      { slug: 'offer-card', name: 'Offer card' },
      { slug: 'energy-scale', name: 'Energy scale' },
      { slug: 'energy-label', name: 'Energy label' },
      { slug: 'media-card', name: 'Media card' },
      { slug: 'meter-card', name: 'Meter card' },
      { slug: 'trend-card', name: 'Trend card' },
      { slug: 'kpi-trend-card', name: 'KPI trend card' },
      { slug: 'avatar', name: 'Avatar' },
    ],
  },
  {
    path: 'patterns',
    label: 'groupPatterns',
    components: [
      { slug: 'property-model', name: 'Property model' },
      { slug: 'measure-row', name: 'Measure row' },
      { slug: 'results-row', name: 'Results row' },
      { slug: 'financing-bento', name: 'Financing bento' },
      { slug: 'provider-card', name: 'Provider card' },
      { slug: 'landing-hero', name: 'Landing hero' },
      { slug: 'preview-layout', name: 'Preview layout' },
    ],
  },
  {
    path: 'motion',
    label: 'groupMotion',
    components: [
      { slug: 'tokens', name: 'Tokens' },
      { slug: 'controls', name: 'Controls' },
      { slug: 'overlays', name: 'Overlays' },
      { slug: 'content', name: 'Content' },
      { slug: 'reduced-motion', name: 'Reduced motion' },
    ],
  },
];

/** The component slug of the route a group page was opened for. Call in an injection context. */
export function injectWorkbenchSlug(): Signal<string> {
  const route = inject(ActivatedRoute);
  return toSignal(route.data.pipe(map((data) => String(data['component'] ?? ''))), {
    initialValue: '',
  });
}
