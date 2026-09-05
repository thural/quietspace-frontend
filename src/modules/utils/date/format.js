import { format as formatFns, formatRelative as formatRelativeFns, formatDistanceToNow } from 'date-fns';

/**
 * Formats a date according to the given format string
 * @param {string|Date} date - The date to format
 * @param {string} [formatStr="yyyy-MM-dd HH:mm"] - The format string (date-fns format)
 * @returns {string} The formatted date string
 */
export function format(date, formatStr = "yyyy-MM-dd HH:mm") {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatFns(d, formatStr);
}

/**
 * Formats a date relative to now (e.g., "2 hours ago", "yesterday")
 * @param {string|Date} date - The date to format
 * @returns {string} The relative date string
 */
export function formatRelative(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatRelativeFns(d, new Date());
}

/**
 * Formats a date as time ago (e.g., "5 minutes ago", "3 hours ago")
 * @param {string|Date} date - The date to format
 * @returns {string} The time ago string
 */
export function formatTimeAgo(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}