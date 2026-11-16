import type { Lang } from '../../../../../services/language.service';

import { WORKBENCH_COMMON_COPY } from '../../foundations-modern-workbench.copy';
import type { WorkbenchCommonCopy } from '../../foundations-modern-workbench.copy';

/** Copy for the Navigation workbench page. Shared strings live in the common copy. */
export interface NavigationCopy {
  menuItemTitle: string;
  menuItemHint: string;
  menuAriaLabel: string;
  menuPinTop: string;
  menuRename: string;
  menuTagDefault: string;
  tabsBarTitle: string;
  tabsIconTitle: string;
  tabsHint: string;
  clientViews: string;
  reportSections: string;
  portfolio: string;
  cashFlow: string;
  documents: string;
  general: string;
  performance: string;
  risk: string;
  tabPanelSummary: string;
  tabPanelPortfolio: string;
  tabPanelCashFlow: string;
  tabPanelDocuments: string;
  sidebarTitle: string;
  sidebarEmptyTitle: string;
  navPlanning: string;
  navRecents: string;
  navEmptyRecents: string;
  navQ3Strategy: string;
  navMarketingPlan: string;
  navbarProductTitle: string;
  navbarProductHint: string;
  navbarSiteTitle: string;
  navbarSiteHint: string;
  bpWide: string;
  bpMedium: string;
  bpNarrow: string;
  siteNavAria: string;
  languageLabel: string;
  navDesignAtAfi: string;
  navLab: string;
  navDemos: string;
  /** Asset classes the breakdown needs beyond the ones Tag and Chip already name. */
  stepperHint: string;
  stepProgressHint: string;
  stepperBarHint: string;
  actionBarHint: string;
  appHeaderHint: string;
  shellBarHint: string;
  paginationHint: string;
  tabsCountHint: string;
  tabsOverflowTitle: string;
  tabsOverflowHint: string;
  sidebarCountHint: string;
}

const ES: NavigationCopy = {
  menuItemTitle: '6 estados · en el panel afi-menu-v2 con separador',
  menuItemHint:
    'Interactúe para ver hover y foco: pase el cursor y navegue con Tab. La fila destructiva tiñe con la superficie de peligro; la seleccionada muestra la marca de verificación.',
  menuAriaLabel: 'Acciones del documento',
  menuPinTop: 'Fijar arriba',
  menuRename: 'Renombrar',
  menuTagDefault: 'por defecto · icono',
  tabsBarTitle: 'Barra interactiva · seleccionada / no seleccionada / contador / deshabilitada',
  tabsIconTitle: 'Icono inicial · contador suplementario',
  tabsHint:
    'Navegación entre vistas hermanas del mismo contexto: cada pestaña revela un panel distinto; no cambia un ajuste ni filtra (para eso, Segmented control). Siempre hay exactamente una seleccionada —la primera activa por defecto—. La etiqueta seleccionada sube a content/primary, el subrayado se desliza bajo ella con un pequeño rebote al llegar y el panel entra con un desplazamiento lateral y un desenfoque leve, en el sentido del movimiento (200 ms); hover y foco son estados en vivo (pase el ratón o use Tab). Las flechas ←/→ y Inicio/Fin mueven foco y selección a la vez, saltando las deshabilitadas. El contador es cantidad, no estado; el icono de encabezado es decorativo y nunca sustituye a la etiqueta.',
  clientViews: 'Vistas del cliente',
  reportSections: 'Secciones del informe',
  portfolio: 'Cartera',
  cashFlow: 'Flujo de caja',
  documents: 'Documentos',
  general: 'General',
  performance: 'Rendimiento',
  risk: 'Riesgo',
  tabPanelSummary: 'Patrimonio total, rentabilidad YTD y asignación por clase de activo.',
  tabPanelPortfolio: 'Detalle de posiciones: renta fija, renta variable y alternativos.',
  tabPanelCashFlow: 'Entradas y salidas previstas para los próximos doce meses.',
  tabPanelDocuments: 'Contratos, informes y documentación fiscal del cliente.',
  sidebarTitle: 'Expandido ↔ colapsado · grupo estático + dinámico · seleccione y contraiga',
  sidebarEmptyTitle: 'Grupo dinámico vacío · estado sin elementos',
  navPlanning: 'Planificación',
  navRecents: 'Recientes',
  navEmptyRecents: 'No hay elementos recientes',
  navQ3Strategy: 'Estrategia Q3',
  navMarketingPlan: 'Plan de marketing',
  navbarProductTitle: 'Navbar de producto · Wealth Planner',
  navbarProductHint:
    'Cada marco declara el contenedor `viewport`, así que la barra responde al ancho del marco y no al de la ventana: los tres puntos de ruptura se ven a la vez.',
  navbarSiteTitle: 'Navbar de sitio · design.afi.es',
  navbarSiteHint:
    'La barra del sitio tal y como se compone hoy en `app.component.html`: afi-top-bar en cristal, logo, destinos con navbar-item-v2 y el selector de idioma.',
  bpWide: 'ancho · > 64rem',
  bpMedium: 'intermedio · 48–64rem',
  bpNarrow: 'estrecho · < 48rem',
  siteNavAria: 'Destinos del sitio',
  languageLabel: 'Idioma',
  navDesignAtAfi: 'Diseño en Afi',
  navLab: 'Workbench',
  navDemos: 'Demos',
  stepperHint: 'Indicador de pasos: al avanzar, el conector se rellena y el número se transforma en check.',
  stepProgressHint: 'Barra de progreso compacta para móvil: aparece cuando el stepper completo sale de la pantalla.',
  stepperBarHint: 'Barra pegajosa que toma cristal translúcido al desplazar el contenido; desplace el marco para verla.',
  actionBarHint: 'Barra de acciones fijada abajo: resumen en móvil y píldora flotante en escritorio.',
  appHeaderHint: 'Cabecera de la aplicación con marca, zona central y código de referencia.',
  shellBarHint: 'Barra superior del contenedor del producto; toma cristal cuando la página se desplaza (en el marco se queda lisa).',
  paginationHint: 'Paginación con el rango mostrado, la página actual y los botones de anterior y siguiente; deshabilita los extremos. Sin resultados, muestra solo «Sin resultados».',
  tabsCountHint: 'El contador acompaña a cualquier pestaña; el nombre accesible pasa a ser «etiqueta, N».',
  tabsOverflowTitle: 'Desbordamiento · marco estrecho',
  tabsOverflowHint:
    'Si hay más pestañas de las que caben, la barra se desplaza en horizontal (nunca salta de línea). Un degradado marca el lado con más pestañas y la pestaña activa se desplaza hasta quedar a la vista.',
  sidebarCountHint: 'Un contador en un elemento se muestra como insignia; con la barra plegada pasa a la esquina del icono. «countLabel» da la forma hablada («3 avisos»).',
};

