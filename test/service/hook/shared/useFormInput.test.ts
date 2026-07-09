import { renderHook, act } from '@testing-library/react';
import useFormInput from '@/services/hook/shared/useFormInput';

describe('useFormInput', () => {
    it('should initialize with the provided value', () => {
        const { result } = renderHook(() => useFormInput('hello'));
        expect(result.current.value).toBe('hello');
    });

    it('should update value on handleChange', () => {
        const { result } = renderHook(() => useFormInput(''));
        act(() => {
            result.current.handleChange({
                target: { value: 'new value' },
                preventDefault: jest.fn(),
                stopPropagation: jest.fn(),
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });
        expect(result.current.value).toBe('new value');
    });

    it('should prevent default when preventDefault is true', () => {
        const preventDefault = jest.fn();
        const stopPropagation = jest.fn();
        const { result } = renderHook(() => useFormInput(''));

        act(() => {
            result.current.handleChange({
                target: { value: 'test' },
                preventDefault,
                stopPropagation,
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        expect(preventDefault).toHaveBeenCalled();
        expect(stopPropagation).toHaveBeenCalled();
    });

    it('should not prevent default when preventDefault is false', () => {
        const preventDefault = jest.fn();
        const { result } = renderHook(() => useFormInput('', { preventDefault: false }));

        act(() => {
            result.current.handleChange({
                target: { value: 'test' },
                preventDefault,
            } as unknown as React.ChangeEvent<HTMLInputElement>);
        });

        expect(preventDefault).not.toHaveBeenCalled();
    });

    it('should set value directly via setValue', () => {
        const { result } = renderHook(() => useFormInput(''));
        act(() => result.current.setValue('direct'));
        expect(result.current.value).toBe('direct');
    });
});
