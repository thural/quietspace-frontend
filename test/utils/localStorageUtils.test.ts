import { getLocalThemeMode, setLocalThemeMode } from '@/utils/localStorageUtils';

describe('localStorageUtils', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    describe('getLocalThemeMode', () => {
        it('should return false when theme is not set', () => {
            expect(getLocalThemeMode()).toBe(false);
        });

        it('should return false when theme is set to "false"', () => {
            localStorage.setItem('theme', 'false');
            expect(getLocalThemeMode()).toBe(false);
        });

        it('should return true when theme is set to "true"', () => {
            localStorage.setItem('theme', 'true');
            expect(getLocalThemeMode()).toBe(true);
        });
    });

    describe('setLocalThemeMode', () => {
        it('should set theme to "true" in localStorage', () => {
            setLocalThemeMode(true);
            expect(localStorage.getItem('theme')).toBe('true');
        });

        it('should set theme to "false" in localStorage', () => {
            setLocalThemeMode(false);
            expect(localStorage.getItem('theme')).toBe('false');
        });
    });
});
