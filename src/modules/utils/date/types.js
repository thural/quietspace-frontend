/**
 * @typedef {Object} DateUtils
 * @property {function(string|Date, string=): string} format
 * @property {function(string|Date): string} formatRelative
 * @property {function(string|Date): string} formatTimeAgo
 * @property {function(string): Date} parseISO
 * @property {function(number|string): Date} parseTimestamp
 * @property {function(string|Date): boolean} isDateExpired
 * @property {function(number=): string} getOffsetDateTime
 * @property {function(Date, Date): number} diffInDays
 * @property {function(Date, number): Date} addDays
 * @property {function(Date): boolean} isToday
 * @property {function(Date): boolean} isYesterday
 * @property {function(Object=): DateUtils} createMock
 */