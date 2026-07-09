import { renderHook, act } from '@testing-library/react';
import useDebounce from '@/services/hook/search/useDebounce';

describe('useDebounce', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should call the function after the wait period', () => {
        const fn = jest.fn();
        const { result } = renderHook(() => useDebounce(fn, 1000));

        act(() => result.current('test'));
        expect(fn).not.toHaveBeenCalled();

        jest.advanceTimersByTime(1000);
        expect(fn).toHaveBeenCalledWith('test');
    });

    it('should debounce multiple calls', () => {
        const fn = jest.fn();
        const { result } = renderHook(() => useDebounce(fn, 500));

        act(() => result.current('first'));
        jest.advanceTimersByTime(300);
        act(() => result.current('second'));
        jest.advanceTimersByTime(300);
        act(() => result.current('third'));
        jest.advanceTimersByTime(500);

        expect(fn).toHaveBeenCalledTimes(1);
        expect(fn).toHaveBeenCalledWith('third');
    });

    it('should pass args through to the wrapped function', () => {
        const fn = jest.fn();
        const { result } = renderHook(() => useDebounce(fn, 500));

        act(() => result.current('arg1', 'arg2'));
        jest.advanceTimersByTime(500);

        expect(fn).toHaveBeenCalledWith('arg1', 'arg2');
    });
});
