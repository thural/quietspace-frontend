/**
 * Formats photo data into a base64 encoded string for display.
 * @param {string} type - The MIME type (e.g., "image/png")
 * @param {string} data - The base64 encoded data
 * @returns {string} The formatted data URL
 */
export function formatPhotoData(type, data) {
  return `data:${type};base64,${data}`;
}