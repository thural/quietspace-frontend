import { buildPageParams, getNextPageParam } from '@/utils/fetchUtils';

describe('fetchUtils', () => {
    describe('buildPageParams', () => {
        it('should build params with default page size when cursor is null', () => {
            const result = buildPageParams(null);
            expect(result).toBe('?limit=9');
        });

        it('should build params with default page size when cursor is undefined', () => {
            const result = buildPageParams(undefined);
            expect(result).toBe('?limit=9');
        });

        it('should build params with cursor', () => {
            const result = buildPageParams('abc123');
            expect(result).toBe('?limit=9&cursor=abc123');
        });

        it('should build params with custom page size', () => {
            const result = buildPageParams(null, 20);
            expect(result).toBe('?limit=20');
        });

        it('should build params with cursor and custom page size', () => {
            const result = buildPageParams('cursor-val', 5);
            expect(result).toBe('?limit=5&cursor=cursor-val');
        });

        it('should build params with empty cursor string', () => {
            const result = buildPageParams('');
            expect(result).toBe('?limit=9');
        });
    });

    describe('getNextPageParam', () => {
        it('should return undefined when has_more is false', () => {
            const result = getNextPageParam({ items: [], has_more: false });
            expect(result).toBeUndefined();
        });

        it('should return undefined when has_more is true and next_cursor is undefined', () => {
            const result = getNextPageParam({ items: [], has_more: true, next_cursor: undefined });
            expect(result).toBeUndefined();
        });

        it('should return undefined when has_more is true and next_cursor is null', () => {
            const result = getNextPageParam({ items: [], has_more: true, next_cursor: null });
            expect(result).toBeUndefined();
        });

        it('should return next_cursor when has_more is true', () => {
            const result = getNextPageParam({ items: [], has_more: true, next_cursor: 'next-page' });
            expect(result).toBe('next-page');
        });
    });
});
