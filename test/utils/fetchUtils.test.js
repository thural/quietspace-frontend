import {buildPageParams, getNextPageParam, getPreviousPageParam, pageReducer} from '@/utils/fetchUtils';

describe('fetchUtils', () => {
    describe('buildPageParams', () => {
        it('should build query string with page number and default page size', () => {
            expect(buildPageParams(0)).toBe('?page-number=0&page-size=9');
        });

        it('should build query string with custom page size', () => {
            expect(buildPageParams(2, 9)).toBe('?page-number=2&page-size=9');
        });

        it('should build query string for large page numbers', () => {
            expect(buildPageParams(100, 50)).toBe('?page-number=100&page-size=50');
        });
    });

    describe('getNextPageParam', () => {
        it('should return next page number if not on last page', () => {
            const page = {
                content: [],
                page: { number: 0, size: 10, totalElements: 50, totalPages: 5 }
            };
            expect(getNextPageParam(page)).toBe(1);
        });

        it('should return undefined if on the last page', () => {
            const page = {
                content: [],
                page: { number: 4, size: 10, totalElements: 50, totalPages: 5 }
            };
            expect(getNextPageParam(page)).toBeUndefined();
        });

        it('should return undefined for a single page result', () => {
            const page = {
                content: [{ id: 1 }],
                page: { number: 0, size: 10, totalElements: 1, totalPages: 1 }
            };
            expect(getNextPageParam(page)).toBeUndefined();
        });

        it('should handle empty content page', () => {
            const page = {
                content: [],
                page: { number: 1, size: 10, totalElements: 0, totalPages: 0 }
            };
            expect(getNextPageParam(page)).toBeUndefined();
        });
    });

    describe('getPreviousPageParam', () => {
        it('should return previous page number if not on first page', () => {
            const page = {
                content: [],
                page: { number: 2, size: 10, totalElements: 50, totalPages: 5 }
            };
            expect(getPreviousPageParam(page)).toBe(1);
        });

        it('should return undefined if on the first page', () => {
            const page = {
                content: [],
                page: { number: 0, size: 10, totalElements: 50, totalPages: 5 }
            };
            expect(getPreviousPageParam(page)).toBeUndefined();
        });
    });

    describe('pageReducer', () => {
        it('should accumulate content from multiple pages', () => {
            const pages = [
                { content: [{ id: 1 }, { id: 2 }], page: { number: 0, size: 2, totalElements: 4, totalPages: 2 } },
                { content: [{ id: 3 }, { id: 4 }], page: { number: 1, size: 2, totalElements: 4, totalPages: 2 } },
            ];

            const result = pages.reduce((acc, curr) => pageReducer(acc, curr), []);
            expect(result).toEqual([{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]);
        });

        it('should handle empty pages', () => {
            const pages = [
                { content: [], page: { number: 0, size: 10, totalElements: 0, totalPages: 1 } },
            ];

            const result = pages.reduce((acc, curr) => pageReducer(acc, curr), []);
            expect(result).toEqual([]);
        });

        it('should start from an existing accumulator', () => {
            const page = {
                content: [{ id: 3 }, { id: 4 }],
                page: { number: 0, size: 2, totalElements: 4, totalPages: 2 }
            };

            const result = pageReducer([{ id: 1 }, { id: 2 }], page);
            expect(result).toEqual([{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]);
        });
    });
});
