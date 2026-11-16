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
  orbButtonHint: string;
  slideButtonHint: string;
  rippleButtonHint: string;
  copyCodeHint: string;
  buttonEdgeHint: string;
  buttonToneHint: string;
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
  orbButtonHint: 'El icono gira o se desplaza al pasar el cursor; con movimiento reducido se queda quieto.',
  slideButtonHint: 'Un relleno se desliza bajo la etiqueta al pasar el cursor.',
  rippleButtonHint: 'Una onda parte del punto donde se pulsa.',
  copyCodeHint: 'Copia el código y cambia la etiqueta a «Copiado» durante un momento.',
  buttonEdgeHint: 'El botón de texto sin relleno saca su texto hasta el borde del título que tiene al lado, para que el texto quede alineado y no el área pulsable.',
  buttonToneHint: 'El tono solo afecta al botón sin relleno: marca para una acción principal discreta, destructivo para eliminar.',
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
  orbButtonHint: 'The icon spins or nudges on hover; with reduced motion it stays still.',
  slideButtonHint: 'A fill slides under the label on hover.',
  rippleButtonHint: 'A ripple spreads from the point where you press.',
  copyCodeHint: 'Copies the code and swaps the label to “Copied” for a moment.',
  buttonEdgeHint: 'The ghost button pulls its text out to the edge of the title beside it, so the text lines up rather than the clickable area.',
  buttonToneHint: 'The tone only applies to the ghost button: brand for a quiet main action, destructive for removing.',
};

export const ACTIONS_COPY: Record<Lang, ActionsCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
