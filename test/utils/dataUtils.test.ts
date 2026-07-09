import {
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
    formatPhotoData,
} from '@/utils/dataUtils';
import type { BaseSchema } from '@/api/schemas/native/common';
import type { Page } from '@/api/schemas/inferred/common';
import type { InfiniteData } from '@tanstack/react-query';

interface TestEntity extends BaseSchema {
    name: string;
}

interface TestEntityWithSeen extends TestEntity {
    isSeen?: boolean;
}

const base = (id: string): BaseSchema => ({ id, createDate: '2024-01-01T00:00:00Z' });

const createPage = <T extends BaseSchema>(content: T[], number = 0): Page<T> => ({
    content,
    pageable: {
        pageNumber: number,
        pageSize: 10,
        sort: { sorted: true, unsorted: false, empty: false },
        offset: 0,
        paged: true,
        unpaged: false,
    },
    totalPages: 1,
    totalElements: content.length,
    last: true,
    size: 10,
    number,
    sort: { sorted: true, unsorted: false, empty: false },
    first: number === 0,
    numberOfElements: content.length,
    empty: content.length === 0,
});

const ent = (id: string, name: string): TestEntity => ({ ...base(id), name });

describe('dataUtils', () => {
    describe('isMatchingEntity', () => {
        it('should return true when entity id matches', () => {
            expect(isMatchingEntity(base('1'), '1')).toBe(true);
        });

        it('should return false when entity id does not match', () => {
            expect(isMatchingEntity(base('1'), '2')).toBe(false);
        });
    });

    describe('isNotMatchingById', () => {
        it('should return true when entity id does not match', () => {
            expect(isNotMatchingById(base('1'), '2')).toBe(true);
        });

        it('should return false when entity id matches', () => {
            expect(isNotMatchingById(base('1'), '1')).toBe(false);
        });
    });

    describe('isMatchingById', () => {
        it('should return true when entity id matches', () => {
            expect(isMatchingById(base('1'), '1')).toBe(true);
        });

        it('should return false when entity id does not match', () => {
            expect(isMatchingById(base('1'), '2')).toBe(false);
        });
    });

    describe('filterPageContentById', () => {
        it('should remove entity with matching id', () => {
            const page = createPage([ent('1', 'a'), ent('2', 'b'), ent('3', 'c')]);
            const result = filterPageContentById(page, '2');
            expect(result.content).toHaveLength(2);
            expect(result.content.map(e => e.id)).toEqual(['1', '3']);
        });

        it('should return same content if id not found', () => {
            const page = createPage([ent('1', 'a'), ent('2', 'b')]);
            const result = filterPageContentById(page, '99');
            expect(result.content).toHaveLength(2);
        });

        it('should not mutate original page', () => {
            const page = createPage([ent('1', 'a'), ent('2', 'b')]);
            filterPageContentById(page, '1');
            expect(page.content).toHaveLength(2);
        });
    });

    describe('isPageIncludesEntity', () => {
        it('should return true when page contains entity', () => {
            const page = createPage([ent('1', 'a'), ent('2', 'b')]);
            expect(isPageIncludesEntity(page, '1')).toBe(true);
        });

        it('should return false when page does not contain entity', () => {
            const page = createPage([ent('1', 'a')]);
            expect(isPageIncludesEntity(page, '99')).toBe(false);
        });
    });

    describe('isPageMatchesByNumber', () => {
        it('should return true when page number matches', () => {
            const page = createPage<TestEntity>([], 0);
            expect(isPageMatchesByNumber(page, 0)).toBe(true);
        });

        it('should return false when page number does not match', () => {
            const page = createPage<TestEntity>([], 1);
            expect(isPageMatchesByNumber(page, 0)).toBe(false);
        });
    });

    describe('transformInfinetePages', () => {
        it('should transform matching page', () => {
            const page = createPage([ent('1', 'a')]);
            const data: InfiniteData<Page<TestEntity>> = { pages: [page], pageParams: [0] };

            const result = transformInfinetePages(
                data, '1', isPageIncludesEntity,
                ((p: Page<TestEntity>) => ({ ...p, content: [...p.content, ent('2', 'b')] })) as any,
            );
            expect(result.pages[0].content).toHaveLength(2);
        });

        it('should throw when no matching page found', () => {
            const page = createPage([ent('1', 'a')]);
            const data: InfiniteData<Page<TestEntity>> = { pages: [page], pageParams: [0] };

            expect(() => transformInfinetePages(
                data, '99', isPageIncludesEntity, ((p: Page<TestEntity>) => p) as any
            )).toThrow('page not found');
        });

        it('should not modify non-matching pages', () => {
            const data: InfiniteData<Page<TestEntity>> = {
                pages: [createPage([ent('1', 'a')], 0), createPage([ent('2', 'b')], 1)],
                pageParams: [0, 1],
            };

            const result = transformInfinetePages(
                data, '1', isPageIncludesEntity, ((p: Page<TestEntity>) => ({ ...p, content: [] })) as any
            );
            expect(result.pages[0].content).toHaveLength(0);
            expect(result.pages[1].content).toHaveLength(1);
        });
    });

    describe('setEntityContentSeen', () => {
        it('should set isSeen to true on matching entity', () => {
            const page = createPage<TestEntityWithSeen>([{ ...ent('1', 'test') }]);
            const result = setEntityContentSeen(page, '1');
            expect(result.content[0].isSeen).toBe(true);
        });

        it('should not modify non-matching entity', () => {
            const page = createPage<TestEntityWithSeen>([
                { ...ent('1', 'test'), isSeen: false },
                { ...ent('2', 'other') },
            ]);
            const result = setEntityContentSeen(page, '2');
            expect(result.content[0].isSeen).toBe(false);
            expect(result.content[1].isSeen).toBe(true);
        });
    });

    describe('updateEntityContent', () => {
        it('should replace matching entity', () => {
            const page = createPage([ent('1', 'old')]);
            expect(updateEntityContent(page, '1', ent('1', 'new')).content[0].name).toBe('new');
        });

        it('should keep original entity if no replacement provided', () => {
            expect(updateEntityContent(createPage([ent('1', 'test')]), '1').content[0].name).toBe('test');
        });

        it('should not modify non-matching entities', () => {
            const page = createPage([ent('1', 'first'), ent('2', 'second')]);
            const result = updateEntityContent(page, '2', ent('2', 'updated'));
            expect(result.content[0].name).toBe('first');
            expect(result.content[1].name).toBe('updated');
        });
    });

    describe('pushToPageContent', () => {
        it('should prepend entity to matching page', () => {
            const data: InfiniteData<Page<TestEntity>> = { pages: [createPage([ent('1', 'a')])], pageParams: [0] };
            const result = pushToPageContent(data, ent('2', 'b'), (p) => p.number === 0);
            expect(result.pages[0].content).toHaveLength(2);
            expect(result.pages[0].content[0].id).toBe('2');
        });

        it('should throw when no matching page found', () => {
            const data: InfiniteData<Page<TestEntity>> = { pages: [createPage([ent('1', 'a')])], pageParams: [0] };
            expect(() => pushToPageContent(data, ent('2', 'b'), (p) => p.number === 99)).toThrow('page not found');
        });
    });

    describe('formatPhotoData', () => {
        it('should format data URL correctly', () => {
            expect(formatPhotoData('image/png', 'base64data')).toBe('data:image/png;base64,base64data');
        });
    });
});
