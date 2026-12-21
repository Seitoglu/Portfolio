/* script.js - превключване на езика и малки помощни функции */

const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'portfolio-lang';

const langButton = document.querySelector('.lang-switch');

/* Атрибути, които превеждаме: [data атрибут, истински атрибут] */
const attributeMap = [
  ['data-i18n-alt', 'alt'],
  ['data-i18n-aria-label', 'aria-label']
];

/* Взима запазения език или връща езика по подразбиране */
function getSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && translations[saved] ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

/* Прилага даден език върху цялата страница */
function setLanguage(lang) {
  const dictionary = translations[lang];

  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const text = dictionary[element.dataset.i18n];
    if (text !== undefined) {
      element.textContent = text;
    }
  });

  attributeMap.forEach(([dataAttr, realAttr]) => {
    document.querySelectorAll(`[${dataAttr}]`).forEach((element) => {
      const text = dictionary[element.getAttribute(dataAttr)];
      if (text !== undefined) {
        element.setAttribute(realAttr, text);
      }
    });
  });

  /* Бутонът показва езика, НА КОЙТО ще превключи */
  langButton.textContent = lang === 'en' ? 'BG' : 'EN';

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ако хранилището е недостъпно, продължаваме без запазване */
  }
}

/* Клик на бутона: сменя на другия език */
langButton.addEventListener('click', () => {
  const current = document.documentElement.lang;
  setLanguage(current === 'en' ? 'bg' : 'en');
});

/* Начално зареждане */
setLanguage(getSavedLang());

/* Автоматична година във футъра */
const yearElement = document.querySelector('.js-year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}