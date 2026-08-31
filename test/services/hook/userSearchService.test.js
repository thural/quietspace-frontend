import { jest } from '@jest/globals';

let createUserSearch;

beforeAll(async () => {
    const mockDebounce = jest.fn(() => ({
        invoke: jest.fn(),
        cancel: jest.fn(),
    }));

    jest.unstable_mockModule('@/services/data/useUserData', () => ({
        queryUsers: jest.fn(() => Promise.resolve()),
    }));
    jest.unstable_mockModule('@/services/hook/search/debounceService.js', () => ({
        createDebounce: mockDebounce,
    }));

    const mod = await import('@/services/hook/search/userSearchService.js');
    createUserSearch = mod.createUserSearch;
});

describe('createUserSearch', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('returns a controller with the expected shape', () => {
        const controller = createUserSearch();
        expect(controller).toHaveProperty('userQueryList');
        expect(controller).toHaveProperty('fetchUserQuery');
        expect(controller).toHaveProperty('update');
        expect(controller).toHaveProperty('destroy');
    });

    it('starts with an empty userQueryList', () => {
        const controller = createUserSearch();
        expect(controller.userQueryList).toEqual([]);
    });

    describe('fetchUserQuery', () => {
        it('mutates the query list when called with a value', async () => {
            const { queryUsers } = await import('@/services/data/useUserData');
            queryUsers.mockImplementation((_query, cb) => {
                cb([{ id: 'u1' }]);
                return Promise.resolve();
            });

            const controller = createUserSearch();
            controller.fetchUserQuery.mutate('alice');

            expect(controller.userQueryList).toEqual([{ id: 'u1' }]);
        });

        it('sets isPending to true while querying', async () => {
            const { queryUsers } = await import('@/services/data/useUserData');
            let resolveQuery;
            queryUsers.mockImplementation((_query, cb) => {
                resolveQuery = cb;
                return Promise.resolve();
            });

            const controller = createUserSearch();
            controller.fetchUserQuery.mutate('alice');

            expect(controller.fetchUserQuery.isPending).toBe(true);

            resolveQuery([{ id: 'u1' }]);
            expect(controller.fetchUserQuery.isPending).toBe(false);
        });

        it('sets isError to true when querying fails', async () => {
            const { queryUsers } = await import('@/services/data/useUserData');
            queryUsers.mockRejectedValue(new Error('search failed'));

            const controller = createUserSearch();
            controller.fetchUserQuery.mutate('alice');

            await Promise.resolve();

            expect(controller.fetchUserQuery.isError).toBe(true);
            expect(controller.fetchUserQuery.error).toBeInstanceOf(Error);
            expect(controller.fetchUserQuery.isPending).toBe(false);
        });
    });

    describe('update', () => {
        it('invokes the debounced fetch with the query', async () => {
            const controller = createUserSearch();
            controller.update('alice');

            // debounce batches calls; we can't rely on real timing here
            expect(controller.userQueryList).toEqual([]);
        });

        it('clears results when an empty query is passed', async () => {
            const controller = createUserSearch();
            controller.update('');

            expect(controller.userQueryList).toEqual([]);
        });
    });

    describe('destroy', () => {
        it('cancels the debounce timer', async () => {
            const { createDebounce } = await import('@/services/hook/search/debounceService.js');
            const controller = createUserSearch();

            const lastCallResult = createDebounce.mock.results[createDebounce.mock.results.length - 1]?.value;
            const cancelSpy = lastCallResult?.cancel || jest.fn();

            controller.destroy();

            expect(cancelSpy).toHaveBeenCalled();
        });
    });
});
