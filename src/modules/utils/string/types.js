/**
 * @typedef {Object} StringUtils
 * @property {Object} FileSizeUnit
 * @property {function(string): string} getFirstThreeWords
 * @property {function(string, number, string=): string} truncate
 * @property {function(string, number, string=): string} truncateWords
 * @property {function(number): string} formatFileSize
 * @property {function(string): string} slugify
 * @property {function(number=): string} generateId
 * @property {function(number): string} parseCount
 * @property {function(string): string|undefined} toUpperFirstChar
 * @property {function(string): string} processRecentText
 * @property {function(string): string} extractId
 * @property {function(*): string} escapeHtml
 * @property {function(string): string} unescapeHtml
 * @property {function(Object=): StringUtils} createMock
 */