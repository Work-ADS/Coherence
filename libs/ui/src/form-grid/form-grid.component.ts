import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';

import { attachFormGridLayout } from './form-grid.layout';

export type FormGridColumns = 2 | 3;
export type FormGridAs = 'grid' | 'section';

/**
 * The one responsive form layout: consumers never write form breakpoints. One
 * grid per surface (a form drawer: `columns` 2; a page form or a form in a
 * card: 3); fields span by content, never by the space left in the row. No
 * fixed widths on fields and no field outside a grid.
 *
 * It measures its own container: three across while each field still gets 180
 * px, two below that, one under 400. Inside a reveal (Switch `#reveal` or
 * `afi-field-reveal`) a grid takes the column lines of the outer grid. When one
 * label in a row wraps, the others are padded so every control shares one top
 * edge; a Switch or a Button in a row of labelled fields is centred on the
 * control row. Wrap a field that spans two tracks, spans the row or starts a new
 * row in `afi-form-grid-item`.
 *
 * `trailing` reserves one more column after the tracks for a repeater row's
 * IconButton. `[slot=footer]` is a hairline row under the grid for figures.
 * `as="section"` is a stack, not a grid: its children (a grid, a list, a
 * notice) are spaced by `--space-lg`.
 *
 * Layout only: tracks and gaps, never field styling, headings or the action row.
 * The sheet is not encapsulated (see the SCSS) so it can place projected fields.
 */
@Component({
  selector: 'afi-form-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './form-grid.component.html',
  styleUrls: ['./form-grid.component.scss'],
})
export class FormGridComponent {
  readonly columns = input<FormGridColumns>(3);
  readonly trailing = input(false);
  /** `section` is a stack, not a grid. Bound as `as`; `@if` reserves that word in templates. */
  readonly layout = input<FormGridAs>('grid', { alias: 'as' });
  /** Accessible name of the section stack (`as="section"`). */
  readonly label = input<string | null>(null);

  private readonly gridEl = viewChild<ElementRef<HTMLElement>>('grid');
  private cleanup: (() => void) | null = null;

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => this.cleanup?.());
    effect(() => {
      const grid = this.gridEl()?.nativeElement;
      this.cleanup?.();
      this.cleanup = grid && this.layout() === 'grid' ? attachFormGridLayout(grid) : null;
    });
  }
}
