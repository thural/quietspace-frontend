import { renderHook, act } from '@testing-library/react';
import useMultiSelect from '@/services/hook/shared/useMultiSelect';

describe('useMultiSelect', () => {
    it('should initialize with empty selection', () => {
        const { result } = renderHook(() => useMultiSelect());
        expect(result.current.selectedItems).toEqual([]);
    });

    it('should add item when toggling unselected item', () => {
        const { result } = renderHook(() => useMultiSelect<string>());
        act(() => result.current.toggleSelection('a'));
        expect(result.current.selectedItems).toEqual(['a']);
    });

    it('should remove item when toggling already selected item', () => {
        const { result } = renderHook(() => useMultiSelect<string>());
        act(() => result.current.toggleSelection('a'));
        act(() => result.current.toggleSelection('a'));
        expect(result.current.selectedItems).toEqual([]);
    });

    it('should handle multiple selections', () => {
        const { result } = renderHook(() => useMultiSelect<string>());
        act(() => result.current.toggleSelection('a'));
        act(() => result.current.toggleSelection('b'));
        act(() => result.current.toggleSelection('c'));
        expect(result.current.selectedItems).toEqual(['a', 'b', 'c']);
    });

    it('should set selected items directly', () => {
        const { result } = renderHook(() => useMultiSelect<string>());
        act(() => result.current.setSelectedItems(['x', 'y']));
        expect(result.current.selectedItems).toEqual(['x', 'y']);
    });
});
