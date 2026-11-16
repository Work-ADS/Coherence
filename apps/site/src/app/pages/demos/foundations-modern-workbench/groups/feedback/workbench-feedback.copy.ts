import type { Lang } from '../../../../../services/language.service';

import { WORKBENCH_COMMON_COPY } from '../../foundations-modern-workbench.copy';
import type { WorkbenchCommonCopy } from '../../foundations-modern-workbench.copy';

/** Copy for the Feedback and overlays workbench page. Shared strings live in the common copy. */
export interface FeedbackCopy {
  clear: string;
  apply: string;
  outcome: string;
  lastClose: string;
  sizesTitle: string;
  dialogHint: string;
  dialogTitle: string;
  dialogDescription: string;
  dialogBody: string;
  deleteTitle: string;
  deleteClient: string;
  deleteDescription: string;
  deleteBodyBefore: string;
  deleteBodyAfter: string;
  deleted: string;
  cancelled: string;
  drawerHint: string;
  drawerTitle: string;
  drawerDescription: string;
  drawerBody: string;
  filterPanelTitle: string;
  openFilters: string;
  filtersHeading: string;
  filtersDescription: string;
  categoryLabel: string;
  dateRangeLabel: string;
  filtersApplied: string;
  filterIncome: string;
  filterExpense: string;
  filterTransfer: string;
  filterAdjustment: string;
  filter7Days: string;
  filter30Days: string;
  filterLastQuarter: string;
  filterCustom: string;
  toastTitle: string;
  toastHint: string;
  toastWithUndo: string;
  toastWithShortcut: string;
  toastMessageOnly: string;
  toastReportReady: string;
  toastStatusChanged: string;
  tooltipTitle: string;
  tooltipHint: string;
  toastPlacementTitle: string;
  hintOverlays: string;
  drawerSizesHint: string;
  toastContainerHint: string;
  calloutActionHint: string;
}

const ES: FeedbackCopy = {
  clear: 'Limpiar',
  apply: 'Aplicar',
  outcome: 'Resultado',
  lastClose: 'Último cierre',
  sizesTitle: 'Tamaños · plantilla de contenido',
  dialogHint:
    'Base template: cabecera (título + descripción + cerrar), cuerpo proyectado y footer de acciones.',
  dialogTitle: 'Título del diálogo',
  dialogDescription: 'Texto de descripción opcional que aporta contexto adicional.',
  dialogBody:
    'El contenido del cuerpo va aquí. Esta área admite cualquier contenido proyectado a través del slot por defecto, permitiendo composiciones flexibles sin modificar el componente base.',
  deleteTitle: 'Confirmación destructiva · eliminar',
  deleteClient: 'Eliminar cliente',
  deleteDescription:
    'Esta acción no se puede deshacer. Se eliminarán la ficha del cliente y todas sus posiciones asociadas.',
  deleteBodyBefore: '¿Seguro que quieres eliminar a',
  deleteBodyAfter: '? No podrás recuperar sus datos una vez confirmada la eliminación.',
  deleted: 'Eliminado',
  cancelled: 'Cancelado',
  drawerHint:
    'Panel anclado a la derecha, altura completa: cabecera fija (título + descripción + cerrar), cuerpo con scroll independiente y footer de acciones.',
  drawerTitle: 'Título del panel',
  drawerDescription: 'Texto de descripción opcional que aporta contexto adicional.',
  drawerBody:
    'El contenido del cuerpo va aquí. Esta área admite cualquier contenido proyectado a través del slot por defecto y hace scroll de forma independiente cuando supera la altura del viewport, mientras la cabecera y el footer permanecen fijos.',
  filterPanelTitle: 'Panel de filtros · contenido proyectado',
  openFilters: 'Abrir filtros',
  filtersHeading: 'Filtros',
  filtersDescription: 'Ajusta los criterios para acotar los resultados.',
  categoryLabel: 'Categoría',
  dateRangeLabel: 'Rango de fechas',
  filtersApplied: 'Filtros aplicados',
  filterIncome: 'Ingreso',
  filterExpense: 'Gasto',
  filterTransfer: 'Transferencia',
  filterAdjustment: 'Ajuste',
  filter7Days: '7 días',
  filter30Days: '30 días',
  filterLastQuarter: 'Último trimestre',
  filterCustom: 'Personalizado',
  toastTitle: 'Aviso con deshacer · atajo · sin acción',
  toastHint:
    'El componente no gestiona su propio temporizador: la visibilidad y el autocierre son del consumidor.',
  toastWithUndo: 'Con deshacer',
  toastWithShortcut: 'Con atajo',
  toastMessageOnly: 'Solo mensaje',
  toastReportReady: 'Informe generado',
  toastStatusChanged: 'Estado cambiado a Aprobada',
  tooltipTitle: 'position · top, bottom, left, right, auto · align start',
  tooltipHint: 'Pasa el ratón o enfoca con teclado. El bocadillo se saca a un portal: ningún contenedor con scroll lo recorta.',
  toastPlacementTitle: 'placement · bottom-end',
  hintOverlays: 'Popover, sticky bar y sheet bar: superficies ancladas al contenido. Cada una con todos sus estados.',
  drawerSizesHint: 'Anchos: sm 360, md 400 (por defecto), wide 480 y lg 640.',
  toastContainerHint: 'Con «container» el aviso se alinea con este recuadro en lugar de con la pantalla.',
  calloutActionHint: 'La acción va a la derecha del aviso; el tono informativo es un aviso sin urgencia y el icono se puede quitar.',
};

