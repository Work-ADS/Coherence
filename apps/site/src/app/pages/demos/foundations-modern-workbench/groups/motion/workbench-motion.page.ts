import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { AccordionV2Component } from '@coherence/ui/accordion-v2';
import { AnimatedNumberV2Component } from '@coherence/ui/animated-number-v2';
import { ButtonV2Component } from '@coherence/ui/button-v2';
import { CheckboxV2Component } from '@coherence/ui/checkbox-v2';
import { CopyCodeV2Component } from '@coherence/ui/copy-code-v2';
import { DialogV2Component } from '@coherence/ui/dialog-v2';
import { DrawerV2Component } from '@coherence/ui/drawer-v2';
import { EnergyScaleV2Component } from '@coherence/ui/energy-scale-v2';
import { BudgetMenuComponent } from '@coherence/ui/patterns';
import type { BudgetMenuOption } from '@coherence/ui/patterns';
import { PopoverV2Component } from '@coherence/ui/popover-v2';
import { RadioGroupV2Component } from '@coherence/ui/radio-group-v2';
import { RadioV2Component } from '@coherence/ui/radio-v2';
import { RevealV2Component } from '@coherence/ui/reveal-v2';
import { SelectV2Component } from '@coherence/ui/select-v2';
import type { SelectV2Option } from '@coherence/ui/select-v2';
import { StepperComponent } from '@coherence/ui/stepper';
import type { StepperItem } from '@coherence/ui/stepper';
import { ToastV2Component } from '@coherence/ui/toast-v2';
import { ToggleV2Component } from '@coherence/ui/toggle-v2';
import { TooltipComponent } from '@coherence/ui/tooltip';

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchComponentFrameComponent } from '../../workbench-component-frame/workbench-component-frame.component';
import { injectWorkbenchSlug } from '../../workbench.catalog';
import { MOTION_COPY } from './workbench-motion.copy';
import type { MotionCopy } from './workbench-motion.copy';

/** One row of the token reference: which tokens it shows and how its dot moves. */
interface TokenDef {
  key: string;
  /** Duration token, e.g. `--mo-dur-out`. */
  dur: string;
  /** Easing token; rows with none use `fallbackEase`. */
  ease: string | null;
  /** Copy key of the "when to use" line. */
  use: keyof MotionCopy;
  /** `spin` shows a turning ring instead of a dot crossing a track. */
  kind: 'slide' | 'spin';
}

interface TokenRow extends TokenDef {
  durValue: string;
  easeValue: string;
  /** What the preview animates with: the row's own easing, or the stand-in below. */
  easeVar: string;
}

/** Easing a preview uses when its token has no curve of its own (fold folds on the exit curve, press and spin are plain). */
const FALLBACK_EASE = '--mo-ease-exit';

const TOKEN_DEFS: readonly TokenDef[] = [
  { key: 'out', dur: '--mo-dur-out', ease: '--mo-ease-out', use: 'tokenOutUse', kind: 'slide' },
  { key: 'out-spring', dur: '--mo-dur-out-spring', ease: '--mo-ease-out-spring', use: 'tokenOutSpringUse', kind: 'slide' },
  { key: 'in-out', dur: '--mo-dur-in-out', ease: '--mo-ease-in-out', use: 'tokenInOutUse', kind: 'slide' },
  { key: 'in-out-spring', dur: '--mo-dur-in-out-spring', ease: '--mo-ease-in-out-spring', use: 'tokenInOutSpringUse', kind: 'slide' },
  { key: 'exit', dur: '--mo-dur-exit', ease: '--mo-ease-exit', use: 'tokenExitUse', kind: 'slide' },
  { key: 'fold', dur: '--mo-dur-fold', ease: null, use: 'tokenFoldUse', kind: 'slide' },
  { key: 'grow', dur: '--mo-dur-grow', ease: '--mo-ease-grow', use: 'tokenGrowUse', kind: 'slide' },
  { key: 'shrink', dur: '--mo-dur-shrink', ease: '--mo-ease-shrink', use: 'tokenShrinkUse', kind: 'slide' },
  { key: 'press', dur: '--mo-dur-press', ease: null, use: 'tokenPressUse', kind: 'slide' },
  { key: 'spin', dur: '--mo-dur-spin', ease: null, use: 'tokenSpinUse', kind: 'spin' },
];

/** Delay between the blocks of the Reveal cascade. */
const CASCADE_MS = 140;
const TOAST_MS = 4000;

/**
 * Workbench — Motion.
 *
 * The client-facing explanation of the motion system, one page per topic
 * (`/workbench/motion/<topic>`): the token reference with a live curve preview
 * per token, live demos made of the real components, and what changes under
 * `prefers-reduced-motion`. The durations shown are read from the tokens, so the
 * page cannot drift from the theme.
 */
@Component({
  selector: 'site-workbench-motion-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WorkbenchComponentFrameComponent,
    AccordionV2Component,
    AnimatedNumberV2Component,
    BudgetMenuComponent,
    ButtonV2Component,
    CheckboxV2Component,
    CopyCodeV2Component,
    DialogV2Component,
    DrawerV2Component,
    EnergyScaleV2Component,
    PopoverV2Component,
    RadioGroupV2Component,
    RadioV2Component,
    RevealV2Component,
    SelectV2Component,
    StepperComponent,
    ToastV2Component,
    ToggleV2Component,
    TooltipComponent,
  ],
  templateUrl: './workbench-motion.page.html',
  styleUrls: ['./workbench-motion.page.scss'],
})
export class WorkbenchMotionPage {
  private readonly language = inject(LanguageService);
  private readonly destroyRef = inject(DestroyRef);
  // Read-only: the page's own computed style gives the effective token values.
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Every rendered string resolves through here. */
  readonly t = computed(() => MOTION_COPY[this.language.lang()]);

