/**
 * Escapes HTML special characters to prevent XSS attacks.
 * Must be used on ALL user-provided content before inserting into innerHTML.
 *
 * @param {*} str - The value to escape
 * @returns {string} The escaped string safe for HTML insertion
 */
export function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  const map = { '&': '&', '<': '<', '>': '>', '"': '"', "'": "'" };
  return str.replace(/[&<>"']/g, (c) => map[c]);
}

/**
 * Unescapes HTML entities back to characters
 * @param {string} str - The string to unescape
 * @returns {string} The unescaped string
 */
export function unescapeHtml(str) {
  if (typeof str !== 'string') return '';
  const map = { '&': '&', '<': '<', '>': '>', '"': '"', "'": "'" };
  return str.replace(/&|<|>|"|'/g, (entity) => map[entity]);
}