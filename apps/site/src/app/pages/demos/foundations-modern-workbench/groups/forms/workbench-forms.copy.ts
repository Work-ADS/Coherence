import type { Lang } from '../../../../../services/language.service';

import { WORKBENCH_COMMON_COPY } from '../../foundations-modern-workbench.copy';
import type { WorkbenchCommonCopy } from '../../foundations-modern-workbench.copy';

/** Copy for the Forms workbench page. Shared strings live in the common copy. */
export interface FormsCopy {
  inputHint: string;
  affixesTitle: string;
  fieldName: string;
  fieldNamePlaceholder: string;
  fieldNameHint: string;
  fieldRequiredError: string;
  fieldNotEditable: string;
  fieldReadOnly: string;
  fieldAmount: string;
  fieldAmountHint: string;
  fieldFilter: string;
  fieldFilterPlaceholder: string;
  fieldFilterHint: string;
  fieldEmail: string;
  fieldEmailPlaceholder: string;
  fieldEmailHint: string;
  selectHint: string;
  longListTitle: string;
  fieldCompanyType: string;
  fieldCompanyTypeHint: string;
  selectAnOption: string;
  fieldProvince: string;
  fieldProvinceHint: string;
  companySl: string;
  companySa: string;
  companySlu: string;
  companyCoop: string;
  companyCivil: string;
  companyCb: string;
  toggleTitle: string;
  toggleHint: string;
  toggleNoLabel: string;
  segmentedTitle: string;
  segmentedHint: string;
  period: string;
  monthly: string;
  annual: string;
  viewLabel: string;
  activity: string;
  settings: string;
  frequency: string;
  daily: string;
  weekly: string;
  checkboxTitle: string;
  checkboxHint: string;
  unchecked: string;
  checked: string;
  indeterminate: string;
  disabled: string;
  checkedDisabled: string;
  indeterminateDisabled: string;
  checkboxNoLabel: string;
  radioTitle: string;
  radioHint: string;
  riskProfile: string;
  conservative: string;
  moderate: string;
  dynamic: string;
  withDisabledOption: string;
  optionA: string;
  optionB: string;
  optionCDisabled: string;
  disabledGroup: string;
  optionX: string;
  optionY: string;
  horizontal: string;
  yes: string;
  no: string;
  hintForms: string;
  hintPatterns: string;
  numberStepperHint: string;
  fileChipHint: string;
  calendarHint: string;
  calendarKeyboardHint: string;
  dateRangeHint: string;
  dateRangeErrorsHint: string;
  inputActiveHint: string;
}