  /** The topic this route shows; the frame and the template render only that one. */
  readonly slug = injectWorkbenchSlug();

  // ── Tokens ───────────────────────────────────────────────────────────────
  private readonly tokenValues = signal<Record<string, { dur: string; ease: string }>>({});
  /** Replay counter per token: a new value re-creates the dot, which restarts its animation. */
  readonly runs = signal<Record<string, number>>({});

  readonly tokenRows = computed<TokenRow[]>(() => {
    const values = this.tokenValues();
    return TOKEN_DEFS.map((def) => ({
      ...def,
      durValue: values[def.key]?.dur ?? '',
      easeValue: values[def.key]?.ease ?? '',
      easeVar: `var(${def.ease ?? FALLBACK_EASE})`,
    }));
  });

  /** Replay counter of a token's preview. */
  run(key: string): number {
    return this.runs()[key] ?? 0;
  }

  replayToken(key: string): void {
    this.runs.update((map) => ({ ...map, [key]: (map[key] ?? 0) + 1 }));
  }

  // ── Controls ─────────────────────────────────────────────────────────────
  readonly selectionOn = signal(true);
  readonly radioValue = signal<string | null>('a');
  readonly numberValue = signal(1240);

  replaySelection(): void {
    const next = !this.selectionOn();
    this.selectionOn.set(next);
    this.radioValue.set(next ? 'a' : 'b');
  }

  replayNumber(): void {
    this.numberValue.set(this.numberValue() === 1240 ? 8650 : 1240);
  }

  // ── Overlays ─────────────────────────────────────────────────────────────
  readonly accordionOpen = signal(true);
  readonly dialogOpen = signal(false);
  readonly drawerOpen = signal(false);
  readonly popoverOpen = signal(false);
  readonly toastVisible = signal(false);
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly selectOptions: SelectV2Option[] = [
    { value: 'sl', label: 'Sociedad limitada' },
    { value: 'sa', label: 'Sociedad anónima' },
    { value: 'coop', label: 'Cooperativa' },
  ];

  readonly budgetOptions: BudgetMenuOption[] = [
    { value: 'afi', title: 'Con Afi', description: 'Le preparamos el presupuesto con instaladores de confianza.' },
    { value: 'own', title: 'Con mi instalador', description: 'Introduzca los importes que ya le han dado.' },
  ];

  showToast(): void {
    clearTimeout(this.toastTimer);
    this.toastVisible.set(true);
    this.toastTimer = setTimeout(() => this.toastVisible.set(false), TOAST_MS);
  }

  hideToast(): void {
    clearTimeout(this.toastTimer);
    this.toastVisible.set(false);
  }

  // ── Content ──────────────────────────────────────────────────────────────
  readonly revealOpen = signal([true, true, true]);
  readonly scaleShown = signal(true);
  private readonly scale = viewChild(EnergyScaleV2Component);

  readonly steps: StepperItem[] = [
    { label: 'Inmueble', sub: 'Dirección y tipo' },
    { label: 'Medidas', sub: 'Qué mejorar' },
    { label: 'Financiación', sub: 'Plazo y cuota' },
    { label: 'Informe', sub: 'Resultado' },
  ];
  readonly stepperCurrent = signal(2);

  /** Closes the three blocks, then opens them one after another. */
  playCascade(): void {
    this.revealOpen.set([false, false, false]);
    [0, 1, 2].forEach((index) => {
      const timer = setTimeout(
        () => this.revealOpen.update((open) => open.map((value, i) => (i === index ? true : value))),
        CASCADE_MS * (index + 2),
      );
      this.destroyRef.onDestroy(() => clearTimeout(timer));
    });
  }

  /** Plays the energy scale's exit, then shows it again. */
  async leaveScale(): Promise<void> {
    await this.scale()?.leave();
    this.scaleShown.set(false);
    const timer = setTimeout(() => this.scaleShown.set(true), 400);
    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }

  advanceStepper(): void {
    this.stepperCurrent.update((n) => (n >= this.steps.length ? 1 : n + 1));
  }

  // ── Reduced motion ───────────────────────────────────────────────────────
  /** Forces the token durations to zero inside the reduced-motion demos. */
  readonly forceReduced = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => clearTimeout(this.toastTimer));
    afterNextRender(() => {
      const style = getComputedStyle(this.host);
      const values: Record<string, { dur: string; ease: string }> = {};
      for (const def of TOKEN_DEFS) {
        const ease = def.ease ? style.getPropertyValue(def.ease).trim() : '';
        values[def.key] = {
          dur: style.getPropertyValue(def.dur).trim(),
          // The spring is a long linear() sampling: name it instead of printing it.
          ease: ease.startsWith('linear(') ? 'spring · linear()' : ease || '—',
        };
      }
      this.tokenValues.set(values);
    });
  }
}
