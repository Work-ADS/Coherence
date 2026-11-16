import type { AfiUiCopy } from '@coherence/ui';

import type { Lang } from '../../../services/language.service';

/**
 * Bilingual copy for the identity v2 workbench.
 *
 * **This file translates the workbench; it does not edit it.** The Spanish
 * values are the page's original wording, verbatim — same length, same detail,
 * same token names and Figma vocabulary. The English is a faithful full-length
 * translation of each one, not a summary. If a note should be shorter or say
 * something different, that is a copy decision to take deliberately, in both
 * languages at once — not a side effect of making the page bilingual.
 *
 * Two things are deliberately NOT translated:
 *
 * 1. **Component names.** "Button", "Select", "Table apron" are the names of the
 *    things themselves — the same word a developer types and a designer reads in
 *    Figma — so they stay English in both languages and live as literal text in
 *    the template, not as keys here. (The side index is built from the rendered
 *    group titles, so this also keeps it stable across a language switch.)
 *
 * 2. **Realistic data fixtures** — client names, Spanish provinces, amounts,
 *    order rows. A province select genuinely listing Álava and Barcelona is the
 *    point of the specimen; an "English" version would just be fake data.
 */
export interface WorkbenchShellCopy {
  navLabel: string;
  title: string;
  subtitle: string;
  groupActions: string;
  groupForms: string;
  groupNavigation: string;
  groupFeedback: string;
  groupDataDisplay: string;
  groupPatterns: string;
  groupMotion: string;
  motionPlaceholder: string;
  groupSectionsLabel: string;
  frameWorkbench: string;
  frameBreadcrumb: string;
  framePrevious: string;
  frameNext: string;
  framePager: string;
  frameDocsLabel: string;
  overviewComponentsLabel: string;
}

export interface WorkbenchCommonCopy {
  save: string;
  cancel: string;
  confirm: string;
  edit: string;
  duplicate: string;
  remove: string;
  statusLabel: string;
  none: string;
  btnPrimary: string;
  btnSecondary: string;
  btnGhost: string;
  btnDestructive: string;
  notifications: string;
  summary: string;
  all: string;
  active: string;
  pending: string;
  archived: string;
  radiiHint: string;
  hintContent: string;
  demoReplay: string;
  demoToggle: string;
  demoAdvance: string;
  demoReset: string;
  demoLeave: string;
}

const SHELL_ES: WorkbenchShellCopy = {
  navLabel: 'Índice de componentes',
  title: 'Identidad v2 — workbench',
  subtitle: 'Los componentes de la identidad v2, con todos sus estados.',
  groupActions: 'Acciones',
  groupForms: 'Formularios',
  groupNavigation: 'Navegación',
  groupFeedback: 'Feedback y overlays',
  groupDataDisplay: 'Visualización de datos',
  groupPatterns: 'Patrones',
  groupMotion: 'Movimiento',
  motionPlaceholder: 'Movimiento al pasar, pulsar y al abrir o cerrar. Próximamente.',
  groupSectionsLabel: 'Componentes de la página',
  frameWorkbench: 'Workbench',
  frameBreadcrumb: 'Ruta de navegación',
  framePrevious: 'Anterior',
  frameNext: 'Siguiente',
  framePager: 'Componentes vecinos',
  frameDocsLabel: 'Documentación',
  overviewComponentsLabel: 'Componentes del grupo',
};

const SHELL_EN: WorkbenchShellCopy = {
  navLabel: 'Component index',
  title: 'Identity v2 — workbench',
  subtitle: 'The identity v2 components, with all their states.',
  groupActions: 'Actions',
  groupForms: 'Forms',
  groupNavigation: 'Navigation',
  groupFeedback: 'Feedback and overlays',
  groupDataDisplay: 'Data display',
  groupPatterns: 'Patterns',
  groupMotion: 'Motion',
  motionPlaceholder: 'Hover, press and open/close motion. Coming next.',
  groupSectionsLabel: 'Components on this page',
  frameWorkbench: 'Workbench',
  frameBreadcrumb: 'Breadcrumb',
  framePrevious: 'Previous',
  frameNext: 'Next',
  framePager: 'Neighbouring components',
  frameDocsLabel: 'Documentation',
  overviewComponentsLabel: 'Components in this group',
};