const EN: NavigationCopy = {
  menuItemTitle: '6 states · in the afi-menu-v2 panel with a divider',
  menuItemHint:
    'Interact to see hover and focus: move the cursor over it and navigate with Tab. The destructive row tints with the danger surface; the selected one shows the check mark.',
  menuAriaLabel: 'Document actions',
  menuPinTop: 'Pin to top',
  menuRename: 'Rename',
  menuTagDefault: 'default · icon',
  tabsBarTitle: 'Interactive bar · selected / unselected / count / disabled',
  tabsIconTitle: 'Leading icon · supplementary count',
  tabsHint:
    'Navigation between sibling views of the same context: each tab reveals a different panel; it does not change a setting or filter (that is what Segmented control is for). There is always exactly one selected — the first enabled one by default. The selected label lifts to content/primary, the underline slides beneath it with a small bounce as it arrives, and the panel enters with a lateral shift and a light blur, in the direction of travel (200 ms); hover and focus are live states (use the mouse or Tab). The ←/→ arrows and Home/End move focus and selection together, skipping the disabled ones. The count is a quantity, not a status; the leading icon is decorative and never replaces the label.',
  clientViews: 'Client views',
  reportSections: 'Report sections',
  portfolio: 'Portfolio',
  cashFlow: 'Cash flow',
  documents: 'Documents',
  general: 'General',
  performance: 'Performance',
  risk: 'Risk',
  tabPanelSummary: 'Total wealth, YTD return and allocation by asset class.',
  tabPanelPortfolio: 'Holdings in detail: fixed income, equities and alternatives.',
  tabPanelCashFlow: 'Money in and out expected over the next twelve months.',
  tabPanelDocuments: 'Contracts, reports and the client tax paperwork.',
  sidebarTitle: 'Expanded ↔ collapsed · static + dynamic group · select and collapse',
  sidebarEmptyTitle: 'Empty dynamic group · no-items state',
  navPlanning: 'Planning',
  navRecents: 'Recent',
  navEmptyRecents: 'Nothing recent yet',
  navQ3Strategy: 'Q3 strategy',
  navMarketingPlan: 'Marketing plan',
  navbarProductTitle: 'Product navbar · Wealth Planner',
  navbarProductHint:
    'Each frame declares the `viewport` container, so the bar responds to the width of the frame and not that of the window: all three breakpoints are visible at once.',
  navbarSiteTitle: 'Site navbar · design.afi.es',
  navbarSiteHint:
    'The site bar exactly as it is composed today in `app.component.html`: afi-top-bar in glass, the logo, destinations with navbar-item-v2 and the language picker.',
  bpWide: 'wide · > 64rem',
  bpMedium: 'medium · 48–64rem',
  bpNarrow: 'narrow · < 48rem',
  siteNavAria: 'Site destinations',
  languageLabel: 'Language',
  navDesignAtAfi: 'Design at Afi',
  navLab: 'Lab',
  navDemos: 'Demos',
  stepperHint: 'Step indicator: on advance the connector fills and the number turns into a check.',
  stepProgressHint: 'Compact phone progress bar: it appears once the full stepper scrolls away.',
  stepperBarHint: 'Sticky bar that turns to translucent glass as content scrolls under it; scroll the frame to see it.',
  actionBarHint: 'Bottom-pinned action bar: a summary on phones, a floating pill on desktop.',
  appHeaderHint: 'App header with brand, centre slot and reference code.',
  shellBarHint: 'Top bar of the product shell; turns to glass as the page scrolls (it stays plain inside the frame).',
  paginationHint: 'Pagination with the range shown, the current page and previous/next buttons; the ends are disabled. With no results it shows only "No results".',
  tabsCountHint: 'The count sits on any tab; the accessible name becomes “label, N”.',
  tabsOverflowTitle: 'Overflow · narrow frame',
  tabsOverflowHint:
    'When there are more tabs than fit, the bar scrolls sideways (it never wraps). A soft fade marks the side with more tabs, and the active tab scrolls into view.',
  sidebarCountHint: 'A count on an item shows as a badge; with the sidebar collapsed it moves to the icon corner. “countLabel” gives the spoken form (“3 notices”).',
};

export const NAVIGATION_COPY: Record<Lang, NavigationCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
