jest.mock('@/services/data/usePostData', () => ({
    useQueryPosts: jest.fn(),
}));

jest.mock('@/services/hook/search/useDebounce', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import usePostSearch from '@/services/hook/search/usePostSearch';
import { useQueryPosts } from '@/services/data/usePostData';
import useDebounce from '@/services/hook/search/useDebounce';

const mockUseQueryPosts = useQueryPosts as jest.Mock;
const mockUseDebounce = useDebounce as jest.Mock;

describe('usePostSearch', () => {
    const mutate = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseQueryPosts.mockReturnValue({ mutate });
        mockUseDebounce.mockImplementation((fn: Function) => fn);
    });

    it('should initialize with empty post query list', () => {
        const { result } = renderHook(() => usePostSearch(''));
        expect(result.current.postQueryList).toEqual([]);
    });

    it('should mutate when query changes', () => {
        renderHook(() => usePostSearch('test query'));
        expect(mutate).toHaveBeenCalledWith('test query');
    });

    it('should not mutate when query is same as previous', () => {
        const { rerender } = renderHook(({ query }) => usePostSearch(query), {
            initialProps: { query: 'test' },
        });
        expect(mutate).toHaveBeenCalledTimes(1);
        jest.clearAllMocks();
        rerender({ query: 'test' });
        expect(mutate).not.toHaveBeenCalled();
    });

    it('should reset results when query is empty', () => {
        const { result } = renderHook(() => usePostSearch(''));
        expect(result.current.postQueryList).toEqual([]);
    });

    it('should expose fetchPostQuery', () => {
        const { result } = renderHook(() => usePostSearch(''));
        expect(result.current.fetchPostQuery).toEqual({ mutate });
    });
});
