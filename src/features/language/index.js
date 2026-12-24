const STORAGE_KEY = 'obf-minify-build-language';

function remembered() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function remember(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice then lasts until the page is closed.
  }
}

/** Translates the page and tells the other features when the language changes. */
export function createLanguage({ select, onChange }) {
  const supported = [...select.options].map(option => option.value);
  let texts = {};

  async function apply(language) {
    const url = new URL(`./locales/${language}.json`, import.meta.url);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url.pathname}: HTTP ${response.status}`);
    texts = await response.json();

    document.documentElement.lang = language;
    select.value = language;
    for (const element of document.querySelectorAll('[data-i18n]')) {
      // The texts are part of the project and may contain <code> and <b>.
      element.innerHTML = texts[element.dataset.i18n];
    }
    onChange(language);
  }

  select.addEventListener('change', async () => {
    remember(select.value);
    await apply(select.value);
  });

  return {
    translate: key => texts[key] ?? '',
    start() {
      const wanted = [
        new URLSearchParams(location.search).get('lang'),
        remembered(),
        ...navigator.languages.map(value => value.split('-')[0]),
      ];
      return apply(wanted.find(value => supported.includes(value)) ?? 'en');
    },
  };
}
