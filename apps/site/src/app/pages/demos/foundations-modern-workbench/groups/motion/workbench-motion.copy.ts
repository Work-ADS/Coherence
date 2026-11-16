import type { Lang } from '../../../../../services/language.service';

import { WORKBENCH_COMMON_COPY } from '../../foundations-modern-workbench.copy';
import type { WorkbenchCommonCopy } from '../../foundations-modern-workbench.copy';

/** Copy for the Motion workbench pages: token notes, demo explanations and the reduced-motion block. */
export interface MotionCopy {
  tokensCaption: string;
  colToken: string;
  colDuration: string;
  colEasing: string;
  colPreview: string;
  colUse: string;
  tokensHint: string;
  tokenOutUse: string;
  tokenOutSpringUse: string;
  tokenInOutUse: string;
  tokenInOutSpringUse: string;
  tokenExitUse: string;
  tokenFoldUse: string;
  tokenGrowUse: string;
  tokenShrinkUse: string;
  tokenPressUse: string;
  tokenSpinUse: string;
  controlsHint: string;
  overlaysHint: string;
  contentHint: string;
  demoButtonTitle: string;
  demoButtonText: string;
  demoSelectionTitle: string;
  demoSelectionText: string;
  demoCopyTitle: string;
  demoCopyText: string;
  demoNumberTitle: string;
  demoNumberText: string;
  demoAccordionTitle: string;
  demoAccordionText: string;
  demoDialogTitle: string;
  demoDialogText: string;
  demoDrawerTitle: string;
  demoDrawerText: string;
  demoSelectTitle: string;
  demoSelectText: string;
  demoMenuTitle: string;
  demoMenuText: string;
  demoToastTitle: string;
  demoToastText: string;
  demoTooltipTitle: string;
  demoTooltipText: string;
  demoPopoverTitle: string;
  demoPopoverText: string;
  demoRevealTitle: string;
  demoRevealText: string;
  demoEnergyTitle: string;
  demoEnergyText: string;
  demoStepperTitle: string;
  demoStepperText: string;
  revealItemA: string;
  revealItemB: string;
  revealItemC: string;
  dialogTitle: string;
  dialogBody: string;
  drawerTitle: string;
  drawerBody: string;
  toastMessage: string;
  tooltipText: string;
  popoverTitle: string;
  popoverBody: string;
  openLabel: string;
  showLabel: string;
  reducedTitle: string;
  reducedIntro: string;
  reduced1: string;
  reduced2: string;
  reduced3: string;
  reduced4: string;
  reducedSwitch: string;
  reducedNote: string;
  reducedDemoTitle: string;
}