const COMMON_ES: WorkbenchCommonCopy = {
  save: 'Guardar',
  cancel: 'Cancelar',
  confirm: 'Confirmar',
  edit: 'Editar',
  duplicate: 'Duplicar',
  remove: 'Eliminar',
  statusLabel: 'Estado',
  none: '—',
  btnPrimary: 'Guardar',
  btnSecondary: 'Cancelar',
  btnGhost: 'Ver detalle',
  btnDestructive: 'Eliminar',
  notifications: 'Notificaciones',
  summary: 'Resumen',
  all: 'Todos',
  active: 'Activo',
  pending: 'Pendiente',
  archived: 'Archivado',
  radiiHint: 'Radio según la altura: xs 8, sm 10, md y lg 12 (tokens de radio del control). Mismo criterio en Button, Input y Select.',
  hintContent: 'Contenido de apoyo de las simulaciones: avisos, desplegables, enlaces y listas de resumen.',
  demoReplay: 'Repetir',
  demoToggle: 'Mostrar u ocultar',
  demoAdvance: 'Avanzar un paso',
  demoReset: 'Reiniciar',
  demoLeave: 'Salir',
};

const COMMON_EN: WorkbenchCommonCopy = {
  save: 'Save',
  cancel: 'Cancel',
  confirm: 'Confirm',
  edit: 'Edit',
  duplicate: 'Duplicate',
  remove: 'Delete',
  statusLabel: 'Status',
  none: '—',
  btnPrimary: 'Save',
  btnSecondary: 'Cancel',
  btnGhost: 'View detail',
  btnDestructive: 'Delete',
  notifications: 'Notifications',
  summary: 'Summary',
  all: 'All',
  active: 'Active',
  pending: 'Pending',
  archived: 'Archived',
  radiiHint: 'Radius follows height: xs 8, sm 10, md and lg 12 (control radius tokens). Same rule across Button, Input and Select.',
  hintContent: 'Supporting content for the simulations: callouts, accordions, links and summary lists.',
  demoReplay: 'Replay',
  demoToggle: 'Show or hide',
  demoAdvance: 'Advance a step',
  demoReset: 'Reset',
  demoLeave: 'Leave',
};

export const WORKBENCH_SHELL_COPY: Record<Lang, WorkbenchShellCopy> = { es: SHELL_ES, en: SHELL_EN };
export const WORKBENCH_COMMON_COPY: Record<Lang, WorkbenchCommonCopy> = { es: COMMON_ES, en: COMMON_EN };


/**
 * The chrome strings `libs/ui` primitives render themselves — the × on a chip,
 * "Cargando…", a table's select-all. Provided once through AFI_UI_COPY rather
 * than bound per instance: the workbench has 32 primitive instances that would
 * otherwise need ~50 attributes, and every missed one ships a Spanish
 * aria-label into the English page.
 */
export const WORKBENCH_UI_CHROME: Record<Lang, Partial<AfiUiCopy>> = {
  es: {
    loading: 'Cargando\u2026',
    close: 'Cerrar',
    remove: 'Quitar',
    clear: 'Borrar',
    clearSearch: 'Borrar búsqueda',
    clearSelection: 'Quitar selección',
    selectAllRows: 'Seleccionar todas las filas',
    selectRow: 'Seleccionar fila',
    moreActions: 'Más acciones',
    rowActions: 'Acciones de fila',
    search: 'Buscar',
    help: 'Ayuda',
    notifications: 'Notificaciones',
    openNav: 'Abrir menú de navegación',
    expandSidebar: 'Expandir barra lateral',
    topNav: 'Navegación superior',
    mainNav: 'Navegación principal',
  },
  en: {
    loading: 'Loading\u2026',
    close: 'Close',
    remove: 'Remove',
    clear: 'Clear',
    clearSearch: 'Clear search',
    clearSelection: 'Clear selection',
    selectAllRows: 'Select all rows',
    selectRow: 'Select row',
    moreActions: 'More actions',
    rowActions: 'Row actions',
    search: 'Search',
    help: 'Help',
    notifications: 'Notifications',
    openNav: 'Open navigation menu',
    expandSidebar: 'Expand sidebar',
    topNav: 'Top navigation',
    mainNav: 'Main navigation',
  },
};

