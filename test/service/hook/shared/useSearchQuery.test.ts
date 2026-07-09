import { renderHook, act } from '@testing-library/react';
import useSearchQuery from '@/services/hook/shared/useSearchQuery';

describe('useSearchQuery', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should initialize with default state', () => {
        const { result } = renderHook(() => useSearchQuery(jest.fn()));
        expect(result.current.focused).toBe(false);
        expect(result.current.queryResult).toEqual([]);
        expect(result.current.isSubmitting).toBe(false);
    });

    it('should set focused on handleInputFocus', () => {
        const { result } = renderHook(() => useSearchQuery(jest.fn()));
        act(() => result.current.handleInputFocus());
        expect(result.current.focused).toBe(true);
    });

    it('should not submit when value length is below minQueryLength', () => {
        const queryFn = jest.fn();
        const { result } = renderHook(() => useSearchQuery(queryFn, { minQueryLength: 3 }));

        act(() => {
            result.current.handleInputChange({
                target: { value: 'ab' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        expect(queryFn).not.toHaveBeenCalled();
    });

    it('should submit when value length meets minQueryLength', () => {
        const queryFn = jest.fn();
        const { result } = renderHook(() => useSearchQuery(queryFn, { minQueryLength: 2 }));

        act(() => {
            result.current.handleInputChange({
                target: { value: 'abc' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        expect(queryFn).toHaveBeenCalledWith('abc');
    });

    it('should clear query result when input is empty', () => {
        const { result } = renderHook(() => useSearchQuery(jest.fn()));

        act(() => result.current.setQueryResult([{ id: 1 } as any]));
        expect(result.current.queryResult).toHaveLength(1);

        act(() => {
            result.current.handleInputChange({
                target: { value: '' },
            } as React.ChangeEvent<HTMLInputElement>);
        });

        expect(result.current.queryResult).toEqual([]);
    });

    it('should handle key down Escape to unfocus', () => {
        const { result } = renderHook(() => useSearchQuery(jest.fn()));
        act(() => result.current.handleInputFocus());
        expect(result.current.focused).toBe(true);

        act(() => {
            result.current.handleKeyDown({ key: 'Escape' } as React.KeyboardEvent);
        });
        expect(result.current.focused).toBe(false);
    });

    it('should not unfocus on non-Escape key', () => {
        const { result } = renderHook(() => useSearchQuery(jest.fn()));
        act(() => result.current.handleInputFocus());

        act(() => {
            result.current.handleKeyDown({ key: 'Enter' } as React.KeyboardEvent);
        });
        expect(result.current.focused).toBe(true);
    });
});
