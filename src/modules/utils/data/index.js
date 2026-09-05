import { isMatchingEntity, isNotMatchingById, isMatchingById, filterPageContentById, isPageIncludesEntity, isPageMatchesByNumber } from './transform.js';
import { transformInfinetePages, setEntityContentSeen, updateEntityContent, pushToPageContent } from './page-transform.js';
import { deepEqual, shallowEqual } from './compare.js';
import { mergeDeep } from './merge.js';
import { formatPhotoData } from './photo.js';
import { getInitPageObject, getInitInfinitePagesObject, PRIVACY_DESCRIPTION } from './templates.js';
import { createMockDataUtils } from './mock.js';

/** @type {import('./types.js').DataUtils} */
export const DataUtils = {
  isMatchingEntity,
  isNotMatchingById,
  isMatchingById,
  filterPageContentById,
  isPageIncludesEntity,
  isPageMatchesByNumber,
  transformInfinetePages,
  setEntityContentSeen,
  updateEntityContent,
  pushToPageContent,
  deepEqual,
  shallowEqual,
  mergeDeep,
  formatPhotoData,
  getInitPageObject,
  getInitInfinitePagesObject,
  PRIVACY_DESCRIPTION,
  createMock: createMockDataUtils,
};

export default DataUtils;

/**
 * Register DataUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerDataUtils(registry) {
  registry.register('dataUtils', DataUtils);
}