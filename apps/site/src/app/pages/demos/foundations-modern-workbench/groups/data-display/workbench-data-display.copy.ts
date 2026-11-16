import type { Lang } from '../../../../../services/language.service';

import { WORKBENCH_COMMON_COPY } from '../../foundations-modern-workbench.copy';
import type { WorkbenchCommonCopy } from '../../foundations-modern-workbench.copy';

/** Copy for the Data display workbench page. Shared strings live in the common copy. */
export interface DataDisplayCopy {
  discard: string;
  view: string;
  later: string;
  sign: string;
  tagTitle: string;
  tagHint: string;
  fixedIncome: string;
  imported: string;
  chipTitle: string;
  chipLiveTitle: string;
  chipValueTitle: string;
  chipHint: string;
  alternatives: string;
  removeMe: string;
  assetClass: string;
  equities: string;
  currency: string;
  badgeTitle: string;
  badgeDotTitle: string;
  badgeHint: string;
  draft: string;
  overdue: string;
  inReview: string;
  cardTitle: string;
  cardHint: string;
  cardDefaultLabel: string;
  cardHeaderFooterLabel: string;
  cardFooterOnlyLabel: string;
  cardBodyOnlyLabel: string;
  cardHeaderActionLabel: string;
  cardAllLabel: string;
  cardPortfolioHeading: string;
  cardPortfolioSupport: string;
  cardPortfolioBody: string;
  cardTransferHeading: string;
  cardTransferSupport: string;
  cardTransferBody: string;
  cardFooterOnlyBody: string;
  cardBodyOnlyBody: string;
  cardNotificationsSupport: string;
  cardNotificationsBody: string;
  cardDocumentHeading: string;
  cardDocumentSupport: string;
  cardDocumentBody: string;
  tableInteractiveTitle: string;
  tableHint: string;
  tableSelectedCount: string;
  tableLastAction: string;
  tableDensityHint: string;
  tableEmptyTitle: string;
  tableLoadingTitle: string;
  tableAriaLabel: string;
  colClient: string;
  colType: string;
  colPositions: string;
  colValue: string;
  colStatus: string;
  tableEmptyText: string;
  tableEmptyAction: string;
  apronPortfolio: string;
  apronPortfolioPlural: string;
  apronSelectedSuffix: string;
  apronTitle: string;
  apronHint: string;
  apronSearchPlaceholder: string;
  apronSearchAria: string;
  apronFilterAria: string;
  colOrder: string;
  colTotal: string;
  ordersAria: string;
  ordersEmptyText: string;
  apronOrder: string;
  filterNew: string;
  filterLate: string;
  filterClosed: string;
  realEstate: string;
  cash: string;
  chartGroupTitle: string;
  chartPatrimonioTitle: string;
  chartPatrimonioSubtitle: string;
  chartPatrimonioLongDesc: string;
  chartPatrimonioStats: string;
  chartPatrimonioStructure: string;
  chartPatrimonioAverage: string;
  chartPatrimonioHint: string;
  chartBreakdownTitle: string;
  chartBreakdownSubtitle: string;
  chartBreakdownLongDesc: string;
  chartBreakdownStats: string;
  chartBreakdownStructure: string;
  chartBreakdownHint: string;
  badgeSizeTitle: string;
  tagImpactTitle: string;
  cardChoiceTitle: string;
  cardInteractiveTitle: string;
  tableHighlightTitle: string;
  chartLineTitle: string;
  chartDumbbellTitle: string;
  hintMeters: string;
  energyScaleHint: string;
  energyLabelHint: string;
  mediaCardHint: string;
  meterCardHint: string;
  trendCardHint: string;
  kpiTrendCardHint: string;
  avatarHint: string;
  tableQuietHint: string;
  tableRowClickHint: string;
}

