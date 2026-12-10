import { en, type UiStrings } from './en';

const dictionaries: Record<'en', UiStrings> = { en };

/** UI strings for a locale. Only English exists today. */
export function ui(locale: 'en' = 'en'): UiStrings {
  return dictionaries[locale];
}
