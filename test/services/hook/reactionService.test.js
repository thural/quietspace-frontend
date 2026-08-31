import { jest } from '@jest/globals';

let reactionService;

beforeAll(async () => {
    jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
        getSignedUserElseThrow: jest.fn(() => ({ id: 'u1' })),
    }));
    jest.unstable_mockModule('@/services/data/useReactionData', () => ({
        toggleReaction: jest.fn(),
    }));

    const mod = await import('@/services/hook/feed/reactionService.js');
    reactionService = mod.reactionService;
});

describe('reactionService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('handleReaction', () => {
        it('toggles a reaction with the correct body', async () => {
            const { toggleReaction } = await import('@/services/data/useReactionData');
            toggleReaction.mockResolvedValue({ reactionId: 'r1' });

            const handleReaction = reactionService('p1');
            await handleReaction('POST', 'LIKE');

            expect(toggleReaction).toHaveBeenCalledWith('p1', {
                userId: 'u1',
                contentId: 'p1',
                reactionType: 'LIKE',
                contentType: 'POST',
            });
        });

        it('propagates errors from toggleReaction', async () => {
            const { toggleReaction } = await import('@/services/data/useReactionData');
            toggleReaction.mockRejectedValue(new Error('fail'));

            const handleReaction = reactionService('p1');

            await expect(handleReaction('POST', 'LIKE')).rejects.toThrow('fail');
        });
    });
});
