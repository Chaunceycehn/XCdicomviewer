const debugMode = !!(process.env.NODE_ENV !== 'production' && process.env.REACT_APP_I18N_DEBUG);

const detectionOptions = {
  // order and from where user language should be detected
  // 中文产品：只看 URL 参数与用户已保存的偏好；不读 navigator/htmlTag，
  // 这样首次访问无偏好时回落到 fallbackLng(zh)，默认中文，用户可手动切英文（存 localStorage）
  order: ['querystring', 'cookie', 'localStorage'],

  // keys or params to lookup language from
  lookupQuerystring: 'lng',
  lookupCookie: 'i18next',
  lookupLocalStorage: 'i18nextLng',
  lookupFromPathIndex: 0,
  lookupFromSubdomainIndex: 0,

  // cache user language on
  caches: ['localStorage', 'cookie'],
  excludeCacheFor: ['cimode'], // languages to not persist (cookie, localStorage)

  // languages to preload, in addition to fallbackLng
  preload: ['en-US', 'zh'],

  // supported languages (zh = Chinese Simplified for our product)
  supportedLngs: ['en-US', 'zh'],

  // optional htmlTag with lang attribute, the default is:
  htmlTag: document.documentElement,
};

export { debugMode, detectionOptions };
