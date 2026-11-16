import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { SummaryListV2Row } from './summary-list-v2.variants';

/**
 * SummaryList — identity v2 (foundations-modern).
 *
 * A boxed list of label / amount rows ending in a total (the "Resumen" in a
 * drawer). `rows: [{ label, value, total? }]`. More than two columns: use
 * `afi-table-v2`. Semantic `<dl>`; figures are tabular.
 */
@Component({
  selector: 'afi-summary-list-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './summary-list-v2.component.html',
  styleUrls: ['./summary-list-v2.component.scss'],
})
export class SummaryListV2Component {
  readonly rows = input<SummaryListV2Row[]>([]);
}
