import { ui, defaultLang, languages } from './ui';

export type Lang = keyof typeof languages;

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang in languages) return maybeLang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t<K extends keyof typeof ui.en>(key: K): (typeof ui.en)[K] {
    const table = ui[lang] ?? ui[defaultLang];
    return (table[key] ?? ui[defaultLang][key]) as (typeof ui.en)[K];
  };
}

export function localizePath(path: string, lang: Lang) {
  const normalized = path.replace(/^\/es(?=\/|$)/, '') || '/';
  if (lang === defaultLang) return normalized;
  return normalized === '/' ? '/es' : `/es${normalized}`;
}

export function switchLanguagePath(currentPath: string, nextLang: Lang) {
  const withoutLocale = currentPath.replace(/^\/es(?=\/|$)/, '') || '/';
  return localizePath(withoutLocale, nextLang);
}
