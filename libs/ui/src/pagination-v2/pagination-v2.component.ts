import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

import { ButtonV2Component } from '../button-v2/button-v2.component';

export interface PaginationV2Labels {
  nav: string;
  /** Shown instead of the bar when `total` is 0. */
  empty: string;
  range: (from: number, to: number, total: number) => string;
  page: (page: number, pages: number) => string;
  prev: string;
  next: string;
}

const DEFAULT_LABELS: PaginationV2Labels = {
  nav: 'Paginación',
  empty: 'Sin resultados',
  range: (a, b, n) => `Mostrando ${a}–${b} de ${n}`,
  page: (x, n) => `Página ${x} de ${n}`,
  prev: 'Anterior',
  next: 'Siguiente',
};

/**
 * Pagination — identity v2 (Afi Apps Design System → Pagination).
 *
 * Page controls for a long list: "Mostrando 1–10 de 43" on the left, "Anterior",
 * "Página 2 de 5" and "Siguiente" on the right. Ghost buttons, so it never
 * competes with the page's primary action. `total` + `page` + `pageSize` in,
 * `pageChange` out (`[(page)]` works). The buttons disable at the first and last
 * page; the current-page text has `aria-current="page"` and the bar is a `nav`.
 * Show it only when the list has more than one page, and reset to page 1 when a
 * search or filter changes. With `total` 0 it renders one quiet line (`labels.empty`,
 * "Sin resultados") with no buttons, page indicator or `nav` landmark: there is
 * nothing to navigate, so an empty landmark would only add noise for screen readers.
 * A single page (total <= pageSize) keeps the full bar with both buttons disabled. `labels` translates the texts (partial).
 */
@Component({
  selector: 'afi-pagination-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonV2Component],
  templateUrl: './pagination-v2.component.html',
  styleUrls: ['./pagination-v2.component.scss'],
})
export class PaginationV2Component {
  readonly total = input<number>(0);
  readonly page = model<number>(1);
  readonly pageSize = input<number>(10);
  readonly labels = input<Partial<PaginationV2Labels> | null>(null);

  protected readonly L = computed<PaginationV2Labels>(() => ({ ...DEFAULT_LABELS, ...(this.labels() ?? {}) }));
  protected readonly pages = computed(() => Math.max(1, Math.ceil((this.total() || 0) / (this.pageSize() || 10))));
  protected readonly current = computed(() => Math.min(Math.max(1, Math.trunc(this.page())), this.pages()));
  protected readonly rangeText = computed(() => {
    const total = this.total();
    const size = this.pageSize() || 10;
    const from = total ? (this.current() - 1) * size + 1 : 0;
    const to = Math.min(this.current() * size, total);
    return this.L().range(from, to, total);
  });
  protected readonly pageText = computed(() => this.L().page(this.current(), this.pages()));

  protected go(n: number): void {
    this.page.set(n);
  }
}
