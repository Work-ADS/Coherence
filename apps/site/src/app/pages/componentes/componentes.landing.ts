import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TeaserTileComponent } from '../../components/teaser-tile/teaser-tile.component';

@Component({
  selector: 'site-componentes-landing',
  standalone: true,
  imports: [TeaserTileComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-[920px] mx-auto px-space-10 py-space-10">
      <p class="text-body-sm uppercase tracking-wider text-action-700 mb-space-2">
        Components
      </p>
      <h1 class="text-subtitle text-canvas-fg mb-space-3">
        Primitivos del sistema
      </h1>
      <p class="max-w-[640px] text-body-md text-neutral-600 mb-space-8">
        Cada primitivo se construye en aislamiento, con accesibilidad completa,
        tokens como única fuente de estilo y documentación honesta.
      </p>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-space-4">
        @for (p of primitives; track p.slug) {
          <site-teaser-tile
            [title]="p.name"
            [href]="'/componentes/' + p.slug"
            [description]="p.description" />
        }
      </div>
    </div>
  `,
})
export class ComponentesLandingPage {
  readonly primitives = [
    { slug: 'button', name: 'Button', description: '4 variantes, 3 tamaños, estado de carga' },
    { slug: 'input', name: 'Input', description: 'Texto, textarea, número, email, contraseña' },
    { slug: 'select', name: 'Select', description: 'Select nativo con optgroup' },
    { slug: 'checkbox', name: 'Checkbox', description: 'Nativo, indeterminado, 44px hit area' },
    { slug: 'switch', name: 'Switch', description: 'Botón role=switch con animación' },
    { slug: 'card', name: 'Card', description: '3 variantes: default, elevated, quiet' },
    { slug: 'modal', name: 'Modal', description: 'Dialog nativo, focus trap, backdrop' },
    { slug: 'tabs', name: 'Tabs', description: 'ARIA tablist, nav por teclado, badge' },
    { slug: 'table', name: 'Table', description: 'Sort, selección, estados vacío/carga' },
    { slug: 'drawer', name: 'Drawer', description: 'Panel lateral no bloqueante' },
    { slug: 'sidebar', name: 'Sidebar', description: '4 acabados, 3 modos, raíl de 72 px' },
    { slug: 'stepper', name: 'Stepper', description: 'Cabecera de asistente, lista con nombre' },
    { slug: 'top-bar', name: 'TopBar', description: 'Tres zonas, cristal, on-brand y salida' },
    { slug: 'nav-item', name: 'NavItem', description: 'Icono + label + badge + tooltip' },
    { slug: 'status-chip', name: 'StatusChip', description: '8 estados, subtle/solid' },
    { slug: 'badge', name: 'Badge', description: '5 intents, modo dot, sm/md' },
    { slug: 'loading-overlay', name: 'LoadingOverlay', description: 'Spinner + line-reveal' },
    { slug: 'page-header', name: 'PageHeader', description: 'Chrome adaptativo con slots' },
    { slug: 'focus-field', name: 'FocusField', description: 'Salto a un campo con anillo visible' },
    { slug: 'meter', name: 'Meter', description: 'Cobertura o avance en una pista de 8 px' },
    { slug: 'ranked-bars', name: 'RankedBars', description: 'Desglose ordenado con barra por fila' },
    { slug: 'sparkline', name: 'Sparkline', description: 'Barras o línea del tamaño de una celda' },
    { slug: 'figure-strip', name: 'FigureStrip', description: '2–4 cifras unidas con veredicto y fijado' },
    { slug: 'summary-panel', name: 'SummaryPanel', description: 'Resumen de página con referencia y evidencia' },
    { slug: 'return-ruler', name: 'ReturnRuler', description: 'Rentabilidad necesaria en cuatro tramos' },
    { slug: 'data-section', name: 'DataSection', description: 'Caja de datos: cabecera, cifras, cuerpo, detalle' },
    { slug: 'value-field', name: 'ValueField', description: 'Cifra de solo lectura con anatomía de campo' },
    { slug: 'field-reveal', name: 'FieldReveal', description: 'Guía discontinua con los campos que abre una elección' },
    { slug: 'expandable-check-row', name: 'ExpandableCheckRow', description: 'Fila con casilla que se expande a sus ajustes' },
    { slug: 'form-grid', name: 'FormGrid', description: 'Rejilla de formulario que mide su contenedor' },
    { slug: 'shell', name: 'Shell', description: '5 tipos via @switch dispatcher' },
  ];
}
