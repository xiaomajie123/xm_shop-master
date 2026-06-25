/**
 * i18n Utility
 * Lightweight internationalization for Cloudflare Workers
 * Supports: URL param (?lang=zh), Cookie, Accept-Language header
 */

import { en } from '../locales/en';
import { zh } from '../locales/zh';

const translations = { en, zh };
const defaultLang = 'zh';
const supportedLangs = ['en', 'zh'];

/**
 * Get translation value by dot-notation key
 * Supports {{variable}} interpolation
 */
export function t(key, lang, params = {}) {
  const locale = translations[lang] || translations[defaultLang];
  const keys = key.split('.');
  let value = locale;

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      // Fallback to default language
      value = translations[defaultLang];
      for (const k2 of keys) {
        if (value && typeof value === 'object' && k2 in value) {
          value = value[k2];
        } else {
          return key; // Return key itself if not found
        }
      }
      break;
    }
  }

  if (typeof value !== 'string') return key;

  // Handle {{variable}} interpolation
  return value.replace(/\{\{(\w+)\}\}/g, (_, varName) => {
    return params[varName] !== undefined ? params[varName] : `{{${varName}}}`;
  });
}

/**
 * Detect language from request
 * Priority: URL param > Cookie > Accept-Language header > default
 */
export function detectLanguage(request) {
  const url = new URL(request.url);

  // 1. Check URL query param ?lang=zh
  const urlLang = url.searchParams.get('lang');
  if (urlLang && supportedLangs.includes(urlLang)) {
    return urlLang;
  }

  // 2. Check Cookie
  const cookieHeader = request.headers.get('Cookie') || '';
  const langMatch = cookieHeader.match(/lang=(\w+)/);
  if (langMatch && supportedLangs.includes(langMatch[1])) {
    return langMatch[1];
  }

  // 3. Check Accept-Language header
  const acceptLang = request.headers.get('Accept-Language') || '';
  if (acceptLang.includes('zh')) return 'zh';
  if (acceptLang.includes('en')) return 'en';

  // 4. Default
  return defaultLang;
}

/**
 * Get all translations as a flat JSON object for client-side use
 */
export function getClientTranslations(lang) {
  const locale = translations[lang] || translations[defaultLang];

  function flatten(obj, prefix = '') {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      const newKey = prefix ? `${prefix}.${key}` : key;
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        Object.assign(result, flatten(value, newKey));
      } else {
        result[newKey] = value;
      }
    }
    return result;
  }

  return flatten(locale);
}

/**
 * Get language options for the language switcher
 */
export function getLanguageMeta(lang) {
  return {
    current: lang,
    isZh: lang === 'zh',
    isEn: lang === 'en',
    opposite: lang === 'zh' ? 'en' : 'zh',
    oppositeLabel: lang === 'zh' ? 'English' : '中文',
  };
}