const ES: MotionCopy = {
  tokensCaption: 'Tokens de movimiento: duración, curva, vista previa y uso',
  colToken: 'Token',
  colDuration: 'Duración',
  colEasing: 'Curva',
  colPreview: 'Vista previa',
  colUse: 'Cuándo usarlo',
  tokensHint: 'Los valores se leen de los tokens --mo-*, la única fuente: cualquier cambio en el tema se refleja aquí. Cada punto recorre la pista con la duración y la curva de su token.',
  tokenOutUse: 'Entradas y respuestas del día a día: arrancan rápido y frenan con suavidad.',
  tokenOutSpringUse: 'Algo que aparece o se asienta y puede rebotar un poco: avisos, tooltips, acordeones.',
  tokenInOutUse: 'Movimientos largos de un punto a otro: conectores y desplazamientos.',
  tokenInOutSpringUse: 'Los mismos movimientos largos con un rebote final, para momentos que merecen énfasis.',
  tokenExitUse: 'Todo lo que se cierra o se va: más corto y sin rebote, para no estorbar.',
  tokenFoldUse: 'Un bloque que pliega su altura al ocultarse (Reveal).',
  tokenGrowUse: 'Elementos que crecen con un pequeño rebote, como los árboles de la maqueta.',
  tokenShrinkUse: 'El camino de vuelta de ese crecimiento: breve y sin rebote.',
  tokenPressUse: 'Respuesta al pulsar: casi instantánea a propósito.',
  tokenSpinUse: 'Una vuelta del indicador de carga.',
  controlsHint: 'Pase el cursor, pulse y use «Repetir» para ver de nuevo cada movimiento. Todo son componentes reales del sistema.',
  overlaysHint: 'Cada superficie entra con su curva y sale con la de salida, más corta. Ábralas y ciérrelas para verlo.',
  contentHint: 'Movimientos de contenido: bloques que crecen, escalas que salen y pasos que avanzan.',
  demoButtonTitle: 'Botón: respuesta al pasar y al pulsar',
  demoButtonText: 'Al pasar el cursor, el fondo y la sombra cambian con la curva estándar. Al pulsar, el botón se encoge casi al instante (--mo-dur-press) para que la respuesta se sienta inmediata, y recupera su tamaño con un rebote suave al soltar.',
  demoSelectionTitle: 'Casilla, radio e interruptor',
  demoSelectionText: 'La marca de la casilla se dibuja, el punto del radio crece con rebote y el pulsador del interruptor se desliza. Al pulsar se hunden un poco y recuperan con el resorte. El color cambia con la curva estándar.',
  demoCopyTitle: 'Copiar un código',
  demoCopyText: 'Al copiar, la etiqueta cambia a «Copiado» con una transición breve y vuelve sola pasado un momento. Así se confirma la acción sin un aviso aparte.',
  demoNumberTitle: 'Cifra animada',
  demoNumberText: 'La cifra cuenta desde el valor anterior hasta el nuevo en lugar de saltar, para que se note qué ha cambiado. Con movimiento reducido salta directamente.',
  demoAccordionTitle: 'Acordeón',
  demoAccordionText: 'El panel se despliega con el resorte y se pliega con la curva de salida, más corta; el chevron gira a la vez.',
  demoDialogTitle: 'Diálogo',
  demoDialogText: 'Se abre con un fundido y un ligero escalado. Al cerrarse reproduce una salida de unos 300 ms antes de desaparecer y, mientras sale, ignora los clics.',
  demoDrawerTitle: 'Panel lateral',
  demoDrawerText: 'El panel entra deslizándose sobre el resorte y, al cerrarse, sale con la curva de salida. El fondo se oscurece y se aclara con él.',
  demoSelectTitle: 'Desplegable',
  demoSelectText: 'La lista se abre con el chevron girando y sale con la curva de salida al cerrarse.',
  demoMenuTitle: 'Menú',
  demoMenuText: 'El panel se despliega desde su disparador y los elementos aparecen en cascada, con un pequeño retardo entre ellos. Al cerrar, sale con la curva de salida.',
  demoToastTitle: 'Aviso',
  demoToastText: 'El aviso entra con un resorte y se va con la curva de salida; el que lo muestra decide cuánto dura.',
  demoTooltipTitle: 'Tooltip',
  demoTooltipText: 'Aparece con un pop de resorte y un leve desenfoque que se aclara; se va con la salida.',
  demoPopoverTitle: 'Popover',
  demoPopoverText: 'El panel se abre desde su disparador con un escalado sobre el resorte y se cierra con la curva de salida.',
  demoRevealTitle: 'Reveal',
  demoRevealText: 'El bloque crece desde cero con desenfoque y caída sobre el resorte y se pliega con las curvas de salida. Aquí tres bloques entran uno tras otro (la cascada la marca la página, 140 ms entre ellos).',
  demoEnergyTitle: 'Escala energética',
  demoEnergyText: 'Al salir, cada letra crece un poco y se encoge desenfocándose, en cascada desde el extremo. Al volver a mostrarse, aparece de nuevo.',
  demoStepperTitle: 'Stepper',
  demoStepperText: 'Al avanzar, el conector se rellena, el número del paso anterior se convierte en check y el nuevo paso activo se resalta con un halo.',
  revealItemA: 'Medidas elegidas',
  revealItemB: 'Presupuesto',
  revealItemC: 'Financiación',
  dialogTitle: 'Guardar la simulación',
  dialogBody: 'Se guardará con el código de referencia para que pueda recuperarla más tarde.',
  drawerTitle: 'Filtros',
  drawerBody: 'Elija los criterios y aplique el filtro.',
  toastMessage: 'Simulación guardada',
  tooltipText: 'Cuota mensual estimada, sin seguros',
  popoverTitle: 'Subvención estimada',
  popoverBody: 'Hasta el 40 % del coste en rehabilitación integral.',
  openLabel: 'Abrir',
  showLabel: 'Mostrar',
  reducedTitle: 'Qué ocurre con «reducir movimiento»',
  reducedIntro: 'Cuando el sistema operativo pide reducir el movimiento, los componentes dejan de moverse: se quitan los desplazamientos, escalados y desenfoques y los cambios pasan a ser instantáneos. El contenido, los estados y el color no cambian: solo desaparece el movimiento.',
  reduced1: 'Entradas y salidas (diálogos, paneles, avisos, tooltips): aparecen y desaparecen al instante.',
  reduced2: 'Despliegues (acordeón, Reveal): el contenido se muestra u oculta sin animar la altura.',
  reduced3: 'Cifras y escalas energéticas: muestran el valor final sin contar ni animar.',
  reduced4: 'Estados y colores: se mantienen igual; solo se quita el movimiento.',
  reducedSwitch: 'Forzar movimiento reducido en estas demos',
  reducedNote: 'El interruptor pone a cero las duraciones de los tokens dentro de esta página. Las animaciones que lanza el código y leen el token global del documento no se ven afectadas; para probarlas, active «reducir movimiento» en el sistema operativo.',
  reducedDemoTitle: 'Las mismas demos, con y sin movimiento',
};

