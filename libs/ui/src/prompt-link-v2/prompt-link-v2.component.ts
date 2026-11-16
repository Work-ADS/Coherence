import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * PromptLink — identity v2 (foundations-modern).
 *
 * A one-line question followed by a link that answers it ("¿Tienes una
 * simulación anterior? Recupérala aquí"). The link is Afi blue. Pass `href` for
 * an `<a>`; without it the link is a `<button>`. `linkClick` fires for both.
 */
@Component({
  selector: 'afi-prompt-link-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './prompt-link-v2.component.html',
  styleUrls: ['./prompt-link-v2.component.scss'],
})
export class PromptLinkV2Component {
  readonly text = input.required<string>();
  readonly linkLabel = input.required<string>();
  readonly href = input<string | null>(null);

  readonly linkClick = output<MouseEvent>();
}
