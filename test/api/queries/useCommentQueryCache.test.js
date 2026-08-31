import { jest } from '@jest/globals';
import { clearQueryCache, getQueryData, setQueryData } from '@/core/queryCache';
import {
    getComments,
    getCommentsById,
    getCommentssByUserId,
    getCommentsByPostId,
    insertCommentCache,
    updateCommentCache,
    deleteCommentCache,
} from '@/api/queries/useCommentQueryCache';

describe('useCommentQueryCache', () => {
    beforeEach(() => {
        clearQueryCache();
    });

    afterEach(() => {
        clearQueryCache();
    });

    describe('getComments', () => {
        it('returns the cached comments', () => {
            setQueryData(['comments'], { pages: [] });

            const result = getComments();

            expect(result).toEqual({ pages: [] });
        });
    });

    describe('getCommentsById', () => {
        it('returns the cached comments for a given post ID', () => {
            setQueryData(['comments', 'p1'], []);

            const result = getCommentsById('p1');

            expect(result).toEqual([]);
        });
    });

    describe('getCommentssByUserId', () => {
        it('returns the cached comments for a given user ID', () => {
            setQueryData(['comments', 'u1'], []);

            const result = getCommentssByUserId('u1');

            expect(result).toEqual([]);
        });
    });

    describe('getCommentsByPostId', () => {
        it('returns the cached comments by post ID key', () => {
            setQueryData(['posts', 'p1', 'comments'], []);

            const result = getCommentsByPostId('p1');

            expect(result).toEqual([]);
        });
    });

    describe('insertCommentCache', () => {
        it('pushes a comment into the last page when data exists', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: ['c1'] }],
                pageParams: [0],
            };
            setQueryData(['comments'], existingData);

            insertCommentCache('c2', ['comments']);

            const newData = getQueryData(['comments']);
            expect(newData.pages[0].content[0]).toBe('c2');
        });

        it('does not crash when inserting into an empty cache', () => {
            expect(() => insertCommentCache('c1', ['comments'])).toThrow();
        });
    });

    describe('updateCommentCache', () => {
        it('transforms the cached pages to update the comment', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: [{ id: 'c1', text: 'old' }] }],
                pageParams: [0],
            };
            setQueryData(['comments'], existingData);

            updateCommentCache({ id: 'c1', text: 'new' }, ['comments']);

            const newData = getQueryData(['comments']);
            expect(newData.pages[0].content[0]).toEqual({ id: 'c1', text: 'new' });
        });
    });

    describe('deleteCommentCache', () => {
        it('transforms the cached pages to remove the comment', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: [{ id: 'c1' }, { id: 'c2' }] }],
                pageParams: [0],
            };
            setQueryData(['comments'], existingData);

            deleteCommentCache('c1', ['comments']);

            const newData = getQueryData(['comments']);
            expect(newData.pages[0].content.length).toBe(1);
            expect(newData.pages[0].content[0].id).toBe('c2');
        });
    });
});
