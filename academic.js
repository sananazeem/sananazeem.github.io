(() => {
  'use strict';

  const CV_PDF_PATH = 'assets/docs/SananCV.pdf';
  const PDF_SLIDE_DECK_URL = '';
  void PDF_SLIDE_DECK_URL;

  const stylesheetPath = document.querySelector('link[rel="stylesheet"][href$="academic.css"]')?.getAttribute('href') || 'academic.css';
  const sitePrefix = stylesheetPath.slice(0, stylesheetPath.lastIndexOf('/') + 1);
  const cvUrl = `${sitePrefix}${CV_PDF_PATH}`;
  document.querySelectorAll('a[href^="mailto:asnanazeem131@gmail.com?subject=Request%20for%20CV"]').forEach((link) => {
    link.href = cvUrl;
    link.setAttribute('download', 'SananCV.pdf');
    link.textContent = link.classList.contains('button') ? 'Download CV (PDF)' : 'CV';
  });

  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('msa-theme') || 'light'; } catch { /* Storage can be disabled. */ }
  root.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';

  toggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('msa-theme', root.dataset.theme); } catch { /* Theme still works for this page view. */ }
    toggle.setAttribute('aria-label', `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'dark'} theme`);
  });

  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('.primary-nav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = nav?.classList.toggle('is-open') ?? false;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));
})();
