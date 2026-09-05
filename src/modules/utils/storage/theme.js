import { STORAGE_KEYS } from './keys.js';

/**
 * Retrieves the local theme mode from local storage.
 * @returns {boolean} Whether dark mode is enabled
 */
export function getLocalThemeMode() {
  const localData = localStorage.getItem(STORAGE_KEYS.THEME);
  return (localData === null || localData === "false") ? false : true;
}

/**
 * Sets the local theme mode in local storage.
 * @param {boolean} isDarkTheme - Whether dark mode is enabled
 */
export function setLocalThemeMode(isDarkTheme) {
  localStorage.setItem(STORAGE_KEYS.THEME, String(isDarkTheme));
}