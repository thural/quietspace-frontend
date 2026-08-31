import { jest } from '@jest/globals';

let toggleReaction;

beforeAll(async () => {
    jest.unstable_mockModule('@/api/requests/postRequests', () => ({
        fetchReaction: jest.fn(),
    }));
    jest.unstable_mockModule('@/core/queryCache', () => ({
        invalidateQueries: jest.fn(),
    }));

    const mod = await import('@/services/data/useReactionData.js');
    toggleReaction = mod.toggleReaction;
});

describe('useReactionData', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('toggleReaction', () => {
        it('sends the reaction and invalidates the post query cache', async () => {
            const { fetchReaction } = await import('@/api/requests/postRequests');
            const { invalidateQueries } = await import('@/core/queryCache');
            fetchReaction.mockResolvedValue({ reactionId: 'r1' });

            const result = await toggleReaction('p1', { type: 'LIKE' });

            expect(fetchReaction).toHaveBeenCalledWith({ type: 'LIKE' });
            expect(invalidateQueries).toHaveBeenCalledWith(['posts', 'p1']);
            expect(result).toEqual({ reactionId: 'r1' });
        });

        it('logs and returns undefined on error', async () => {
            const { fetchReaction } = await import('@/api/requests/postRequests');
            const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
            fetchReaction.mockRejectedValue(new Error('network'));

            const result = await toggleReaction('p1', { type: 'LIKE' });

            expect(result).toBeUndefined();
            expect(consoleSpy).toHaveBeenCalledWith('error on reacting post: ', 'network');
            consoleSpy.mockRestore();
        });
    });
});
