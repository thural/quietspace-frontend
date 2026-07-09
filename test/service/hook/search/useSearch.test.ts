jest.mock('@/services/hook/search/useUserSearch', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@/services/hook/search/usePostSearch', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import useSearch from '@/services/hook/search/useSearch';
import useUserSearch from '@/services/hook/search/useUserSearch';
import usePostSearch from '@/services/hook/search/usePostSearch';

const mockUseUserSearch = useUserSearch as jest.Mock;
const mockUsePostSearch = usePostSearch as jest.Mock;

describe('useSearch', () => {
    const fetchUserQuery = jest.fn();
    const fetchPostQuery = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseUserSearch.mockReturnValue({
            userQueryList: [],
            fetchUserQuery,
        });
        mockUsePostSearch.mockReturnValue({
            postQueryList: [],
            fetchPostQuery,
        });
    });

    it('should initialize with default state', () => {
        const { result } = renderHook(() => useSearch());
        expect(result.current.focused).toBe(false);
        expect(result.current.userQueryList).toEqual([]);
        expect(result.current.postQueryList).toEqual([]);
        expect(result.current.queryInputRef.current).toBeNull();
    });

    it('should update user query and focus on handleInputChange', () => {
        const { result } = renderHook(() => useSearch());

        act(() => {
            result.current.handleInputChange({
                target: { value: 'search term' },
                preventDefault: jest.fn(),
                stopPropagation: jest.fn(),
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        expect(result.current.focused).toBe(true);
    });

    it('should not focus on empty input change', () => {
        const { result } = renderHook(() => useSearch());

        act(() => {
            result.current.handleInputChange({
                target: { value: '' },
                preventDefault: jest.fn(),
                stopPropagation: jest.fn(),
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        expect(result.current.focused).toBe(false);
    });

    it('should clear focus on Escape key', () => {
        const { result } = renderHook(() => useSearch());

        act(() => {
            result.current.handleKeyDown({ key: 'Escape' } as React.KeyboardEvent<HTMLInputElement>);
        });

        expect(result.current.focused).toBe(false);
    });

    it('should set post query on Enter key', () => {
        const { result } = renderHook(() => useSearch());

        act(() => {
            const input = document.createElement('input');
            input.value = 'post search';
            result.current.queryInputRef.current = input;
        });

        act(() => {
            result.current.handleKeyDown({
                key: 'Enter',
            } as React.KeyboardEvent<HTMLInputElement>);
        });

        expect(mockUsePostSearch).toHaveBeenCalled();
    });

    it('should clear focus on empty user query list', () => {
        const { result, rerender } = renderHook(() => useSearch());

        act(() => {
            result.current.handleInputChange({
                target: { value: 'term' },
                preventDefault: jest.fn(),
                stopPropagation: jest.fn(),
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        expect(result.current.focused).toBe(true);

        mockUseUserSearch.mockReturnValue({
            userQueryList: [],
            fetchUserQuery,
        });

        rerender();

        expect(result.current.focused).toBe(false);
    });

    it('should set focused on handleInputFocus when input has value', () => {
        const { result } = renderHook(() => useSearch());

        const input = document.createElement('input');
        input.value = 'has value';
        result.current.queryInputRef.current = input;

        act(() => {
            result.current.handleInputFocus({
                target: input,
                preventDefault: jest.fn(),
                stopPropagation: jest.fn(),
            } as unknown as React.FocusEvent<HTMLInputElement>);
        });

        expect(result.current.focused).toBe(true);
    });

    it('should log on handleInputBlur', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
        const { result } = renderHook(() => useSearch());

        act(() => {
            result.current.handleInputBlur({
                target: { value: 'blurred' },
            } as unknown as React.FocusEvent<HTMLInputElement>);
        });

        expect(consoleSpy).toHaveBeenCalledWith('(!) unhandled input blur event', 'blurred');
        consoleSpy.mockRestore();
    });
});
