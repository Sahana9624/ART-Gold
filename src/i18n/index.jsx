import { createContext, useContext, useEffect, useState } from 'react';
import tamil from './ta.js';

const STORAGE_KEY = 'art-gold-language';
const TEXT = { ta: tamil };

/* Stops a line from breaking inside "Gold-ஐ", a phone number, or just before a postal code. */
const keepTogether = (text) =>
  text.replace(/-(?=[\u0B80-\u0BFF])/g, '-\u2060').replace('+91 99448 54552', '+91\u00a099448\u00a054552').replace(/ – (?=\d{6})/g, '\u00a0–\u00a0');

/* Looks up the Tamil for an English text; {names} are filled from `values`, which are translated too. */
function translate(language, text, values) {
  const found = language === 'ta' ? keepTogether(TEXT.ta[text] ?? text) : text;
  if (!values) return found;
  return found.replace(/\{(\w+)\}/g, (whole, name) => (name in values ? translate(language, String(values[name])) : whole));
}

function savedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en'; // storage can be blocked in private windows
  }
}

const LanguageContext = createContext({ language: 'en', setLanguage: () => {} });
export const useLanguage = () => useContext(LanguageContext);

/* For text in attributes: const t = useT(); <img alt={t('...')} /> */
export function useT() {
  const { language } = useLanguage();
  return (text, values) => translate(language, text, values);
}

/* For text on the page: <T>Contact Us</T>, or with a value <T phone={PHONE}>{'Call {phone}'}</T>.
   Anything that is not plain text passes through unchanged. */
export function T({ children, ...values }) {
  const t = useT();
  return typeof children === 'string' ? t(children, values) : children;
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const initial = savedLanguage();
    document.documentElement.lang = initial; // before the first paint, so the right fonts are used
    return initial;
  });
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translate(language, 'ART Gold — Sell your gold, we come to your doorstep');
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch { /* the choice then lasts until the page is closed */ }
  }, [language]);
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
