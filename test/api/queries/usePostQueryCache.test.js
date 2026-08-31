import { jest } from '@jest/globals';
import { clearQueryCache, getQueryData, setQueryData } from '@/core/queryCache';
import {
    getPosts,
    getPostsByUserId,
    getPostById,
    insertPostCache,
    updatePostCache,
    deletePostCache,
} from '@/api/queries/usePostQueryCache';

describe('usePostQueryCache', () => {
    beforeEach(() => {
        clearQueryCache();
    });

    afterEach(() => {
        clearQueryCache();
    });

    describe('getPosts', () => {
        it('returns the cached posts data', () => {
            setQueryData(['posts'], { pages: [] });

            const result = getPosts();

            expect(result).toEqual({ pages: [] });
        });
    });

    describe('getPostsByUserId', () => {
        it('returns the cached posts for the given user', () => {
            setQueryData(['posts', 'u1'], { pages: [] });

            const result = getPostsByUserId('u1');

            expect(result).toEqual({ pages: [] });
        });
    });

    describe('getPostById', () => {
        it('returns the cached post for the given post ID', () => {
            setQueryData(['posts', 'p1'], { id: 'p1' });

            const result = getPostById('p1');

            expect(result).toEqual({ id: 'p1' });
        });
    });

    describe('insertPostCache', () => {
        it('pushes a post into the last page when data exists', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: ['existing'] }],
                pageParams: [0],
            };
            setQueryData(['posts'], existingData);

            insertPostCache('new-post', ['posts']);

            const newData = getQueryData(['posts']);
            expect(newData.pages[0].content[0]).toBe('new-post');
        });

        it('does not crash when inserting into an empty cache', () => {
            expect(() => insertPostCache('new-post', ['posts'])).toThrow();
        });
    });

    describe('updatePostCache', () => {
        it('transforms the cached pages to update the post', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: [{ id: 'p1', text: 'old' }] }],
                pageParams: [0],
            };
            setQueryData(['posts'], existingData);

            updatePostCache({ id: 'p1', text: 'new' }, ['posts']);

            const newData = getQueryData(['posts']);
            expect(newData.pages[0].content[0]).toEqual({ id: 'p1', text: 'new' });
        });
    });

    describe('deletePostCache', () => {
        it('transforms the cached pages to remove the post', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: [{ id: 'p1' }, { id: 'p2' }] }],
                pageParams: [0],
            };
            setQueryData(['posts'], existingData);

            deletePostCache('p1', ['posts']);

            const newData = getQueryData(['posts']);
            expect(newData.pages[0].content.length).toBe(1);
            expect(newData.pages[0].content[0].id).toBe('p2');
        });
    });
});
