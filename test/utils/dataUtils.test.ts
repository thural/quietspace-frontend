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
    formatPhotoData
} from '@/utils/dataUtils';
import { Page } from '@/api/schemas/inferred/common';
import { InfiniteData } from '@tanstack/react-query';
import { BaseSchema, ResId } from '@/api/schemas/native/common';

interface TestEntity extends BaseSchema {
    name: string;
    isSeen?: boolean;
}

const createPage = (items: TestEntity[]): Page<TestEntity> => ({
    content: items,
    page: { number: 0, size: 10, totalElements: items.length, totalPages: 1 }
});

const createInfiniteData = (pages: Page<TestEntity>[]): InfiniteData<Page<TestEntity>> => ({
    pages,
    pageParams: pages.map((_, i) => i)
});

describe('dataUtils', () => {
    describe('isMatchingEntity', () => {
        it('should return true when entity id matches string', () => {
            const entity: BaseSchema = { id: 'abc-123', createDate: '2024-01-01' };
            expect(isMatchingEntity(entity, 'abc-123')).toBe(true);
        });

        it('should return false when entity id does not match', () => {
            const entity: BaseSchema = { id: 'abc-123', createDate: '2024-01-01' };
            expect(isMatchingEntity(entity, 'xyz-789')).toBe(false);
        });
    });

    describe('isNotMatchingById', () => {
        it('should return false when ids match', () => {
            expect(isNotMatchingById({ id: 1, name: 'a' }, 1)).toBe(false);
        });

        it('should return true when ids do not match', () => {
            expect(isNotMatchingById({ id: 1, name: 'a' }, 2)).toBe(true);
        });
    });

    describe('isMatchingById', () => {
        it('should return true when ids match', () => {
            expect(isMatchingById({ id: 1, name: 'a' }, 1)).toBe(true);
        });

        it('should return false when ids do not match', () => {
            expect(isMatchingById({ id: 1, name: 'a' }, 2)).toBe(false);
        });
    });

    describe('filterPageContentById', () => {
        it('should remove entity with matching id from page content', () => {
            const page = createPage([
                { id: 1, name: 'Alice', createDate: '2024-01-01' },
                { id: 2, name: 'Bob', createDate: '2024-01-01' },
                { id: 3, name: 'Charlie', createDate: '2024-01-01' },
            ]);

            const result = filterPageContentById(page, 2);
            expect(result.content).toHaveLength(2);
            expect(result.content.map(e => e.id)).toEqual([1, 3]);
        });

        it('should return same page if id not found', () => {
            const page = createPage([
                { id: 1, name: 'Alice', createDate: '2024-01-01' },
            ]);

            const result = filterPageContentById(page, 99);
            expect(result.content).toHaveLength(1);
        });

        it('should preserve page metadata', () => {
            const page = createPage([{ id: 1, name: 'Alice', createDate: '2024-01-01' }]);
            const result = filterPageContentById(page, 1);
            expect(result.page).toEqual(page.page);
        });
    });

    describe('isPageIncludesEntity', () => {
        it('should return true when entity exists in page', () => {
            const page = createPage([
                { id: 1, name: 'Alice', createDate: '2024-01-01' },
            ]);
            expect(isPageIncludesEntity(page, 1)).toBe(true);
        });

        it('should return false when entity does not exist in page', () => {
            const page = createPage([
                { id: 1, name: 'Alice', createDate: '2024-01-01' },
            ]);
            expect(isPageIncludesEntity(page, 99)).toBe(false);
        });
    });

    describe('isPageMatchesByNumber', () => {
        it('should return true when page number matches', () => {
            const page = createPage([]);
            expect(isPageMatchesByNumber(page, 0)).toBe(true);
        });

        it('should return false when page number does not match', () => {
            const page = createPage([]);
            expect(isPageMatchesByNumber(page, 1)).toBe(false);
        });
    });

    describe('transformInfinetePages', () => {
        it('should apply transformer to matching page', () => {
            const data = createInfiniteData([
                createPage([{ id: 1, name: 'Alice', createDate: '2024-01-01' }]),
                createPage([{ id: 2, name: 'Bob', createDate: '2024-01-01' }]),
            ]);

            const result = transformInfinetePages<TestEntity>(
                data, 2, isPageIncludesEntity, filterPageContentById
            );
            expect(result.pages[0].content).toHaveLength(1);
            expect(result.pages[1].content).toHaveLength(0);
        });

        it('should throw when no matching page found', () => {
            const data = createInfiniteData([
                createPage([{ id: 1, name: 'Alice', createDate: '2024-01-01' }]),
            ]);

            expect(() => transformInfinetePages(
                data, 99, isPageIncludesEntity, filterPageContentById
            )).toThrow('page not found');
        });
    });

    describe('setEntityContentSeen', () => {
        it('should set isSeen to true for matching entity', () => {
            const page = createPage([
                { id: 1, name: 'Alice', isSeen: false, createDate: '2024-01-01' },
                { id: 2, name: 'Bob', isSeen: false, createDate: '2024-01-01' },
            ]);

            const result = setEntityContentSeen(page, 1);
            expect(result.content[0].isSeen).toBe(true);
            expect(result.content[1].isSeen).toBe(false);
        });

        it('should not modify entities that do not match', () => {
            const page = createPage([
                { id: 1, name: 'Alice', createDate: '2024-01-01' },
            ]);

            const result = setEntityContentSeen(page, 99);
            expect(result.content).toEqual(page.content);
        });
    });

    describe('updateEntityContent', () => {
        it('should replace matching entity with new data', () => {
            const page = createPage([
                { id: 1, name: 'Alice', createDate: '2024-01-01' },
                { id: 2, name: 'Bob', createDate: '2024-01-01' },
            ]);

            const updated = { id: 1, name: 'Alice Updated', createDate: '2024-01-01' };
            const result = updateEntityContent(page, 1, updated);
            expect(result.content[0].name).toBe('Alice Updated');
            expect(result.content[1].name).toBe('Bob');
        });
    });

    describe('pushToPageContent', () => {
        it('should prepend entity to the matching page', () => {
            const data = createInfiniteData([
                createPage([{ id: 2, name: 'Bob', createDate: '2024-01-01' }]),
                createPage([{ id: 3, name: 'Charlie', createDate: '2024-01-01' }]),
            ]);

            const newEntity = { id: 1, name: 'Alice', createDate: '2024-01-01' };
            const result = pushToPageContent(data, newEntity, (page) => page.page.number === 0);
            expect(result.pages[0].content[0].id).toBe(1);
            expect(result.pages[0].content).toHaveLength(2);
        });

        it('should throw when no matching page found', () => {
            const data = createInfiniteData([
                createPage([{ id: 1, name: 'Alice', createDate: '2024-01-01' }]),
            ]);

            expect(() => pushToPageContent(
                data, { id: 2, name: 'Bob', createDate: '2024-01-01' }, () => false
            )).toThrow('page not found');
        });
    });

    describe('formatPhotoData', () => {
        it('should format photo data as base64 data URL', () => {
            expect(formatPhotoData('image/png', 'abc123')).toBe('data:image/png;base64,abc123');
        });

        it('should handle different MIME types', () => {
            expect(formatPhotoData('image/jpeg', 'xyz789')).toBe('data:image/jpeg;base64,xyz789');
        });

        it('should handle empty data string', () => {
            expect(formatPhotoData('image/png', '')).toBe('data:image/png;base64,');
        });
    });
});
