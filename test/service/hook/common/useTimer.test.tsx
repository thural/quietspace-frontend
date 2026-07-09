import { renderHook, act } from '@testing-library/react';
import { useTimer } from '@/services/hook/common/useTimer';

describe('useTimer', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should initialize with timeLeft', () => {
        const period = 60000;
        const { result } = renderHook(() => useTimer(period));

        expect(result.current.timeLeft).toBeDefined();
        expect(result.current.timeLeft.hasTimeOut).toBe(false);
    });

    it('should update timeLeft every second', () => {
        const period = 2000;
        const { result } = renderHook(() => useTimer(period));

        act(() => {
            jest.advanceTimersByTime(1000);
        });

        expect(result.current.timeLeft.seconds).toBeDefined();
    });
});
