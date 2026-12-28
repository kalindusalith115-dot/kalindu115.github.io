'use strict';

// Every section is present in the HTML and readable without JavaScript.
const root = document.documentElement;
const pages = [...document.querySelectorAll('.page')];
const navigation = [...document.querySelectorAll('nav .links a')];
const main = document.querySelector('main');
const baseTitle = document.title;
const themeButton = document.querySelector('.theme');

function applyTheme(theme) {
  root.dataset.theme = theme;
  const label = theme === 'light' ? 'Use dark theme' : 'Use light theme';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
  document.querySelector('meta[name="theme-color"]').content =
    theme === 'light' ? '#f2f3f5' : '#111214';
}

try {
  applyTheme(localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark');
} catch {
  applyTheme('dark');
}
themeButton.addEventListener('click', () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try {
    localStorage.setItem('portfolio-theme', root.dataset.theme);
  } catch { /* Browsers may restrict storage for local files. */ }
});

const filterButtons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-kind]');
function filterProjects(category, announce = true) {
  let total = 0;
  for (const project of projects) {
    project.hidden = category !== 'all' && project.dataset.kind !== category;
    if (!project.hidden) total += 1;
  }
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(category === button.dataset.filter));
  }
  if (announce) {
    document.getElementById('count').textContent = total + ' projects shown';
  }
}
for (const button of filterButtons) {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
}

// Hash links also reach individual publications, studies and project details.
function navigate(moveFocus = true) {
  const destination = document.getElementById(location.hash.slice(1));
  const page = destination?.closest('.page') || pages[0];
  for (const section of pages) section.hidden = section !== page;
  for (const link of navigation) {
    if (link.hash === '#' + page.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = page === pages[0] ? baseTitle :
    page.querySelector('h2').textContent + ' | Kalindu Tennakoon';
  if (page.id === 'projects') filterProjects('all', false);
  const target = destination && destination !== page && page.contains(destination) ? destination : null;
  if (target?.matches('details')) target.open = true;
  if (moveFocus) {
    const focus = target || page.querySelector('h2');
    focus.tabIndex = -1;
    focus.focus({preventScroll: true});
  }
  if (target) target.scrollIntoView({block: 'start'});
  else window.scrollTo(0, 0);
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', () => navigate());
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || event.button !== 0) return;
  if (link.hash === '#main') {
    event.preventDefault();
    main.focus({preventScroll: true});
    window.scrollTo(0, 0);
  } else if (link.hash === location.hash) {
    event.preventDefault();
    navigate();
  }
});
root.classList.add('js');
navigate(false);

const address = document.querySelector('#address span');
const feedback = document.getElementById('copy-status');
let feedbackTimer;
document.getElementById('copy').addEventListener('click', async () => {
  clearTimeout(feedbackTimer);
  try {
    await navigator.clipboard.writeText(address.textContent);
    feedback.textContent = 'Email address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = 'Address selected. Use your device’s Copy command.';
  }
  feedbackTimer = setTimeout(() => { feedback.textContent = ''; }, 4500);
});
