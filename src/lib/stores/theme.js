import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

// The actual colors and fonts for each theme live in src/app.css
// (look for `html.theme-<key>`). This file only picks which class is on <html>.
// `preview` is used by the theme picker swatches.
export const THEMES = {
  backstage: {
    name: 'Backstage',
    description: 'Lights down, amp on',
    isDark: true,
    preview: { background: '#0E0F0C', accent: '#C8F548', text: '#ECEEE6' }
  },
  'backstage-light': {
    name: 'Soundcheck',
    description: 'Backstage, house lights up',
    isDark: false,
    preview: { background: '#F2F1EA', accent: '#C8F548', text: '#121410' }
  },
  'retro-terminal': {
    name: 'Retro Terminal',
    description: '80s hacker aesthetic',
    isDark: true,
    preview: { background: '#0D0208', accent: '#33FF33', text: '#33FF33' }
  }
};

const DEFAULT_THEME = 'backstage';
const LIGHT_THEME = 'backstage-light';
export const STORAGE_KEY = 'portfolio-theme';

function getInitialTheme() {
  if (!browser) return DEFAULT_THEME;

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && THEMES[stored]) return stored;

  // Dark is the signature look; only go light if the visitor's system asks for it
  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) return LIGHT_THEME;

  return DEFAULT_THEME;
}

export const theme = writable(getInitialTheme());

export const currentTheme = derived(theme, ($theme) => THEMES[$theme] || THEMES[DEFAULT_THEME]);

export const isDarkTheme = derived(theme, ($theme) => (THEMES[$theme] ?? THEMES[DEFAULT_THEME]).isDark);

function applyTheme(themeKey) {
  if (!browser) return;

  const config = THEMES[themeKey];
  if (!config) return;

  const root = document.documentElement;
  Object.keys(THEMES).forEach((t) => root.classList.remove(`theme-${t}`));
  root.classList.remove('dark', 'light');
  root.classList.add(`theme-${themeKey}`, config.isDark ? 'dark' : 'light');

  // Older versions of the site set colors inline; clear them so the CSS wins
  root.removeAttribute('style');

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', config.preview.background);

  localStorage.setItem(STORAGE_KEY, themeKey);
}

theme.subscribe(applyTheme);

export function setTheme(newTheme) {
  if (THEMES[newTheme]) theme.set(newTheme);
}

export function cycleTheme() {
  const keys = Object.keys(THEMES);
  theme.update((current) => keys[(keys.indexOf(current) + 1) % keys.length]);
}

// Switch between the dark and light Backstage looks
export function toggleDarkMode() {
  theme.update((current) => (current === DEFAULT_THEME ? LIGHT_THEME : DEFAULT_THEME));
}
