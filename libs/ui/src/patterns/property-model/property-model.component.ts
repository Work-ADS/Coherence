import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';

import { PROPERTY_MODEL_IMAGES } from './property-model.images';

export type PropertyModelType = 'edificio' | 'vivienda';

interface PropertyModelShape {
  ratio: string;
  trees: readonly { key: 'tl' | 'tr' | 'tv'; cls: string }[];
}

const SHAPES: Record<PropertyModelType, PropertyModelShape> = {
  edificio: {
    ratio: '346 / 309',
    trees: [
      { key: 'tl', cls: 'afi-property-model__tree--l' },
      { key: 'tr', cls: 'afi-property-model__tree--r' },
    ],
  },
  vivienda: { ratio: '348 / 292', trees: [{ key: 'tv', cls: 'afi-property-model__tree--v' }] },
};

/**
 * PropertyModel — pattern (Afi Apps Design System → display/PropertyModel).
 *
 * The minimal 3D model of a building (`type="edificio"`) or a home
 * (`type="vivienda"`), as on the Sarevi landing. At rest it is a white maquette
 * (greyscale, no trees). When it becomes active the trees grow one after another
 * with a bounce (`--mo-dur-grow` on `--mo-ease-grow`) and the colour fades in
 * (`--mo-dur-in-out` on `--mo-ease-out`); leaving, the trees drop back quickly
 * (`--mo-dur-shrink` on `--mo-ease-shrink`). Reduced motion: no transitions.
 *
 * It becomes active on hover or keyboard focus of the card, link, button or label
 * that holds it, on its own hover, or with `[active]="true"`. Add
 * `data-property-model-trigger` to any other container that should trigger it.
 *
 * Decorative by default (the card already names the choice); pass `label` when
 * it stands alone, so it is announced as an image. The images are inline WebP.
 */
@Component({
  selector: 'afi-property-model',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './property-model.component.html',
  styleUrls: ['./property-model.component.scss'],
  host: {
    '[class]': 'hostClass()',
    '[class.is-active]': 'active()',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label()',
    '[attr.aria-hidden]': 'label() ? null : "true"',
    '[style.aspect-ratio]': 'shape().ratio',
  },
})
export class PropertyModelComponent {
  readonly type = input<PropertyModelType>('edificio');
  readonly active = input<boolean>(false);
  readonly label = input<string | null>(null);

  protected readonly shape = computed(() => SHAPES[this.type()] ?? SHAPES.edificio);
  protected readonly hostClass = computed(() => `afi-property-model afi-property-model--${this.type()}`);
  protected readonly base = computed(() => PROPERTY_MODEL_IMAGES[this.type()] ?? PROPERTY_MODEL_IMAGES.edificio);
  protected readonly images = PROPERTY_MODEL_IMAGES;
}
