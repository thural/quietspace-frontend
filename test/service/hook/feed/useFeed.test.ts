jest.mock('@/api/queries/userQueries', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@/services/data/usePostData', () => ({
    useGetPagedPosts: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import { useFeed } from '@/services/hook/feed/useFeed';
import useUserQueries from '@/api/queries/userQueries';
import { useGetPagedPosts } from '@/services/data/usePostData';

const mockUseUserQueries = useUserQueries as jest.Mock;
const mockUseGetPagedPosts = useGetPagedPosts as jest.Mock;

describe('useFeed', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseUserQueries.mockReturnValue({
            getSignedUserElseThrow: jest.fn().mockReturnValue({ id: 'user-1', username: 'testuser' }),
        });
        mockUseGetPagedPosts.mockReturnValue({ data: { pages: [{ items: [] }] }, isLoading: false });
    });

    it('should return user and posts', () => {
        const { result } = renderHook(() => useFeed());
        expect(result.current.user).toEqual({ id: 'user-1', username: 'testuser' });
        expect(result.current.posts).toBeDefined();
    });

    it('should initialize overlay as closed', () => {
        const { result } = renderHook(() => useFeed());
        expect(result.current.isOverlayOpen).toBe(false);
    });

    it('should toggle overlay', () => {
        const { result } = renderHook(() => useFeed());
        act(() => { result.current.toggleOverlay(); });
        expect(result.current.isOverlayOpen).toBe(true);
        act(() => { result.current.toggleOverlay(); });
        expect(result.current.isOverlayOpen).toBe(false);
    });
});
