import { jest } from '@jest/globals';
import { StorageUtils } from '@/modules/utils/storage';

const { getLocalThemeMode, setLocalThemeMode } = StorageUtils;

describe('localStorageUtils', () => {
    afterEach(() => {
        localStorage.clear();
    });

    describe('getLocalThemeMode', () => {
        it('returns false when no theme is stored', () => {
            expect(getLocalThemeMode()).toBe(false);
        });

        it('returns false when theme is "false"', () => {
            localStorage.setItem('theme', 'false');
            expect(getLocalThemeMode()).toBe(false);
        });

        it('returns true for the string "null"', () => {
            localStorage.setItem('theme', 'null');
            expect(getLocalThemeMode()).toBe(true);
        });

        it('returns true when theme is "true"', () => {
            localStorage.setItem('theme', 'true');
            expect(getLocalThemeMode()).toBe(true);
        });

        it('returns true for any non-false, non-null value', () => {
            localStorage.setItem('theme', 'dark');
            expect(getLocalThemeMode()).toBe(true);
        });
    });

    describe('setLocalThemeMode', () => {
        it('stores the stringified boolean in localStorage', () => {
            setLocalThemeMode(true);
            expect(localStorage.getItem('theme')).toBe('true');

            setLocalThemeMode(false);
            expect(localStorage.getItem('theme')).toBe('false');
        });
    });
});
