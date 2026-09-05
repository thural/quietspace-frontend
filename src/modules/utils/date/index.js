import { format, formatRelative, formatTimeAgo } from './format.js';
import { parseISO, parseTimestamp } from './parse.js';
import { isDateExpired, getOffsetDateTime, diffInDays, addDays, isToday, isYesterday } from './calculations.js';
import { createMockDateUtils } from './mock.js';

/** @type {import('./types.js').DateUtils} */
const DateUtils = {
  format,
  formatRelative,
  formatTimeAgo,
  parseISO,
  parseTimestamp,
  isDateExpired,
  getOffsetDateTime,
  diffInDays,
  addDays,
  isToday,
  isYesterday,
  createMock: createMockDateUtils,
};

export { DateUtils };

export default DateUtils;