const EN: FeedbackCopy = {
  clear: 'Clear',
  apply: 'Apply',
  outcome: 'Outcome',
  lastClose: 'Last close',
  sizesTitle: 'Sizes · content template',
  dialogHint:
    'Base template: header (title + description + close), projected body and a footer of actions.',
  dialogTitle: 'Dialog title',
  dialogDescription: 'Optional description text that adds further context.',
  dialogBody:
    'The body content goes here. This area takes any content projected through the default slot, allowing flexible compositions without modifying the base component.',
  deleteTitle: 'Destructive confirmation · delete',
  deleteClient: 'Delete client',
  deleteDescription:
    'This action cannot be undone. The client record and all their associated holdings will be deleted.',
  deleteBodyBefore: 'Are you sure you want to delete',
  deleteBodyAfter: '? You will not be able to recover their data once the deletion is confirmed.',
  deleted: 'Deleted',
  cancelled: 'Cancelled',
  drawerHint:
    'A panel anchored to the right, full height: fixed header (title + description + close), a body that scrolls independently and a footer of actions.',
  drawerTitle: 'Panel title',
  drawerDescription: 'Optional description text that adds further context.',
  drawerBody:
    'The body content goes here. This area takes any content projected through the default slot and scrolls independently when it exceeds the viewport height, while the header and the footer stay fixed.',
  filterPanelTitle: 'Filter panel · projected content',
  openFilters: 'Open filters',
  filtersHeading: 'Filters',
  filtersDescription: 'Adjust the criteria to narrow the results.',
  categoryLabel: 'Category',
  dateRangeLabel: 'Date range',
  filtersApplied: 'Filters applied',
  filterIncome: 'Income',
  filterExpense: 'Expense',
  filterTransfer: 'Transfer',
  filterAdjustment: 'Adjustment',
  filter7Days: '7 days',
  filter30Days: '30 days',
  filterLastQuarter: 'Last quarter',
  filterCustom: 'Custom',
  toastTitle: 'Notice with undo · shortcut · no action',
  toastHint:
    'The component does not manage its own timer: visibility and auto-close belong to the consumer.',
  toastWithUndo: 'With undo',
  toastWithShortcut: 'With a shortcut',
  toastMessageOnly: 'Message only',
  toastReportReady: 'Report created',
  toastStatusChanged: 'Status changed to Approved',
  tooltipTitle: 'position · top, bottom, left, right, auto · align start',
  tooltipHint: 'Hover or focus with the keyboard. The bubble is portalled out, so no scroll container clips it.',
  toastPlacementTitle: 'placement · bottom-end',
  hintOverlays: 'Popover, sticky bar and sheet bar: surfaces anchored to content. Each shown in all its states.',
  drawerSizesHint: 'Widths: sm 360, md 400 (default), wide 480 and lg 640.',
  toastContainerHint: 'With “container” the notice lines up with this box instead of the screen.',
  calloutActionHint: 'The action sits at the end of the callout; the info tone is a notice without urgency and the icon can be dropped.',
};

export const FEEDBACK_COPY: Record<Lang, FeedbackCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
