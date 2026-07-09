import { renderHook, act } from '@testing-library/react';
import useHoverState from '@/services/hook/shared/useHoverState';

describe('useHoverState', () => {
    it('should initialize with isHovering as false', () => {
        const { result } = renderHook(() => useHoverState());
        expect(result.current.isHovering).toBe(false);
    });

    it('should set isHovering to true on handleMouseOver', () => {
        const { result } = renderHook(() => useHoverState());
        act(() => result.current.handleMouseOver());
        expect(result.current.isHovering).toBe(true);
    });

    it('should set isHovering to false on handleMouseOut', () => {
        const { result } = renderHook(() => useHoverState());
        act(() => result.current.handleMouseOver());
        act(() => result.current.handleMouseOut());
        expect(result.current.isHovering).toBe(false);
    });
});
