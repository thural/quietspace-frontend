import { getInitPageObject, getInitInfinitePagesObject, PRIVACY_DESCRIPTION } from '@/utils/dataTemplates';

describe('dataTemplates', () => {
    describe('getInitPageObject', () => {
        it('should return a page object with given page size and content', () => {
            const content = [{ id: 1 }];
            const result = getInitPageObject(10, content);

            expect(result.content).toEqual(content);
            expect(result.size).toBe(10);
            expect(result.pageable.pageSize).toBe(10);
            expect(result.number).toBe(0);
            expect(result.totalPages).toBe(1);
            expect(result.totalElements).toBe(1);
            expect(result.first).toBe(true);
            expect(result.last).toBe(true);
            expect(result.empty).toBe(false);
        });

        it('should return a page object with empty content', () => {
            const result = getInitPageObject(5, []);
            expect(result.content).toEqual([]);
            expect(result.size).toBe(5);
        });

        it('should return a page object with multiple items', () => {
            const content = [{ id: 1 }, { id: 2 }, { id: 3 }];
            const result = getInitPageObject(9, content);
            expect(result.content).toHaveLength(3);
            expect(result.numberOfElements).toBe(1);
        });
    });

    describe('getInitInfinitePagesObject', () => {
        it('should wrap page object in infinite pages structure', () => {
            const content = [{ id: 1 }];
            const result = getInitInfinitePagesObject(9, content);

            expect(result.pages).toHaveLength(1);
            expect(result.pages[0].content).toEqual(content);
            expect(result.pages[0].size).toBe(9);
            expect(result.pageParams).toEqual([0, 9]);
        });
    });

    describe('PRIVACY_DESCRIPTION', () => {
        it('should be a non-empty string', () => {
            expect(typeof PRIVACY_DESCRIPTION).toBe('string');
            expect(PRIVACY_DESCRIPTION.length).toBeGreaterThan(0);
        });

        it('should mention public and private accounts', () => {
            expect(PRIVACY_DESCRIPTION).toContain('public');
            expect(PRIVACY_DESCRIPTION).toContain('private');
        });
    });
});
