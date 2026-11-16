import type { Lang } from '../../../../../services/language.service';

import { WORKBENCH_COMMON_COPY } from '../../foundations-modern-workbench.copy';
import type { WorkbenchCommonCopy } from '../../foundations-modern-workbench.copy';

/** Copy for the Actions workbench page. Shared strings live in the common copy. */
export interface ActionsCopy {
  buttonStatesHint: string;
  buttonSlotsTitle: string;
  btnAddCompany: string;
  btnNext: string;
  btnSimulateLoading: string;
  btnContinue: string;
  iconButtonHint: string;
  search: string;
  searchDisabled: string;
}

const ES: ActionsCopy = {
  buttonStatesHint:
    'Interactúe para ver el resto de estados: pase el cursor (hover), mantenga pulsado (pressed) y navegue con Tab (focus).',
  buttonSlotsTitle: 'Slots de icono · ancho completo · carga interactiva',
  btnAddCompany: 'Añadir sociedad',
  btnNext: 'Siguiente',
  btnSimulateLoading: 'Simular carga',
  btnContinue: 'Continuar',
  iconButtonHint:
    'Botón cuadrado, solo icono. Pase el cursor (hover), mantenga pulsado (pressed) y navegue con Tab (focus) para ver el resto de estados. SM usa icono de 16; MD y LG, 20.',
  search: 'Buscar',
  searchDisabled: 'Buscar (deshabilitado)',
};

const EN: ActionsCopy = {
  buttonStatesHint:
    'Interact to see the remaining states: move the cursor over it (hover), hold it down (pressed) and navigate with Tab (focus).',
  buttonSlotsTitle: 'Icon slots · full width · interactive loading',
  btnAddCompany: 'Add company',
  btnNext: 'Next',
  btnSimulateLoading: 'Simulate loading',
  btnContinue: 'Continue',
  iconButtonHint:
    'A square, icon-only button. Move the cursor over it (hover), hold it down (pressed) and navigate with Tab (focus) to see the remaining states. SM uses a 16 icon; MD and LG, 20.',
  search: 'Search',
  searchDisabled: 'Search (disabled)',
};

export const ACTIONS_COPY: Record<Lang, ActionsCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
