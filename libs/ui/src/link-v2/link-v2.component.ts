import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * Link — identity v2 (foundations-modern).
 *
 * A text action: underlined, medium weight. With `href` it renders an `<a>`,
 * otherwise a `<button type="button">`. `inline` drops the padding so it sits in
 * running text. For a call to action use `afi-button-v2`.
 *
 * Renders correctly only inside a `[data-foundation="modern"]` scope.
 */
@Component({
  selector: 'afi-link-v2',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './link-v2.component.html',
  styleUrls: ['./link-v2.component.scss'],
})
export class LinkV2Component {
  readonly href = input<string | null>(null);
  readonly inline = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly target = input<string | null>(null);
  readonly rel = input<string | null>(null);

  readonly clicked = output<MouseEvent>();
}
