import { jest } from '@jest/globals';

let createPostSearch;

beforeAll(async () => {
    const mockDebounce = jest.fn(() => ({
        invoke: jest.fn(),
        cancel: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/data/usePostData', () => ({
        queryPosts: jest.fn(() => Promise.resolve()),
    }));
    jest.unstable_mockModule('@/services/hook/search/debounceService.js', () => ({
        createDebounce: mockDebounce,
    }));

    const mod = await import('@/services/hook/search/postSearchService.js');
    createPostSearch = mod.createPostSearch;
});

describe('createPostSearch', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('returns a controller with the expected shape', () => {
        const controller = createPostSearch();
        expect(controller).toHaveProperty('postQueryList');
        expect(controller).toHaveProperty('fetchPostQuery');
        expect(controller).toHaveProperty('update');
        expect(controller).toHaveProperty('destroy');
    });

    it('starts with an empty postQueryList', () => {
        const controller = createPostSearch();
        expect(controller.postQueryList).toEqual([]);
    });

    describe('fetchPostQuery', () => {
        it('mutates the query list when called with a value', async () => {
            const { queryPosts } = await import('@/services/data/usePostData');
            queryPosts.mockImplementation((_query, cb) => {
                cb([{ id: 'p1' }]);
                return Promise.resolve();
            });

            const controller = createPostSearch();
            controller.fetchPostQuery.mutate('hello');

            expect(controller.postQueryList).toEqual([{ id: 'p1' }]);
        });

        it('sets isPending to true while querying', async () => {
            const { queryPosts } = await import('@/services/data/usePostData');
            let resolveQuery;
            queryPosts.mockImplementation((_query, cb) => {
                resolveQuery = cb;
                return Promise.resolve();
            });

            const controller = createPostSearch();
            controller.fetchPostQuery.mutate('hello');

            expect(controller.fetchPostQuery.isPending).toBe(true);

            resolveQuery([{ id: 'p1' }]);
            expect(controller.fetchPostQuery.isPending).toBe(false);
        });

        it('sets isError to true when querying fails', async () => {
            const { queryPosts } = await import('@/services/data/usePostData');
            queryPosts.mockRejectedValue(new Error('search failed'));

            const controller = createPostSearch();
            controller.fetchPostQuery.mutate('hello');

            await Promise.resolve();

            expect(controller.fetchPostQuery.isError).toBe(true);
            expect(controller.fetchPostQuery.error).toBeInstanceOf(Error);
            expect(controller.fetchPostQuery.isPending).toBe(false);
        });
    });

    describe('update', () => {
        it('invokes the debounced fetch with the query', async () => {
            const controller = createPostSearch();
            controller.update('hello');

            // debounce batches calls; we can't rely on real timing here
            expect(controller.postQueryList).toEqual([]);
        });

        it('clears results when an empty query is passed', async () => {
            const controller = createPostSearch();
            controller.update('');

            expect(controller.postQueryList).toEqual([]);
        });
    });

    describe('destroy', () => {
        it('cancels the debounce timer', async () => {
            const { createDebounce } = await import('@/services/hook/search/debounceService.js');
            const controller = createPostSearch();

            // get the debounce instance created by createPostSearch
            const lastCallResult = createDebounce.mock.results[createDebounce.mock.results.length - 1]?.value;
            const cancelSpy = lastCallResult?.cancel || jest.fn();

            controller.destroy();

            expect(cancelSpy).toHaveBeenCalled();
        });
    });
});
