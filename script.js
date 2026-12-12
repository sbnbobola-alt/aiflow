const root = document.documentElement;
const languageSelect = document.querySelector('.language-select');
const themeToggle = document.querySelector('.theme-toggle');
const navToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

const englishText = [
  ['.nav a[href="#obszary"]', 'Topics'],
  ['.nav a[href="#artykuly"]', 'Articles'],
  ['.nav a[href="#misja"]', 'About ISKRA'],
  ['.nav .nav-cta', 'Contact <span>↗</span>'],
  ['.hero .eyebrow', '<span class="pulse"></span> TECHNOLOGY · DATA · INTELLIGENCE'],
  ['.hero h1', 'Ignite curiosity.<br><span>Discover what’s possible.</span>'],
  ['.hero-lead', 'Practical knowledge about Google Cloud, Big Data, MCP and AI. No noise—just examples that help you understand and create.'],
  ['.hero-actions .button-primary', 'Explore topics <span>→</span>'],
  ['.hero-actions .button-quiet', 'Read articles'],
  ['.hero-note', '<span class="spark-mini">✦</span> AI knowledge that inspires.'],
  ['.topic:nth-child(1) small', 'Architecture and services'],
  ['.topic:nth-child(2) small', 'Data and analytics'],
  ['.topic:nth-child(3) small', 'Integrations and agents'],
  ['.topic:nth-child(4) small', 'Models and automation'],
  ['.section-heading .eyebrow', 'KNOWLEDGE THAT TAKES YOU FURTHER'],
  ['.section-heading h2', 'Explore. Learn. <span>Create.</span>'],
  ['.section-heading .text-link', 'Suggest a topic <span>↗</span>'],
  ['.cards .article-card:nth-child(1) .meta', 'GOOGLE CLOUD · INTRODUCTION'],
  ['.cards .article-card:nth-child(1) h3', 'Getting started with Google Cloud'],
  ['.cards .article-card:nth-child(1) p', 'An overview of the essential concepts and services to know when you are starting out.'],
  ['.cards .article-card:nth-child(2) .meta', 'DATA ENGINEERING · BASICS'],
  ['.cards .article-card:nth-child(2) h3', 'How to think about a modern data pipeline'],
  ['.cards .article-card:nth-child(2) p', 'From data source to analytics—learn the key parts of a data flow.'],
  ['.cards .article-card:nth-child(3) .meta', 'MCP · PRACTICAL USE CASES'],
  ['.cards .article-card:nth-child(3) h3', 'MCP: connecting AI models to tools'],
  ['.cards .article-card:nth-child(3) p', 'An introduction to the protocol opening up new integration possibilities.'],
  ['.cards .article-card a', 'Read more <span>→</span>'],
  ['.demo-note', 'Example cards—replace these with your own articles before publishing.'],
  ['#misja .eyebrow', 'WHY ISKRA?'],
  ['#misja h2', 'Technology matters<br>when we <span>know how to use it.</span>'],
  ['#misja p', 'ISKRA brings together knowledge, practice and inspiration. We help people explore technology, understand how it works and turn ideas into real solutions.'],
  ['.footer p', 'AI knowledge that inspires.'],
];

const originalHtml = new Map();
for (const [selector] of englishText) {
  const elements = [...document.querySelectorAll(selector)];
  if (elements.length) originalHtml.set(selector, elements.map((element) => element.innerHTML));
}
const copyright = document.querySelector('.copyright');
if (copyright) originalHtml.set('.copyright', [copyright.innerHTML]);

let currentLanguage = 'pl';
let currentTheme = 'light';
try {
  currentLanguage = localStorage.getItem('iskra-language') || 'pl';
  currentTheme = localStorage.getItem('iskra-theme') || 'light';
} catch {
  // Both controls remain usable when browser storage is unavailable.
}
if (currentLanguage !== 'en') currentLanguage = 'pl';
if (currentTheme !== 'dark') currentTheme = 'light';

function updateThemeButton() {
  if (!themeToggle) return;
  const isDark = currentTheme === 'dark';
  const isEnglish = currentLanguage === 'en';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isEnglish
    ? (isDark ? 'Switch to light mode' : 'Switch to dark mode')
    : (isDark ? 'Włącz tryb jasny' : 'Włącz tryb ciemny'));
  themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀' : '☾';
  themeToggle.querySelector('.theme-label').textContent = isEnglish
    ? (isDark ? 'Light' : 'Dark')
    : (isDark ? 'Jasny' : 'Ciemny');
}

function applyTheme(theme) {
  currentTheme = theme;
  root.dataset.theme = theme;
  updateThemeButton();
}

function updateYear() {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
}

function applyLanguage(language) {
  currentLanguage = language;
  const isEnglish = language === 'en';
  root.lang = language;
  document.title = isEnglish
    ? 'ISKRA — technology knowledge that inspires'
    : 'ISKRA — wiedza o technologii, która inspiruje';

  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = isEnglish
    ? 'ISKRA — practical knowledge about Google Cloud, Big Data, MCP and artificial intelligence.'
    : 'ISKRA — wiedza o Google Cloud, Big Data, MCP i sztucznej inteligencji, która inspiruje.';

  for (const [selector, english] of englishText) {
    const elements = document.querySelectorAll(selector);
    const originals = originalHtml.get(selector) || [];
    elements.forEach((element, index) => {
      element.innerHTML = isEnglish ? english : originals[index];
    });
  }

  if (copyright) {
    copyright.innerHTML = isEnglish
      ? '© <span id="year"></span> ISKRA. All rights reserved.'
      : originalHtml.get('.copyright')[0];
  }

  const brand = document.querySelector('.brand');
  if (brand) brand.setAttribute('aria-label', isEnglish ? 'ISKRA — home' : 'ISKRA — strona główna');
  if (nav) nav.setAttribute('aria-label', isEnglish ? 'Main navigation' : 'Nawigacja główna');
  if (navToggle) {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-label', isEnglish
      ? (isOpen ? 'Close menu' : 'Open menu')
      : (isOpen ? 'Zamknij menu' : 'Otwórz menu'));
    navToggle.textContent = isOpen ? '×' : '☰';
  }

  const languageLabel = isEnglish ? 'Choose language' : 'Wybierz język';
  if (languageSelect) languageSelect.setAttribute('aria-label', languageLabel);
  const topicStrip = document.querySelector('.topic-strip');
  if (topicStrip) topicStrip.setAttribute('aria-label', isEnglish ? 'Topics' : 'Obszary tematyczne');
  const image = document.querySelector('.network-image-light');
  if (image) image.alt = isEnglish
    ? 'Neural network with blue violet light and a bright central spark'
    : 'Sieć neuronowa z błękitno-fioletowym światłem i jasnym rozbłyskiem';

  if (languageSelect) languageSelect.value = language;
  updateThemeButton();
  updateYear();
}

applyTheme(currentTheme);
applyLanguage(currentLanguage);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    try { localStorage.setItem('iskra-theme', nextTheme); } catch {}
  });
}

if (languageSelect) {
  languageSelect.addEventListener('change', () => {
    applyLanguage(languageSelect.value);
    try { localStorage.setItem('iskra-language', languageSelect.value); } catch {}
  });
}

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', currentLanguage === 'en'
      ? (isOpen ? 'Close menu' : 'Open menu')
      : (isOpen ? 'Zamknij menu' : 'Otwórz menu'));
    navToggle.textContent = isOpen ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', currentLanguage === 'en' ? 'Open menu' : 'Otwórz menu');
      navToggle.textContent = '☰';
    });
  });
}
