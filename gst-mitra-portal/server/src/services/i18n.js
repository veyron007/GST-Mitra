import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localeDir = path.join(__dirname, '..', 'locales');
const supportedLocales = ['en', 'hi', 'gar', 'kum'];
const cache = new Map();

function loadLocale(locale) {
  const safeLocale = supportedLocales.includes(locale) ? locale : 'en';

  if (cache.has(safeLocale)) {
    return cache.get(safeLocale);
  }

  const filePath = path.join(localeDir, `${safeLocale}.json`);
  const messages = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  cache.set(safeLocale, messages);
  return messages;
}

export function t(locale, key) {
  const messages = loadLocale(locale);
  return key.split('.').reduce((current, part) => current?.[part], messages) || key;
}

export function getTranslations(locale = 'en') {
  return loadLocale(locale);
}

export function locales() {
  return supportedLocales;
}
