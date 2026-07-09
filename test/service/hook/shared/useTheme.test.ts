jest.mock('@/services/store/zustand', () => ({
    useThemeStore: jest.fn(),
}));

jest.mock('@/utils/localStorageUtils', () => ({
    getLocalThemeMode: jest.fn(),
    setLocalThemeMode: jest.fn(),
}));

jest.mock('@/theme', () => ({
    darkTheme: { colors: { background: '#000' } },
    lightTheme: { colors: { background: '#fff' } },
}));

import { renderHook, act } from '@testing-library/react';
import useTheme from '@/services/hook/shared/useTheme';
import { useThemeStore } from '@/services/store/zustand';
import { getLocalThemeMode, setLocalThemeMode } from '@/utils/localStorageUtils';
import { darkTheme, lightTheme } from '@/theme';

const mockUseThemeStore = useThemeStore as jest.Mock;
const mockGetLocalThemeMode = getLocalThemeMode as jest.Mock;
const mockSetLocalThemeMode = setLocalThemeMode as jest.Mock;

describe('useTheme', () => {
    const setThemeStore = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseThemeStore.mockReturnValue({ data: false, setThemeStore });
        mockGetLocalThemeMode.mockReturnValue(false);
    });

    it('should initialize with light theme', () => {
        const { result } = renderHook(() => useTheme());
        expect(result.current.isDarkMode).toBe(false);
        expect(result.current.theme).toBe(lightTheme);
    });

    it('should initialize with dark theme when local storage has dark mode', () => {
        mockUseThemeStore.mockReturnValue({ data: true, setThemeStore });
        mockGetLocalThemeMode.mockReturnValue(true);
        const { result } = renderHook(() => useTheme());
        expect(result.current.isDarkMode).toBe(true);
        expect(result.current.theme).toBe(darkTheme);
    });

    it('should initialize theme store from local storage', () => {
        mockGetLocalThemeMode.mockReturnValue(true);
        renderHook(() => useTheme());
        expect(setThemeStore).toHaveBeenCalledWith(true);
    });

    it('should call setThemeStore and setLocalThemeMode on setThemeMode', () => {
        const reloadSpy = jest.fn();
        Object.defineProperty(window, 'location', {
            value: { reload: reloadSpy },
            writable: true,
        });

        const { result } = renderHook(() => useTheme());
        act(() => { result.current.setThemeMode(true); });
        expect(mockSetLocalThemeMode).toHaveBeenCalledWith(true);
        expect(setThemeStore).toHaveBeenCalledWith(true);
        expect(reloadSpy).toHaveBeenCalled();
    });

    it('should expose setLocalThemeMode', () => {
        const { result } = renderHook(() => useTheme());
        expect(result.current.setLocalThemeMode).toBe(mockSetLocalThemeMode);
    });
});
