jest.mock('@/api/queries/userQueries', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@/services/data/useUserData', () => ({
    useGetFollowers: jest.fn(),
    useGetFollowings: jest.fn(),
    useGetUserById: jest.fn(),
}));

jest.mock('@/services/data/usePostData', () => ({
    useGetPostsByUserId: jest.fn(),
}));

jest.mock('@/services/hook/shared/useNavigation', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@tanstack/react-query', () => ({
    ...jest.requireActual('@tanstack/react-query'),
    QueryClient: jest.fn(),
    QueryClientProvider: ({ children }: { children: React.ReactNode }) => children,
}));

import { renderHook, act } from '@testing-library/react';
import useUserProfile, { useCurrentProfile } from '@/services/hook/profile/useUserProfile';
import useUserQueries from '@/api/queries/userQueries';
import { useGetFollowers, useGetFollowings, useGetUserById } from '@/services/data/useUserData';
import { useGetPostsByUserId } from '@/services/data/usePostData';
import useNavigation from '@/services/hook/shared/useNavigation';

const mockUseUserQueries = useUserQueries as jest.Mock;
const mockUseGetFollowers = useGetFollowers as jest.Mock;
const mockUseGetFollowings = useGetFollowings as jest.Mock;
const mockUseGetUserById = useGetUserById as jest.Mock;
const mockUseGetPostsByUserId = useGetPostsByUserId as jest.Mock;
const mockUseNavigation = useNavigation as jest.Mock;

describe('useUserProfile', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseUserQueries.mockReturnValue({
            getSignedUserElseThrow: jest.fn().mockReturnValue({ id: 'signed-1' }),
        });
        mockUseGetUserById.mockReturnValue({ data: { id: 'profile-1' }, isLoading: false, isError: false });
        mockUseGetPostsByUserId.mockReturnValue({ data: { pages: [{ items: [] }] } });
        mockUseGetFollowers.mockReturnValue({ data: { pages: [{ items: [] }] }, isLoading: false, isError: false });
        mockUseGetFollowings.mockReturnValue({ data: { pages: [{ items: [{ id: 'f1' }] }] } });
    });

    it('should throw if userId is undefined', () => {
        expect(() => renderHook(() => useUserProfile(undefined as any))).toThrow('userId is undefined');
    });

    it('should toggle followers view', () => {
        const { result } = renderHook(() => useUserProfile('profile-1'));
        expect(result.current.viewFollowers).toBe(false);
        act(() => { result.current.toggleFollowers(); });
        expect(result.current.viewFollowers).toBe(true);
    });

    it('should toggle followings view', () => {
        const { result } = renderHook(() => useUserProfile('profile-1'));
        expect(result.current.viewFollowings).toBe(false);
        act(() => { result.current.toggleFollowings(); });
        expect(result.current.viewFollowings).toBe(true);
    });
});

describe('useCurrentProfile', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseUserQueries.mockReturnValue({
            getSignedUserElseThrow: jest.fn().mockReturnValue({ id: 'signed-1', username: 'current' }),
        });
        mockUseGetPostsByUserId.mockReturnValue({ data: { pages: [{ items: [] }] } });
        mockUseGetFollowers.mockReturnValue({ data: { pages: [{ items: [] }] } });
        mockUseGetFollowings.mockReturnValue({ data: { pages: [{ items: [] }] } });
        mockUseNavigation.mockReturnValue({ navigatePath: jest.fn() });
    });

    it('should return signedUser', () => {
        const { result } = renderHook(() => useCurrentProfile());
        expect(result.current.signedUser).toEqual({ id: 'signed-1', username: 'current' });
    });

    it('should navigate to signout on handleSignout', () => {
        const navigatePath = jest.fn();
        mockUseNavigation.mockReturnValue({ navigatePath });
        const { result } = renderHook(() => useCurrentProfile());
        act(() => { result.current.handleSignout(); });
        expect(navigatePath).toHaveBeenCalledWith('/signout');
    });
});
