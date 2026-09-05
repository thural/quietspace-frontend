import { format as formatFns } from 'date-fns';

/**
 * Checks if a given date string has expired compared to the current date.
 * @param {string|Date} date - The date to check
 * @returns {boolean} True if the date has expired
 */
export function isDateExpired(date) {
  const inputDate = typeof date === 'string' ? new Date(date) : date;
  return inputDate < new Date();
}

/**
 * Gets the current date and time adjusted by a specified offset.
 * @param {number} [offset=0] - The offset in milliseconds
 * @returns {string} The formatted offset date-time string with timezone
 */
export function getOffsetDateTime(offset = 0) {
  const offsetDateTime = offset + Date.now();
  return formatFns(offsetDateTime, "yyyy-MM-dd'T'HH:mm:ssXXX");
}

/**
 * Calculates the difference in days between two dates
 * @param {Date} date1 - The first date
 * @param {Date} date2 - The second date
 * @returns {number} The difference in days
 */
export function diffInDays(date1, date2) {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
  const diffTime = Math.abs(d2 - d1);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Adds days to a date
 * @param {Date} date - The date to add days to
 * @param {number} days - The number of days to add
 * @returns {Date} The new date with days added
 */
export function addDays(date, days) {
  const d = typeof date === 'string' ? new Date(date) : date;
  const result = new Date(d);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Checks if a date is today
 * @param {Date} date - The date to check
 * @returns {boolean} True if the date is today
 */
export function isToday(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  return d.getDate() === today.getDate() &&
         d.getMonth() === today.getMonth() &&
         d.getFullYear() === today.getFullYear();
}

/**
 * Checks if a date is yesterday
 * @param {Date} date - The date to check
 * @returns {boolean} True if the date is yesterday
 */
export function isYesterday(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return d.getDate() === yesterday.getDate() &&
         d.getMonth() === yesterday.getMonth() &&
         d.getFullYear() === yesterday.getFullYear();
}