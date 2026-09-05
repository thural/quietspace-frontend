/**
 * File size unit enumeration.
 */
export const FileSizeUnit = Object.freeze({
  B: "B",
  KB: "KB",
  MB: "MB",
  GB: "GB",
  TB: "TB",
});

/**
 * Retrieves the first three words from a given string.
 * @param {string} str - The input string
 * @returns {string} The first three words or the entire trimmed string
 */
export function getFirstThreeWords(str) {
  if (!str.trim() || str.split(/\s+/).length <= 3) {
    return str.trim();
  }
  return str.split(/\s+/, 3).join(" ");
}

/**
 * Truncates a string to a maximum length
 * @param {string} str - The string to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} [suffix="..."] - Suffix to append
 * @returns {string} The truncated string
 */
export function truncate(str, maxLength, suffix = "...") {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Truncates a string to a maximum number of words
 * @param {string} str - The string to truncate
 * @param {number} maxWords - Maximum number of words
 * @param {string} [suffix="..."] - Suffix to append
 * @returns {string} The truncated string
 */
export function truncateWords(str, maxWords, suffix = "...") {
  const words = str.trim().split(/\s+/);
  if (words.length <= maxWords) return str;
  return words.slice(0, maxWords).join(" ") + suffix;
}

/**
 * Formats a file size from bytes to a human-readable string.
 * @param {number} fileSizeInBytes - The file size in bytes
 * @returns {string} The formatted file size string
 */
export function formatFileSize(fileSizeInBytes) {
  const units = [FileSizeUnit.B, FileSizeUnit.KB, FileSizeUnit.MB, FileSizeUnit.GB, FileSizeUnit.TB];
  let size = fileSizeInBytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(2)} ${units[unitIndex]}`;
}