const EN: MotionCopy = {
  tokensCaption: 'Motion tokens: duration, curve, preview and use',
  colToken: 'Token',
  colDuration: 'Duration',
  colEasing: 'Easing',
  colPreview: 'Preview',
  colUse: 'When to use it',
  tokensHint: 'The values are read from the --mo-* tokens, the single source: any change in the theme shows up here. Each dot crosses its track with its token’s duration and curve.',
  tokenOutUse: 'Everyday entrances and responses: quick off the mark, with a soft landing.',
  tokenOutSpringUse: 'Something that appears or settles and may overshoot a little: notices, tooltips, accordions.',
  tokenInOutUse: 'Longer moves from one point to another: connectors and slides.',
  tokenInOutSpringUse: 'The same long moves with a final overshoot, for moments that deserve emphasis.',
  tokenExitUse: 'Everything that closes or leaves: shorter and with no overshoot, so it never gets in the way.',
  tokenFoldUse: 'A block folding its height as it hides (Reveal).',
  tokenGrowUse: 'Things that grow with a small overshoot, like the trees on the property model.',
  tokenShrinkUse: 'The way back from that growth: brief and with no overshoot.',
  tokenPressUse: 'Press feedback: almost instant on purpose.',
  tokenSpinUse: 'One turn of the loading spinner.',
  controlsHint: 'Hover, press and use “Replay” to see each motion again. Everything here is a real component of the system.',
  overlaysHint: 'Each surface enters on its own curve and leaves on the shorter exit curve. Open and close them to see it.',
  contentHint: 'Content motion: blocks that grow, scales that leave and steps that advance.',
  demoButtonTitle: 'Button: hover and press response',
  demoButtonText: 'On hover, the fill and shadow change on the standard curve. On press the button shrinks almost instantly (--mo-dur-press) so the response feels immediate, then springs back when released.',
  demoSelectionTitle: 'Checkbox, radio and toggle',
  demoSelectionText: 'The checkbox tick draws itself, the radio dot grows with a small bounce and the toggle thumb slides. On press they squish slightly and spring back. The colour changes on the standard curve.',
  demoCopyTitle: 'Copying a code',
  demoCopyText: 'On copy the label swaps to “Copied” with a short transition and returns by itself after a moment. The action is confirmed without a separate notice.',
  demoNumberTitle: 'Animated number',
  demoNumberText: 'The figure counts from the previous value to the new one instead of jumping, so what changed is noticeable. With reduced motion it jumps straight there.',
  demoAccordionTitle: 'Accordion',
  demoAccordionText: 'The panel unfolds on the spring and folds on the shorter exit curve; the chevron turns at the same time.',
  demoDialogTitle: 'Dialog',
  demoDialogText: 'It opens with a fade and a slight scale. On close it plays an exit of about 300 ms before leaving, and ignores clicks while it goes.',
  demoDrawerTitle: 'Drawer',
  demoDrawerText: 'The panel slides in on the spring and leaves on the exit curve when closed. The backdrop darkens and lightens with it.',
  demoSelectTitle: 'Select',
  demoSelectText: 'The list opens with the chevron turning and leaves on the exit curve when closed.',
  demoMenuTitle: 'Menu',
  demoMenuText: 'The panel unfolds from its trigger and the items appear in a cascade, each a little after the last. On close it leaves on the exit curve.',
  demoToastTitle: 'Toast',
  demoToastText: 'The notice enters on a spring and leaves on the exit curve; whoever shows it decides how long it stays.',
  demoTooltipTitle: 'Tooltip',
  demoTooltipText: 'It appears with a spring pop and a slight blur that clears; it leaves on the exit.',
  demoPopoverTitle: 'Popover',
  demoPopoverText: 'The panel opens from its trigger with a scale on the spring and closes on the exit curve.',
  demoRevealTitle: 'Reveal',
  demoRevealText: 'The block grows from zero with blur and a drop on the spring and folds on the exit curves. Here three blocks enter one after another (the page sets the cascade, 140 ms apart).',
  demoEnergyTitle: 'Energy scale',
  demoEnergyText: 'On leaving, each letter grows slightly and then shrinks and blurs away, in a cascade from the far end. When shown again it appears afresh.',
  demoStepperTitle: 'Stepper',
  demoStepperText: 'On advance, the connector fills, the number of the previous step turns into a check and the new current step is highlighted with a glow ring.',
  revealItemA: 'Chosen measures',
  revealItemB: 'Quote',
  revealItemC: 'Financing',
  dialogTitle: 'Save the simulation',
  dialogBody: 'It will be saved with a reference code so you can recover it later.',
  drawerTitle: 'Filters',
  drawerBody: 'Choose the criteria and apply the filter.',
  toastMessage: 'Simulation saved',
  tooltipText: 'Estimated monthly instalment, excluding insurance',
  popoverTitle: 'Estimated grant',
  popoverBody: 'Up to 40 % of the cost of a full renovation.',
  openLabel: 'Open',
  showLabel: 'Show',
  reducedTitle: 'What happens with “reduce motion”',
  reducedIntro: 'When the operating system asks for reduced motion, components stop moving: slides, scales and blurs are dropped and changes become instant. Content, states and colour do not change: only the motion goes away.',
  reduced1: 'Entrances and exits (dialogs, panels, notices, tooltips): they appear and disappear at once.',
  reduced2: 'Unfolding (accordion, Reveal): content shows or hides without animating the height.',
  reduced3: 'Figures and energy scales: they show the final value without counting or animating.',
  reduced4: 'States and colours: they stay as they are; only the motion is removed.',
  reducedSwitch: 'Force reduced motion in these demos',
  reducedNote: 'The switch zeroes the token durations inside this page. Animations started from code that read the document-level token are not affected; to test those, turn on “reduce motion” in the operating system.',
  reducedDemoTitle: 'The same demos, with and without motion',
};

export const MOTION_COPY: Record<Lang, MotionCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