const ES: DataDisplayCopy = {
  discard: 'Descartar',
  view: 'Ver',
  later: 'Más tarde',
  sign: 'Firmar',
  tagTitle: '2 tipos × icono no/sí · tamaño fijo',
  tagHint:
    'Metadatos pasivos: clasifican; no seleccionan ni accionan. «Category» (relleno neutro, texto primario) para clases de activo —Renta fija, Alternativos—; «System» (borde discontinuo, texto secundario) para el origen en la plataforma —Beta, Importado—. Sin estados de interacción: ni hover, ni foco, ni deshabilitado. El icono es decorativo. Para selección use Chip; para estado use Badge.',
  fixedIncome: 'Renta fija',
  imported: 'Importado',
  chipTitle: '2 selecciones × icono no/sí · quitable · tamaño fijo',
  chipLiveTitle: 'Estado en vivo · clic o Espacio para alternar · Tab para el aro de foco',
  chipValueTitle: 'Con valor aplicado · «×» borra el valor y vuelve al chip vacío',
  chipHint:
    'Control interactivo de filtro/selección. El cuerpo alterna Seleccionado (aria-pressed); la «×» es una acción aparte que descarta el chip (removed). Con un valor aplicado y el chip seleccionado aparece el segmento de valor —separador, valor en content/tertiary y una «×» que borra el valor (cleared) y deja de nuevo el chip vacío—. Hover, foco y pulsado son estados CSS en vivo —pase el ratón o use Tab—. El icono va en content/secondary; deshabilitado sale del orden de tabulación. Para metadatos pasivos use Tag; para estado, Badge.',
  alternatives: 'Alternativos',
  removeMe: 'Quítame',
  assetClass: 'Clase',
  equities: 'Renta variable',
  currency: 'Divisa',
  badgeTitle: '5 tonos · sin punto · tamaño fijo',
  badgeDotTitle: '5 tonos · con punto de estado',
  badgeHint:
    'Estado no interactivo: comunica la situación de un objeto —Borrador, Activo, Pendiente, Vencido, En revisión—. La etiqueta lleva el significado por sí sola; el punto es una pista visual redundante (aria-hidden), nunca el único indicador. «Critical» usa el rol error/*; solo «Neutral» tiene borde, el resto son rellenos tintados sin borde. Sin estados de interacción. Todas las parejas texto/fondo cumplen WCAG AA 4.5:1 (warning usa warning/900). Para clasificación pasiva use Tag; para selección, Chip.',
  draft: 'Borrador',
  overdue: 'Vencido',
  inReview: 'En revisión',
  cardTitle: 'Matriz de estados · Header × Footer × acción',
  cardHint:
    'La tarjeta es una superficie de agrupación, no una interacción: sin role, sin tabindex y sin evento de click en el contenedor. Las acciones viven en los hijos proyectados —el botón de icono del encabezado y los botones del pie— que conservan su propio foco. Header (por defecto activo) y Footer (por defecto inactivo) se controlan con showHeader / showFooter, reflejo de los booleanos de Figma. La acción de encabezado no tiene efecto si el header está oculto. El cuerpo ocupa el ancho que le da el padre y nunca recorta ni desplaza su contenido.',
  cardDefaultLabel: 'Default (header, sin footer)',
  cardHeaderFooterLabel: 'Header + Footer',
  cardFooterOnlyLabel: 'Footer only (sin header)',
  cardBodyOnlyLabel: 'Body only',
  cardHeaderActionLabel: 'Header + acción',
  cardAllLabel: 'Header + Footer + acción',
  cardPortfolioHeading: 'Resumen de cartera',
  cardPortfolioSupport: 'Rendimiento acumulado del trimestre',
  cardPortfolioBody:
    'Contenido libre del cuerpo: texto, KPI, formulario o gráfico. La tarjeta aporta solo la superficie y el ritmo; el contenido gestiona su propio alto.',
  cardTransferHeading: 'Confirmar traspaso',
  cardTransferSupport: 'Revisa los datos antes de continuar',
  cardTransferBody: 'Se moverán 12.500 € del fondo A al fondo B.',
  cardFooterOnlyBody: 'Sin encabezado: el cuerpo abre la tarjeta y el pie la cierra con acciones.',
  cardBodyOnlyBody:
    'Solo cuerpo: contenedor mínimo para envolver contenido a medida (KPI, media, gráfico) sin encabezado ni pie.',
  cardNotificationsSupport: '3 sin leer',
  cardNotificationsBody:
    'La acción del encabezado es un afi-button-v2 proyectado, con foco propio e independiente de la superficie de la tarjeta.',
  cardDocumentHeading: 'Documento pendiente',
  cardDocumentSupport: 'Vence en 2 días',
  cardDocumentBody: 'Firma el contrato para completar el alta.',
  tableInteractiveTitle: 'Interactiva · selección + orden + acciones',
  tableHint:
    'Pase el cursor sobre una fila: la casilla y las acciones aparecen (en reposo están ocultas). La casilla de la cabecera siempre es visible y pasa a indeterminada con selección parcial. Ordene por Cliente, Posiciones o Valor (ciclo ninguno → asc → desc); pase el cursor por una cabecera ordenable para ver la pista de orden. Esta tabla ordena en el consumidor (patrón headless, reacciona a «sortChange»). «Editar» (primaria) es una acción en línea; el menú ⋯ ofrece «Duplicar» y «Eliminar».',
  tableSelectedCount: 'Seleccionadas',
  tableLastAction: 'Última acción',
  tableDensityHint:
    'Las tablas por densidad usan «autoSort»: la propia tabla ordena sus filas al pulsar una cabecera —texto por orden alfabético; numérico y monetario por valor— sin escuchar «sortChange».',
  tableEmptyTitle: 'Estado vacío · con acción',
  tableLoadingTitle: 'Estado de carga · filas atenuadas + spinner',
  tableAriaLabel: 'Carteras de clientes',
  colClient: 'Cliente',
  colType: 'Tipo',
  colPositions: 'Posiciones',
  colValue: 'Valor',
  colStatus: 'Estado',
  tableEmptyText: 'No hay carteras que mostrar',
  tableEmptyAction: 'Añadir cartera',
  apronPortfolio: 'cartera',
  apronPortfolioPlural: 'carteras',
  apronSelectedSuffix: 'seleccionadas',
  apronTitle: 'Buscar + filtrar · recuento en vivo con tokens',
  apronHint:
    'La página filtra; la tabla solo pinta las filas resueltas y reproduce la cascada (blur + desvanecido) en cada cambio de filtro vía revealKey. El apron (recuento en vivo role="status" + tokens de filtro retirables) flota sobre el borde inferior. Filtre por estado, escriba en la búsqueda y retire un token con su ×. Excepción de motion deliberada: la cascada se reproduce en transiciones «calientes»; colapsa a un desvanecido breve con prefers-reduced-motion.',
  apronSearchPlaceholder: 'Buscar por cliente o pedido',
  apronSearchAria: 'Buscar pedidos',
  apronFilterAria: 'Filtrar pedidos por estado',
  colOrder: 'Pedido',
  colTotal: 'Total',
  ordersAria: 'Pedidos',
  ordersEmptyText: 'No hay pedidos que coincidan con la búsqueda',
  apronOrder: 'pedido',
  filterNew: 'Nuevos',
  filterLate: 'Atrasados',
  filterClosed: 'Cerrados',
  realEstate: 'Inmobiliario',
  cash: 'Liquidez',
  chartGroupTitle: 'Bar chart',
  chartPatrimonioTitle: 'Patrimonio neto por ejercicio',
  chartPatrimonioSubtitle: 'Variación anual, 2019-2025. Miles de euros.',
  chartPatrimonioLongDesc:
    'Gráfico de barras verticales con la variación del patrimonio neto por ejercicio entre 2019 y 2025. Tres ejercicios cierran por debajo de cero.',
  chartPatrimonioStats:
    '2020 y 2022 son los dos ejercicios en negativo más acusados; 2025 acumula el mayor avance de la serie. La caída de 2020 se recupera en dos ejercicios.',
  chartPatrimonioStructure:
    'Orden cronológico. Las barras bajo cero se pintan en rojo plano y la regla del cero marca el cruce.',
  chartPatrimonioAverage: 'Media del periodo',
  chartPatrimonioHint:
    'La serie cruza el cero, así que la regla del cero se mantiene: es la única referencia que no se puede deducir de una etiqueta directa. Cada barra va etiquetada, por lo que el eje vertical no hace falta.',
  chartBreakdownTitle: 'Composición del patrimonio',
  chartBreakdownSubtitle: 'Por clase de activo, a 30 jun 2025.',
  chartBreakdownLongDesc:
    'Gráfico de barras horizontales con el reparto del patrimonio por clase de activo a 30 de junio de 2025.',
  chartBreakdownStats:
    'Renta variable concentra el mayor peso, por delante de inmobiliario. Liquidez y alternativos quedan por debajo del diez por ciento cada uno.',
  chartBreakdownStructure:
    'Ordenado de mayor a menor peso. Orientación horizontal para que los nombres de cada clase se lean completos.',
  chartBreakdownHint:
    'Horizontal porque las categorías no son una serie temporal y los nombres son largos. Ordenado por valor: el ranking es la pregunta que responde.',
  badgeSizeTitle: 'size · sm 20 · md 24',
  tagImpactTitle: 'level · Impacto bajo, medio, alto (1–3)',
  cardChoiceTitle: 'choice · tarjeta de elección (sin seleccionar, seleccionada)',
  cardInteractiveTitle: 'interactive y subtle',
  tableHighlightTitle: 'highlightedRowKey · fila resaltada (pedido #52006)',
  chartLineTitle: 'Línea · evolución del ahorro acumulado',
  chartDumbbellTitle: 'Mancuerna · consumo antes y después',
  hintMeters: 'Medidores: todos comparten la escala y los tokens de acción; before/after solo cambia el tono.',
  energyScaleHint: 'Escala desde la letra actual hasta la de destino tras la reforma.',
  energyLabelHint: 'Etiqueta energética de la A a la G, en seis tamaños.',
  mediaCardHint: 'Tarjeta con imagen, título y una acción, vertical u horizontal.',
  meterCardHint: 'Tarjeta de indicador con cifra, variación y barra de progreso.',
  trendCardHint: 'Tarjeta de tendencia con cifra y minigráfico.',
  kpiTrendCardHint: 'Tarjeta de KPI con variación y minigráfico.',
  avatarHint: 'Iniciales sobre fondo neutro; el tono marca es solo para el usuario con sesión, uno por pantalla.',
  tableQuietHint: 'Con «hover» las casillas y acciones aparecen al pasar el cursor, enfocar o seleccionar; con «always» están siempre visibles.',
  tableRowClickHint: 'Pulse en cualquier punto de la fila: equivale a su primera acción. El botón sigue siendo la vía para teclado y lector de pantalla.',
};

