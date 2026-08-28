import {jest} from '@jest/globals';
import {getQueryData, setQueryData} from '@/core/queryCache';

let getSignedUser;

beforeAll(async () => {
    await jest.unstable_mockModule('@/api/client', () => ({
        __esModule: true,
        default: {
            get: jest.fn(),
            post: jest.fn(),
            interceptors: { request: { use: jest.fn() }, response: { use: jest.fn() } },
        },
    }));

    const mod = await import('@/api/queries/useUserQueryCache');
    getSignedUser = mod.getSignedUser;
});

describe('userQueries', () => {
    it('should return undefined when no user is cached', () => {
        const result = getSignedUser();
        expect(result).toBeUndefined();
    });

    it('should return cached user data', () => {
        const mockUser = { id: 1, username: 'testuser', bio: 'test' };
        setQueryData(['user'], mockUser);
        const result = getSignedUser();
        expect(result).toEqual(mockUser);
    });
});
