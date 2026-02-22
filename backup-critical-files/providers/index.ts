/**
 * Providers Components Index.
 *
 * Exports all provider components from the shared UI library.
 */

// Theme providers - re-exported from core theme module
export {
    ThemeProvider,
    EnhancedThemeProvider
} from '../../../../core/modules/theming/public';

// DI providers - local implementation
export {
    DIProvider,
    useDIContainer,
    useDIContext,
    useService,
    useTryService,
    useHasService,
    useDIScope
} from './DIProvider';
