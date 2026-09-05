import { jest } from '@jest/globals';
import { DataUtils } from '@/modules/utils/data';

const { getInitPageObject, getInitInfinitePagesObject, PRIVACY_DESCRIPTION } = DataUtils;

describe('dataTemplates', () => {
    afterEach(() => {
        localStorage.clear();
    });

    describe('getInitPageObject', () => {
        it('returns a page object with the given pageSize and content', () => {
            const result = getInitPageObject(10, ['a', 'b']);

            expect(result).toEqual({
                content: ['a', 'b'],
                page: {
                    number: 0,
                    size: 10,
                    totalElements: 1,
                    totalPages: 1,
                },
            });
        });

        it('defaults to undefined content when no content is provided', () => {
            const result = getInitPageObject(5);

            expect(result.content).toBeUndefined();
            expect(result.page.size).toBe(5);
        });
    });

    describe('getInitInfinitePagesObject', () => {
        it('returns an infinite pages object wrapping the page object', () => {
            const result = getInitInfinitePagesObject(10, ['a', 'b']);

            expect(result).toEqual({
                pages: [
                    {
                        content: ['a', 'b'],
                        page: {
                            number: 0,
                            size: 10,
                            totalElements: 1,
                            totalPages: 1,
                        },
                    },
                ],
                pageParams: [0, 10],
            });
        });

        it('returns empty pages when content is empty', () => {
            const result = getInitInfinitePagesObject(5);

            expect(result.pages[0].content).toBeUndefined();
            expect(result.pageParams).toEqual([0, 5]);
        });
    });

    describe('PRIVACY_DESCRIPTION', () => {
        it('is a non-empty string', () => {
            expect(typeof PRIVACY_DESCRIPTION).toBe('string');
            expect(PRIVACY_DESCRIPTION.length).toBeGreaterThan(0);
        });

        it('mentions public and private accounts', () => {
            expect(PRIVACY_DESCRIPTION).toContain('public');
            expect(PRIVACY_DESCRIPTION).toContain('private');
        });
    });
});
