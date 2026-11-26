const languageKey = 'enriqueite.portfolio.language';
const languageLinks = document.querySelectorAll('[data-language]');
for (const link of languageLinks) {
  link.addEventListener('click', () => {
    try { localStorage.setItem(languageKey, link.dataset.language); } catch {}
  });
}
if (document.documentElement.lang === 'es') {
  let preferred;
  try { preferred = localStorage.getItem(languageKey); } catch {}
  if (!preferred) {
    preferred = (navigator.languages || [navigator.language])
      .map(tag => tag.split('-')[0].toLowerCase())
      .find(lang => lang === 'es' || lang === 'en');
  }
  if (preferred === 'en') location.replace('en/index.html' + location.search + location.hash);
}
