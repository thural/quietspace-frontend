import { renderHook } from '@testing-library/react';
import React from 'react';
import useComponentHeight from '@/services/hook/shared/useComponentHeight';

describe('useComponentHeight', () => {
    it('should return 0 when ref is null', () => {
        const ref = React.createRef<HTMLElement>();
        const { result } = renderHook(() => useComponentHeight(ref));
        expect(result.current).toBe(0);
    });

    it('should measure clientHeight when ref has current', () => {
        const element = document.createElement('div');
        Object.defineProperty(element, 'clientHeight', { value: 150 });
        const ref = { current: element } as React.RefObject<HTMLElement>;

        const { result } = renderHook(() => useComponentHeight(ref));
        expect(result.current).toBe(150);
    });
});