const ES: FormsCopy = {
  inputHint:
    'Interactúe para ver el resto de estados: pase el cursor (hover) y navegue con Tab (focus).',
  affixesTitle: 'Adornos · prefijo, sufijo e iconos',
  fieldName: 'Nombre',
  fieldNamePlaceholder: 'Escriba su nombre',
  fieldNameHint: 'Tal como aparece en su DNI.',
  fieldRequiredError: 'Este campo es obligatorio.',
  fieldNotEditable: 'No editable en este contexto.',
  fieldReadOnly: 'Solo lectura.',
  fieldAmount: 'Importe',
  fieldAmountHint: 'Importe en euros.',
  fieldFilter: 'Filtrar',
  fieldFilterPlaceholder: 'Nombre o NIF',
  fieldFilterHint:
    'Filtra las filas de la tabla. No hay lista desplegable: el resultado se aplica sobre lo que ya está en pantalla.',
  fieldEmail: 'Correo electrónico',
  fieldEmailPlaceholder: 'nombre@dominio.com',
  fieldEmailHint: 'Le enviaremos la confirmación aquí.',
  selectHint:
    'Estados: por defecto (marcador) · con valor · error · deshabilitado. Abra con clic o con Enter / Flecha abajo; navegue con las flechas, escriba para buscar, Intro para elegir, Esc para cerrar. El desplegable reutiliza afi-menu-v2 (role="listbox") con filas afi-menu-item-v2 (role="option").',
  longListTitle: 'Lista larga · se desplaza pasadas 8 opciones',
  fieldCompanyType: 'Tipo de sociedad',
  fieldCompanyTypeHint: 'Elija la forma jurídica.',
  selectAnOption: 'Seleccione una opción.',
  fieldProvince: 'Provincia',
  fieldProvinceHint: 'Más de 8 opciones: el panel limita a 8 filas y se desplaza.',
  companySl: 'Sociedad limitada',
  companySa: 'Sociedad anónima',
  companySlu: 'Sociedad limitada unipersonal',
  companyCoop: 'Sociedad cooperativa',
  companyCivil: 'Sociedad civil',
  companyCb: 'Comunidad de bienes',
  toggleTitle: '2 valores × 4 estados · tamaño fijo',
  toggleHint:
    'Aplica al instante (sin Guardar). La etiqueta va a la izquierda del control (convención de fila de ajustes). El pulgar se desliza 150 ms; en Deshabilitado la sombra del pulgar se aplana. Actívelo con clic, Intro o Espacio.',
  toggleNoLabel: 'Activar sin etiqueta',
  segmentedTitle: '2–4 segmentos · una opción siempre activa · tamaño fijo',
  segmentedHint:
    'Cambia un modo o ajuste de la vista actual; la navegación entre vistas son las pestañas. La píldora se desliza al segmento activo (200 ms) y se detiene al instante con «reduced motion». Muévase con las flechas, Inicio y Fin; los segmentos deshabilitados se omiten.',
  period: 'Periodo',
  monthly: 'Mensual',
  annual: 'Anual',
  viewLabel: 'Vista',
  activity: 'Actividad',
  settings: 'Ajustes',
  frequency: 'Frecuencia',
  daily: 'Diario',
  weekly: 'Semanal',
  checkboxTitle: '3 valores × 4 estados · tamaño fijo',
  checkboxHint:
    'Control de formulario: el valor se recoge al Guardar, no se aplica al instante. La etiqueta va a la derecha del control. Estados Hover y Focus en vivo (Tab para el aro de foco). Indeterminado es un tercer estado que gobierna el padre —el clic solo pasa a Marcado—. Actívelo con clic o Espacio.',
  unchecked: 'Sin marcar',
  checked: 'Marcado',
  indeterminate: 'Indeterminado',
  disabled: 'Deshabilitado',
  checkedDisabled: 'Marcado · deshab.',
  indeterminateDisabled: 'Indet. · deshab.',
  checkboxNoLabel: 'Marcar sin etiqueta',
  radioTitle: 'Selección única · 2 valores × 5 estados · tamaño fijo',
  radioHint:
    'Control de formulario de selección única: el valor se recoge al Guardar, no se aplica al instante. La etiqueta va a la derecha del aro y el punto interior entra con un muelle al seleccionar. Tab entra en el grupo por la opción marcada; las flechas mueven foco y selección entre opciones habilitadas (con vuelta al principio) y Espacio selecciona. Las opciones deshabilitadas no reciben foco.',
  riskProfile: 'Perfil de riesgo',
  conservative: 'Conservador',
  moderate: 'Moderado',
  dynamic: 'Dinámico',
  withDisabledOption: 'Con opción deshabilitada',
  optionA: 'Opción A',
  optionB: 'Opción B',
  optionCDisabled: 'Opción C (deshab.)',
  disabledGroup: 'Grupo deshabilitado',
  optionX: 'Opción X',
  optionY: 'Opción Y',
  horizontal: 'En horizontal',
  yes: 'Sí',
  no: 'No',
  hintForms: 'Slider con valor, unidad y etiquetas de extremo; los tamaños siguen los tokens de control.',
  hintPatterns: 'Patrones Sarevi: composiciones de primitivas v2 (selectores afi-*, sin sufijo -v2).',
  numberStepperHint: 'Campo numérico con botones de más y menos; respeta mínimo, máximo y paso.',
  fileChipHint: 'Un archivo adjunto con su tamaño; con «quitar» emite el evento y quien lo usa decide si lo borra.',
  calendarHint: 'Un mes en cuadrícula. Muestra una fecha o un rango con banda y, con el cursor sobre otro día, una vista previa del rango. El componente avisa del día elegido y quien lo usa decide qué significa.',
  calendarKeyboardHint: 'Teclado: flechas para moverse por días y semanas, Inicio y Fin para el principio y el final de la semana, Re Pág y Av Pág para cambiar de mes (con Mayús, de año).',
  dateRangeHint: 'Dos campos de texto (dd/mm/aaaa, escritos o pegados) y un calendario con atajos. El campo que rellena el calendario se resalta mientras está abierto.',
  dateRangeErrorsHint: 'Para ver los errores, escriba 31/02/2026 (formato), una fecha de «Hasta» anterior a «Desde» (orden) o una de 2027 (fuera de límites) y salga del campo.',
  inputActiveHint: 'El estado activo da al campo el aro de foco y un halo suave aunque no tenga el foco: lo usa el rango de fechas mientras su calendario está abierto.',
};

