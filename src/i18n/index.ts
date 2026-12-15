import { en } from './en';
import { ru } from './ru';
import { ja } from './ja';
import type { Lang, SiteData, Quest } from './en';

export const dicts: Record<Lang, SiteData> = { en, ru, ja };
export type { Lang, SiteData, Quest };
