import { renderHook } from '@testing-library/react';
import usePlaceholderCount from '@/services/hook/shared/usePlaceholderCount';

describe('usePlaceholderCount', () => {
    it('should calculate placeholders based on window height', () => {
        window.innerHeight = 1000;
        const { result } = renderHook(() => usePlaceholderCount(200));
        expect(result.current).toBe(5);
    });

    it('should round up for partial placeholders', () => {
        window.innerHeight = 900;
        const { result } = renderHook(() => usePlaceholderCount(200));
        expect(result.current).toBe(5);
    });

    it('should return 0 for zero height', () => {
        window.innerHeight = 0;
        const { result } = renderHook(() => usePlaceholderCount(200));
        expect(result.current).toBe(0);
    });
});
