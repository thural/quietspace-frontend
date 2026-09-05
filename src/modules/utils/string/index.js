import { FileSizeUnit, getFirstThreeWords, truncate, truncateWords, formatFileSize } from './truncate.js';
import { slugify, generateId } from './slugify.js';
import { escapeHtml, unescapeHtml } from './escape.js';
import { parseCount, toUpperFirstChar, processRecentText, extractId } from './process.js';
import { createMockStringUtils } from './mock.js';

/** @type {import('./types.js').StringUtils} */
const StringUtils = {
  FileSizeUnit,
  getFirstThreeWords,
  truncate,
  truncateWords,
  formatFileSize,
  slugify,
  generateId,
  parseCount,
  toUpperFirstChar,
  processRecentText,
  extractId,
  escapeHtml,
  unescapeHtml,
  createMock: createMockStringUtils,
};

export { StringUtils, extractId, parseCount, toUpperFirstChar, processRecentText, getFirstThreeWords, formatFileSize, truncate, truncateWords, slugify, generateId, escapeHtml, unescapeHtml, FileSizeUnit };

export default StringUtils;

/**
 * Register StringUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerStringUtils(registry) {
  registry.register('stringUtils', StringUtils);
}