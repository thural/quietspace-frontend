/**
 * Parses an ISO date string to a Date object
 * @param {string} dateStr - The ISO date string to parse
 * @returns {Date} The parsed Date object
 */
export function parseISO(dateStr) {
  return new Date(dateStr);
}

/**
 * Parses a timestamp (milliseconds or seconds) to a Date object
 * @param {number|string} timestamp - The timestamp to parse
 * @returns {Date} The parsed Date object
 */
export function parseTimestamp(timestamp) {
  const ts = typeof timestamp === 'string' ? parseInt(timestamp, 10) : timestamp;
  // If timestamp is in seconds (10 digits), convert to milliseconds
  return ts < 1e12 ? new Date(ts * 1000) : new Date(ts);
}