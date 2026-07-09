import { renderHook, act } from '@testing-library/react';
import useNavMenu from '@/services/hook/navbar/useNavMenu';

describe('useNavMenu', () => {
    it('should initialize with display none', () => {
        const { result } = renderHook(() => useNavMenu());
        expect(result.current.display).toBe('none');
    });

    it('should toggle display to block', () => {
        const { result } = renderHook(() => useNavMenu());
        act(() => { result.current.toggleDisplay(); });
        expect(result.current.display).toBe('block');
    });

    it('should toggle display back to none', () => {
        const { result } = renderHook(() => useNavMenu());
        act(() => { result.current.toggleDisplay(); });
        act(() => { result.current.toggleDisplay(); });
        expect(result.current.display).toBe('none');
    });

    it('should hide menu', () => {
        const { result } = renderHook(() => useNavMenu());
        act(() => { result.current.toggleDisplay(); });
        act(() => { result.current.hideMenu(); });
        expect(result.current.display).toBe('none');
    });
});
