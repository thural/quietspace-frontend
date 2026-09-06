import { DEFAULT_PAGE_SIZE } from '@/constants/params';
import { createMockFetchUtils } from './mock.js';

/**
 * Builds a query string for pagination parameters.
 * @param {number} pageNumber - The page number
 * @param {number} [pageSize=DEFAULT_PAGE_SIZE] - The page size
 * @returns {string} The pagination query string
 */
export const buildPageParams = (pageNumber, pageSize = DEFAULT_PAGE_SIZE) => (
    `?page-number=${pageNumber}&page-size=${pageSize}`
);

/**
 * Retrieves the next page number based on the last retrieved page.
 * @param {object} lastPage - The last page object
 * @returns {number|undefined} The next page number or undefined
 */
export const getNextPageParam = (lastPage) => {
    if (lastPage.page.number >= lastPage.page.totalPages - 1) return undefined;
    return lastPage.page.number + 1;
}

/**
 * Retrieves the previous page number based on the last retrieved page.
 * @param {object} lastPage - The last page object
 * @returns {number|undefined} The previous page number or undefined
 */
export const getPreviousPageParam = (lastPage) => {
    if (lastPage.page.number === 0) return undefined;
    return lastPage.page.number - 1;
}

/**
 * Reduces an array of page objects into a single array of content.
 * @param {Array} accumulator - The accumulated content array
 * @param {object} currentValue - The current page object
 * @returns {Array} The accumulated content
 */
export const pageReducer = (accumulator, currentValue) => [
    ...accumulator,
    ...currentValue.content
];

/**
 * Main FetchUtils facade.
 * Pagination helper utilities.
 */
export const FetchUtils = {
  buildPageParams,
  getNextPageParam,
  getPreviousPageParam,
  pageReducer,
  createMock: createMockFetchUtils,
};

export { createMockFetchUtils };
export default FetchUtils;

/**
 * Register FetchUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerFetchUtils(registry) {
  registry.register('fetch', FetchUtils);
}
