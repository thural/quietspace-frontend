/**
 * UI Library Hooks Index
 * 
 * Exports all React hooks for UI integration from the UI library.
 */

// Theme hooks
export { useTheme, useThemeTokens, useThemeContext } from '../contexts/ThemeContext';

// Utility hooks
export { default as withForwardedRef } from './withForwardedRef';
export { default as withForwardedRefAndErrBoundary } from './withForwardedRefAndErrBoundary';

// Additional hooks will be added here as the UI library expands
// - useComponentSize
// - useBreakpoint
// - useMediaQuery
// - useAnimation
// - useAccessibility
