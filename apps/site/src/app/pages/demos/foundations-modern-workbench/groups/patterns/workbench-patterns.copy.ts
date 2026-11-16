import type { Lang } from '../../../../../services/language.service';

import { WORKBENCH_COMMON_COPY } from '../../foundations-modern-workbench.copy';
import type { WorkbenchCommonCopy } from '../../foundations-modern-workbench.copy';

/** Copy for the Patterns workbench page. Shared strings live in the common copy. */
export interface PatternsCopy {

}

const ES: PatternsCopy = {

};

const EN: PatternsCopy = {

};

export const PATTERNS_COPY: Record<Lang, PatternsCopy & WorkbenchCommonCopy> = {
  es: { ...WORKBENCH_COMMON_COPY.es, ...ES },
  en: { ...WORKBENCH_COMMON_COPY.en, ...EN },
};
