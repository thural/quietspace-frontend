/**
 * Escapes HTML special characters to prevent XSS attacks.
 * Must be used on ALL user-provided content before inserting into innerHTML.
 *
 * @param {*} str - The value to escape
 * @returns {string} The escaped string safe for HTML insertion
 */
export function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return str.replace(/[&<>"']/g, (c) => map[c]);
}
