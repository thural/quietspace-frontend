/**
 * Retrieves the local theme mode from local storage.
 * @returns {boolean} Whether dark mode is enabled
 */
export const getLocalThemeMode = () => {
    const localData = localStorage.getItem("theme");
    return (localData === null || localData === "false") ? false : true;
}

/**
 * Sets the local theme mode in local storage.
 * @param {boolean} isDarkTheme - Whether dark mode is enabled
 */
export const setLocalThemeMode = (isDarkTheme) => {
    localStorage.setItem("theme", String(isDarkTheme));
}
