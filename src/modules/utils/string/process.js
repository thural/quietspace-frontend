/**
 * Parses a number and formats it based on its size.
 * @param {number} number - The number to format
 * @returns {string} The formatted number string
 */
export function parseCount(number) {
  if (number < 1000) {
    return number.toString();
  } else if (number < 1_000_000) {
    return (number / 1000).toFixed(1).replace(/\.0$/, '') + "K";
  } else if (number < 1_000_000_000) {
    return (number / 1_000_000).toFixed(1).replace(/\.0$/, '') + "M";
  } else if (number < 1_000_000_000_000) {
    if (number >= 999_950_000_000) {
      return "1T";
    }
    return (number / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + "B";
  } else {
    return (number / 1_000_000_000_000).toFixed(1).replace(/\.0$/, '') + "T";
  }
}

/**
 * Converts the first character of a string to uppercase.
 * @param {string} name - The input string
 * @returns {string|undefined} The first character uppercased, or undefined if empty
 */
export function toUpperFirstChar(name) {
  return name ? name.charAt(0).toUpperCase() : undefined;
}

/**
 * Processes text to determine if it indicates a shared post.
 * @param {string} text - The input text
 * @returns {string} "shared a post" if text starts with "##MP##", otherwise the original text
 */
export function processRecentText(text) {
  return text.startsWith("##MP##") ? "shared a post" : text;
}

/**
 * Extracts a unique identifier from a specific formatted string.
 * @param {string} text - The text containing the ID
 * @returns {string} The extracted ID or empty string if not found
 */
export function extractId(text) {
  const idStart = text.indexOf('##MP## ') + 7;
  if (idStart === 6) return "";
  const idEnd = idStart + 36;
  const id = text.substring(idStart, idEnd).trim();
  return id.length === 36 ? id : "";
}