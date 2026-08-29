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
export const getFirstThreeWords = (str) => {
    if (!str.trim() || str.split(/\s+/).length <= 3) {
        return str.trim();
    }

    return str.split(/\s+/, 3).join(" ");
};

/**
 * Parses a number and formats it based on its size.
 * @param {number} number - The number to format
 * @returns {string} The formatted number string
 */
export const parseCount = (number) => {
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
};

/**
 * Converts the first character of a string to uppercase.
 * @param {string} name - The input string
 * @returns {string|undefined} The first character uppercased, or undefined if empty
 */
export const toUpperFirstChar = (name) => {
    return name ? name.charAt(0).toUpperCase() : undefined;
};

/**
 * Processes text to determine if it indicates a shared post.
 * @param {string} text - The input text
 * @returns {string} "shared a post" if text starts with "##MP##", otherwise the original text
 */
export const processRecentText = (text) =>
    text.startsWith("##MP##") ? "shared a post" : text;

/**
 * Extracts a unique identifier from a specific formatted string.
 * @param {string} text - The text containing the ID
 * @returns {string} The extracted ID or empty string if not found
 */
export const extractId = (text) => {
    const idStart = text.indexOf('##MP## ') + 7;
    if (idStart === 6) return "";
    const idEnd = idStart + 36;
    const id = text.substring(idStart, idEnd).trim();
    return id.length === 36 ? id : "";
};

/**
 * Formats a file size from bytes to a human-readable string.
 * @param {number} fileSizeInBytes - The file size in bytes
 * @returns {string} The formatted file size string
 */
export const formatFileSize = (fileSizeInBytes) => {
    const units = [FileSizeUnit.B, FileSizeUnit.KB, FileSizeUnit.MB, FileSizeUnit.GB, FileSizeUnit.TB];
    let size = fileSizeInBytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }

    return `${size.toFixed(2)} ${units[unitIndex]}`;
};