const EN: FormsCopy = {
  inputHint:
    'Interact to see the remaining states: move the cursor over it (hover) and navigate with Tab (focus).',
  affixesTitle: 'Affixes · prefix, suffix and icons',
  fieldName: 'Name',
  fieldNamePlaceholder: 'Type your name',
  fieldNameHint: 'As it appears on your ID document.',
  fieldRequiredError: 'This field is required.',
  fieldNotEditable: 'Not editable in this context.',
  fieldReadOnly: 'Read only.',
  fieldAmount: 'Amount',
  fieldAmountHint: 'Amount in euros.',
  fieldFilter: 'Filter',
  fieldFilterPlaceholder: 'Name or tax ID',
  fieldFilterHint:
    'Filters the rows of the table. There is no dropdown list: the result applies to whatever is already on screen.',
  fieldEmail: 'Email',
  fieldEmailPlaceholder: 'name@domain.com',
  fieldEmailHint: 'We will send the confirmation here.',
  selectHint:
    'States: default (placeholder) · with a value · error · disabled. Open with a click or with Enter / Down arrow; navigate with the arrows, type to search, Enter to choose, Esc to close. The dropdown reuses afi-menu-v2 (role="listbox") with afi-menu-item-v2 rows (role="option").',
  longListTitle: 'Long list · scrolls past 8 options',
  fieldCompanyType: 'Company type',
  fieldCompanyTypeHint: 'Choose the legal form.',
  selectAnOption: 'Select an option.',
  fieldProvince: 'Province',
  fieldProvinceHint: 'More than 8 options: the panel caps at 8 rows and scrolls.',
  companySl: 'Private limited company',
  companySa: 'Public limited company',
  companySlu: 'Sole-shareholder limited company',
  companyCoop: 'Cooperative',
  companyCivil: 'Civil partnership',
  companyCb: 'Joint property entity',
  toggleTitle: '2 values × 4 states · fixed size',
  toggleHint:
    'Applies instantly (no Save). The label goes to the left of the control (settings-row convention). The thumb slides in 150 ms; when Disabled the thumb shadow flattens. Turn it on with a click, Enter or Space.',
  toggleNoLabel: 'Turn on, no label',
  segmentedTitle: '2–4 segments · one option always active · fixed size',
  segmentedHint:
    'Changes a mode or setting of the current view; navigating between views is what tabs are for. The pill slides to the active segment (200 ms) and stops instantly under "reduced motion". Move with the arrows, Home and End; disabled segments are skipped.',
  period: 'Period',
  monthly: 'Monthly',
  annual: 'Annual',
  viewLabel: 'View',
  activity: 'Activity',
  settings: 'Settings',
  frequency: 'Frequency',
  daily: 'Daily',
  weekly: 'Weekly',
  checkboxTitle: '3 values × 4 states · fixed size',
  checkboxHint:
    'A form control: the value is collected on Save, it does not apply instantly. The label goes to the right of the control. Hover and Focus are live states (Tab for the focus ring). Indeterminate is a third state that governs the parent — a click only ever moves to Checked. Turn it on with a click or Space.',
  unchecked: 'Unchecked',
  checked: 'Checked',
  indeterminate: 'Indeterminate',
  disabled: 'Disabled',
  checkedDisabled: 'Checked · disabled',
  indeterminateDisabled: 'Indet. · disabled',
  checkboxNoLabel: 'Tick, no label',
  radioTitle: 'Single choice · 2 values × 5 states · fixed size',
  radioHint:
    'A single-choice form control: the value is collected on Save, it does not apply instantly. The label goes to the right of the ring and the inner dot springs in on selection. Tab enters the group on the checked option; the arrows move focus and selection between enabled options (wrapping around) and Space selects. Disabled options never take focus.',
  riskProfile: 'Risk profile',
  conservative: 'Conservative',
  moderate: 'Moderate',
  dynamic: 'Dynamic',
  withDisabledOption: 'With a disabled option',
  optionA: 'Option A',
  optionB: 'Option B',
  optionCDisabled: 'Option C (disabled)',
  disabledGroup: 'Disabled group',
  optionX: 'Option X',
  optionY: 'Option Y',
  horizontal: 'Horizontal',
  yes: 'Yes',
  no: 'No',
  hintForms: 'Slider with value, unit and end labels; sizes follow the control tokens.',
  hintPatterns: 'Sarevi patterns: compositions of v2 primitives (afi-* selectors, no -v2 suffix).',
  numberStepperHint: 'Numeric field with plus and minus buttons; honours min, max and step.',
  fileChipHint: 'An attached file with its size; with “remove” it emits the event and the caller decides whether to delete it.',
  calendarHint: 'One month as a grid. It shows a date or a range with a band and, with the pointer over another day, a preview of the range. It reports the picked day and the caller decides what it means.',
  calendarKeyboardHint: 'Keyboard: arrows move by day and week, Home and End go to the start and end of the week, Page Up and Page Down change month (with Shift, year).',
  dateRangeHint: 'Two text fields (dd/mm/yyyy, typed or pasted) and a calendar with shortcuts. The field the calendar fills is highlighted while it is open.',
  dateRangeErrorsHint: 'To see the errors, type 31/02/2026 (format), a “Hasta” before “Desde” (order) or a 2027 date (outside the limits) and leave the field.',
  inputActiveHint: 'The active state gives the field the focus ring and a soft halo even without focus: the date range uses it while its calendar is open.',
};

export const FORMS_COPY: Record<Lang, FormsCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
