jest.mock('@/api/queries/userQueries', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@/services/data/useReactionData', () => ({
    useToggleReaction: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import useReaction from '@/services/hook/feed/useReaction';
import useUserQueries from '@/api/queries/userQueries';
import { useToggleReaction } from '@/services/data/useReactionData';

const mockUseUserQueries = useUserQueries as jest.Mock;
const mockUseToggleReaction = useToggleReaction as jest.Mock;

describe('useReaction', () => {
    const mutate = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseUserQueries.mockReturnValue({
            getSignedUserElseThrow: jest.fn().mockReturnValue({ id: 'user-1' }),
        });
        mockUseToggleReaction.mockReturnValue({ mutate });
    });

    it('should call mutate with reaction body', () => {
        const { result } = renderHook(() => useReaction('content-1'));

        act(() => {
            result.current('POST', 'LIKE');
        });

        expect(mutate).toHaveBeenCalledWith({
            userId: 'user-1',
            contentId: 'content-1',
            reactionType: 'LIKE',
            contentType: 'POST',
        });
    });
});
