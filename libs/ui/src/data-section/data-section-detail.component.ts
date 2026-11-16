import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { DataSectionContext } from './data-section.context';

/**
 * One column of a data section's detail row. The title is a heading one level
 * below the section title; the content is projected. Never framed.
 */
@Component({
  selector: 'afi-data-section-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './data-section-detail.component.html',
  styleUrls: ['./data-section-detail.component.scss'],
})
export class DataSectionDetailComponent {
  private readonly section = inject(DataSectionContext);

  /** Column heading. Names the selected point, e.g. «A los 67 años · 2045». */
  readonly title = input<string | null>(null);

  protected readonly level = computed(() => this.section.detailHeadingLevel());
}
