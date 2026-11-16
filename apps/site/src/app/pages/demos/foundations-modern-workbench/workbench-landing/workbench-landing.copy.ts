import type { Lang } from '../../../../services/language.service';

/** Copy of the workbench landing page: one line per group, and the count labels. */
export interface WorkbenchLandingCopy {
  /** One-line description of each group, keyed by its route segment. */
  groups: Record<string, string>;
  /** Unit after the number of components in a group. */
  components: string;
  /** Shown instead of a count while a group has no components yet. */
  soon: string;
}

export const WORKBENCH_LANDING_COPY: Record<Lang, WorkbenchLandingCopy> = {
  es: {
    groups: {
      actions: 'Botones, enlaces y las acciones que lanza el usuario.',
      forms: 'Campos y controles para introducir y elegir datos.',
      navigation: 'Menús, pestañas y barras para moverse por el producto.',
      feedback: 'Diálogos, avisos y paneles que responden al usuario.',
      'data-display': 'Tablas, gráficos, etiquetas y tarjetas para mostrar datos.',
      patterns: 'Composiciones de los simuladores hechas con estos componentes.',
      motion: 'Duraciones, curvas y demostraciones en vivo del movimiento.',
    },
    components: 'componentes',
    soon: 'Próximamente',
  },
  en: {
    groups: {
      actions: 'Buttons, links and the actions people trigger.',
      forms: 'Fields and controls to enter and choose data.',
      navigation: 'Menus, tabs and bars to move around the product.',
      feedback: 'Dialogs, notices and panels that respond to the user.',
      'data-display': 'Tables, charts, tags and cards that show data.',
      patterns: 'Simulator compositions built from these components.',
      motion: 'Durations, curves and live demos of the motion system.',
    },
    components: 'components',
    soon: 'Coming next',
  },
};
