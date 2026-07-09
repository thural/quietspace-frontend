jest.mock('@/services/data/useUserData', () => ({
    useQueryUsers: jest.fn(),
}));

jest.mock('@/services/hook/search/useDebounce', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import { renderHook } from '@testing-library/react';
import useUserSearch from '@/services/hook/search/useUserSearch';
import { useQueryUsers } from '@/services/data/useUserData';
import useDebounce from '@/services/hook/search/useDebounce';

const mockUseQueryUsers = useQueryUsers as jest.Mock;
const mockUseDebounce = useDebounce as jest.Mock;

describe('useUserSearch', () => {
    const mutate = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseQueryUsers.mockReturnValue({ mutate });
        mockUseDebounce.mockImplementation((fn: Function) => fn);
    });

    it('should initialize with empty user query list', () => {
        const { result } = renderHook(() => useUserSearch(''));
        expect(result.current.userQueryList).toEqual([]);
    });

    it('should mutate when query changes', () => {
        renderHook(() => useUserSearch('test user'));
        expect(mutate).toHaveBeenCalledWith('test user');
    });

    it('should not mutate when query is same as previous', () => {
        const { rerender } = renderHook(({ query }) => useUserSearch(query), {
            initialProps: { query: 'test' },
        });
        expect(mutate).toHaveBeenCalledTimes(1);
        jest.clearAllMocks();
        rerender({ query: 'test' });
        expect(mutate).not.toHaveBeenCalled();
    });

    it('should reset results when query is empty', () => {
        const { result } = renderHook(() => useUserSearch(''));
        expect(result.current.userQueryList).toEqual([]);
    });

    it('should expose fetchUserQuery', () => {
        const { result } = renderHook(() => useUserSearch(''));
        expect(result.current.fetchUserQuery).toEqual({ mutate });
    });
});
