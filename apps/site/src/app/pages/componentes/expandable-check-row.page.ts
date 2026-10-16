import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BadgeComponent, ExpandableCheckRowComponent, InputComponent } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Row divider', token: '--border-subtle', semantic: '--border-subtle', primitive: '--color-afi-control-200 (light) · --color-afi-control-800 (dark)' },
      { property: 'Title, value, summary extra', token: '--foreground-primary-default', semantic: '--foreground-primary-default', primitive: '--color-base-black (light) · --color-afi-control-50 (dark)' },
      { property: 'Subtitle, summary, off note', token: '--foreground-secondary-default', semantic: '--foreground-secondary-default', primitive: '--color-afi-white-900 (light) · --color-afi-control-50 (dark)' },
      { property: 'Summary focus ring', token: '--border-focus', semantic: '--border-focus', primitive: '--color-afi-control-500 (light) · --color-afi-azul-400 (dark)' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Focus ring width', token: '--border-width-thick', semantic: '--border-width-thick', primitive: '--dimension-0-5 (2px)' },
      { property: 'Summary corner', token: '--radius-sm', semantic: '--radius-sm', primitive: '4px' },
      { property: 'Grid row gap', token: '--dimension-0-5', semantic: '--dimension-0-5', primitive: '2px' },
      { property: 'Actions gap, summary to extra', token: '--space-xs', semantic: '--space-xs', primitive: '--dimension-2 (8px)' },
      { property: 'Font family', token: '--font-family-sans', semantic: '--font-family-sans', primitive: 'Roboto' },
      { property: 'Divider', token: '--border-width-hairline', semantic: '--border-width-hairline', primitive: '--dimension-0-25 (1px)' },
      { property: 'Row padding, column gap', token: '--space-md', semantic: '--space-md · --space-sm', primitive: '16px · 12px' },
      { property: 'Checkbox column', token: '--dimension-4-5', semantic: '--dimension-4-5', primitive: '18px' },
      { property: 'Settings offset', token: '--space-lg', semantic: '--space-lg', primitive: '--dimension-6 (24px)' },
      { property: 'Title and value', token: '--type-body-md-500', semantic: '--type-body-md-500', primitive: '14px / 20px / 500' },
      { property: 'Subtitle and summary', token: '--type-body-sm-400', semantic: '--type-body-sm-400', primitive: '12px / 16px / 400' },
      { property: 'Summary extra', token: '--type-body-sm-500', semantic: '--type-body-sm-500', primitive: '12px / 16px / 500' },
    ],
  },
];

@Component({
  selector: 'site-expandable-check-row-page',
  standalone: true,
  imports: [RouterLink, ExpandableCheckRowComponent, BadgeComponent, InputComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './expandable-check-row.page.html',
  styleUrl: './expandable-check-row.page.scss',
})
export class ExpandableCheckRowPage {
  readonly tokenCategories = TOKEN_CATEGORIES;

  readonly venta = signal(true);
  readonly ventaOpen = signal(false);
  readonly alquiler = signal(false);
  readonly alquilerOpen = signal(false);
  readonly fija = signal(true);
}
