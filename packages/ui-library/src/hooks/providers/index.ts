/**
 * Providers Components Index.
 *
 * Exports all provider components from the shared UI library.
 */

// Theme providers - local implementation
export {
    ThemeProvider,
    useTheme,
    useThemeContext
} from '../../styles/theme-context';

// DI providers - local implementation (commented out until migrated)
// export {
//     DIProvider,
//     useDIContainer,
//     useDIContext,
//     useService,
//     useTryService,
//     useHasService,
//     useDIScope
// } from './DIProvider';