const EN: DataDisplayCopy = {
  discard: 'Discard',
  view: 'View',
  later: 'Later',
  sign: 'Sign',
  tagTitle: '2 kinds × without/with icon · fixed size',
  tagHint:
    'Passive metadata: it classifies; it neither selects nor acts. "Category" (neutral fill, primary text) for asset classes — Fixed income, Alternatives; "System" (dashed border, secondary text) for the origin in the platform — Beta, Imported. No interaction states: no hover, no focus, no disabled. The icon is decorative. For selection use Chip; for status use Badge.',
  fixedIncome: 'Fixed income',
  imported: 'Imported',
  chipTitle: '2 selections × without/with icon · removable · fixed size',
  chipLiveTitle: 'Live state · click or Space to toggle · Tab for the focus ring',
  chipValueTitle: 'With an applied value · the "×" clears the value and returns to the empty chip',
  chipHint:
    'An interactive filter/selection control. The body toggles Selected (aria-pressed); the "×" is a separate action that dismisses the chip (removed). With an applied value and the chip selected, the value segment appears — a divider, the value in content/tertiary and a "×" that clears the value (cleared) and leaves the chip empty again. Hover, focus and pressed are live CSS states — use the mouse or Tab. The icon sits in content/secondary; disabled leaves the tab order. For passive metadata use Tag; for status, Badge.',
  alternatives: 'Alternatives',
  removeMe: 'Remove me',
  assetClass: 'Class',
  equities: 'Equities',
  currency: 'Currency',
  badgeTitle: '5 tones · no dot · fixed size',
  badgeDotTitle: '5 tones · with a status dot',
  badgeHint:
    'A non-interactive status: it communicates the situation of an object — Draft, Active, Pending, Overdue, In review. The label carries the meaning on its own; the dot is a redundant visual cue (aria-hidden), never the only indicator. "Critical" uses the error/* role; only "Neutral" has a border, the rest are tinted fills with no border. No interaction states. Every text/background pair meets WCAG AA 4.5:1 (warning uses warning/900). For passive classification use Tag; for selection, Chip.',
  draft: 'Draft',
  overdue: 'Overdue',
  inReview: 'In review',
  cardTitle: 'State matrix · Header × Footer × action',
  cardHint:
    'The card is a grouping surface, not an interaction: no role, no tabindex and no click event on the container. The actions live in the projected children — the header icon button and the footer buttons — which keep their own focus. Header (on by default) and Footer (off by default) are controlled with showHeader / showFooter, mirroring the Figma booleans. The header action has no effect if the header is hidden. The body takes the width its parent gives it and never clips or scrolls its content.',
  cardDefaultLabel: 'Default (header, no footer)',
  cardHeaderFooterLabel: 'Header + Footer',
  cardFooterOnlyLabel: 'Footer only (no header)',
  cardBodyOnlyLabel: 'Body only',
  cardHeaderActionLabel: 'Header + action',
  cardAllLabel: 'Header + Footer + action',
  cardPortfolioHeading: 'Portfolio summary',
  cardPortfolioSupport: 'Cumulative return for the quarter',
  cardPortfolioBody:
    'Free body content: text, a KPI, a form or a chart. The card provides only the surface and the rhythm; the content manages its own height.',
  cardTransferHeading: 'Confirm transfer',
  cardTransferSupport: 'Check the details before continuing',
  cardTransferBody: '€12,500 will move from fund A to fund B.',
  cardFooterOnlyBody: 'No header: the body opens the card and the footer closes it with actions.',
  cardBodyOnlyBody:
    'Body only: a minimal container to wrap custom content (KPI, media, chart) with no header or footer.',
  cardNotificationsSupport: '3 unread',
  cardNotificationsBody:
    'The header action is a projected afi-button-v2, with its own focus and independent of the card surface.',
  cardDocumentHeading: 'Document pending',
  cardDocumentSupport: 'Due in 2 days',
  cardDocumentBody: 'Sign the contract to complete the sign-up.',
  tableInteractiveTitle: 'Interactive · selection + sorting + actions',
  tableHint:
    'Move the cursor over a row: the checkbox and the actions appear (at rest they are hidden). The header checkbox is always visible and turns indeterminate on a partial selection. Sort by Client, Holdings or Value (cycling none → asc → desc); hover a sortable header to see the sort hint. This table sorts in the consumer (headless pattern, reacting to "sortChange"). "Edit" (primary) is an inline action; the ⋯ menu offers "Duplicate" and "Delete".',
  tableSelectedCount: 'Selected',
  tableLastAction: 'Last action',
  tableDensityHint:
    'The density tables use "autoSort": the table itself sorts its rows when you click a header — text alphabetically; numeric and monetary by value — without listening to "sortChange".',
  tableEmptyTitle: 'Empty state · with an action',
  tableLoadingTitle: 'Loading state · dimmed rows + spinner',
  tableAriaLabel: 'Client portfolios',
  colClient: 'Client',
  colType: 'Type',
  colPositions: 'Holdings',
  colValue: 'Value',
  colStatus: 'Status',
  tableEmptyText: 'No portfolios to show',
  tableEmptyAction: 'Add portfolio',
  apronPortfolio: 'portfolio',
  apronPortfolioPlural: 'portfolios',
  apronSelectedSuffix: 'selected',
  apronTitle: 'Search + filter · live count with tokens',
  apronHint:
    'The page filters; the table only paints the resolved rows and replays the cascade (blur + fade) on every filter change via revealKey. The apron (live count role="status" + removable filter tokens) floats over the bottom edge. Filter by status, type in the search and remove a token with its ×. A deliberate motion exception: the cascade replays on "warm" transitions; it collapses to a brief fade under prefers-reduced-motion.',
  apronSearchPlaceholder: 'Search by client or order',
  apronSearchAria: 'Search orders',
  apronFilterAria: 'Filter orders by status',
  colOrder: 'Order',
  colTotal: 'Total',
  ordersAria: 'Orders',
  ordersEmptyText: 'No orders match the search',
  apronOrder: 'order',
  filterNew: 'New',
  filterLate: 'Late',
  filterClosed: 'Closed',
  realEstate: 'Real estate',
  cash: 'Cash',
  chartGroupTitle: 'Bar chart',
  chartPatrimonioTitle: 'Net worth by year',
  chartPatrimonioSubtitle: 'Annual change, 2019-2025. Thousands of euros.',
  chartPatrimonioLongDesc:
    'Vertical bar chart of the annual change in net worth between 2019 and 2025. Three years close below zero.',
  chartPatrimonioStats:
    '2020 and 2022 are the two sharpest negative years; 2025 posts the largest gain in the series. The 2020 drop is recovered within two years.',
  chartPatrimonioStructure:
    'Chronological order. Bars below zero are painted flat red and the zero rule marks the crossing.',
  chartPatrimonioAverage: 'Period average',
  chartPatrimonioHint:
    'The series crosses zero, so the zero rule stays: it is the one reference a reader cannot infer from a direct label. Every bar is labelled, so the vertical axis is not needed.',
  chartBreakdownTitle: 'Wealth breakdown',
  chartBreakdownSubtitle: 'By asset class, at 30 Jun 2025.',
  chartBreakdownLongDesc:
    'Horizontal bar chart of how wealth is split across asset classes at 30 June 2025.',
  chartBreakdownStats:
    'Equities carry the largest weight, ahead of real estate. Cash and alternatives each sit below ten per cent.',
  chartBreakdownStructure:
    'Sorted from largest to smallest weight. Horizontal so each class name reads in full.',
  chartBreakdownHint:
    'Horizontal because the categories are not a time series and the names are long. Sorted by value: ranking is the question it answers.',
  badgeSizeTitle: 'size · sm 20 · md 24',
  tagImpactTitle: 'level · low, medium, high impact (1–3)',
  cardChoiceTitle: 'choice · choice card (unselected, selected)',
  cardInteractiveTitle: 'interactive and subtle',
  tableHighlightTitle: 'highlightedRowKey · highlighted row (order #52006)',
  chartLineTitle: 'Line · cumulative savings',
  chartDumbbellTitle: 'Dumbbell · consumption before and after',
  hintMeters: 'Meters share one scale and the action tokens; before/after only changes the tone.',
  energyScaleHint: 'Scale from the current grade to the target grade after the renovation.',
  energyLabelHint: 'Energy label from A to G, in six sizes.',
  mediaCardHint: 'Card with an image, a title and an action, vertical or horizontal.',
  meterCardHint: 'Indicator card with a figure, a change and a progress bar.',
  trendCardHint: 'Trend card with a figure and a sparkline.',
  kpiTrendCardHint: 'KPI card with a change and a sparkline.',
  avatarHint: 'Initials on a neutral fill; the brand tone is only for the signed-in user, one per screen.',
  tableQuietHint: 'With “hover” the checkboxes and actions appear on hover, focus or selection; with “always” they are always visible.',
  tableRowClickHint: 'Click anywhere in the row: it presses its first action. The button stays the path for keyboard and screen readers.',
};

export const DATA_DISPLAY_COPY: Record<Lang, DataDisplayCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
