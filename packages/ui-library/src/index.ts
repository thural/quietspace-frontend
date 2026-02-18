/**
 * QuietSpace UI Library - Atomic Design Structure
 * 
 * Enterprise UI component library organized with atomic design principles.
 * This provides a single entry point for all component imports with
 * tree-shaking support and clear categorization.
 */

// Atoms - Basic building blocks
export * from './atoms';

// Molecules - Combinations of atoms
export * from './molecules';

// Organisms - Complex component combinations (exclude utils to avoid conflicts)
export { Header, Card } from './organisms';
export { default as Modal } from './organisms/Modal';
export { default as Form } from './organisms/Form';
export type {
    IHeaderProps,
    IHeaderState,
    IHeaderNavItem,
    IHeaderUserMenu,
    ICardProps,
    ICardState,
    IModalProps,
    IModalState,
    IModalAction,
    IFormProps,
    IFormState,
    IFormField,
    IFormAction
} from './organisms';

// Templates - Page-level layouts
export * from './templates';

// Shared Components - Moved from main-app
export * from './components/shared';

// Theme provider and utilities
export { ThemeProvider, useTheme, useThemeContext } from './styles';

// Export types from styles
export type { ThemeProviderProps, ThemeContextValue } from './styles';

// Utilities and helpers
export {
    createStyledComponent,
    animations,
    media,
    getSpacing,
    getColor,
    getTypography,
    getRadius,
    getShadow,
    getBorderWidth,
    getTransition,
    getBreakpoint,
    createResponsiveStyles,
    createButtonStyles,
    createFocusRingStyles,
    createDisabledStyles,
    createHoverStyles,
    createActiveStyles,
    combineStyles,
    createConditionalStyles,
    createThemeAwareStyles,
    getButtonVariantStyles,
    getSizeStyles,
    getFocusStyles
} from './utils';

// Export types from utils
export type { IBaseComponentProps, IBaseComponentState } from './utils';

// Export theme types for main app compatibility
export type {
    EnhancedTheme
} from './utils/theme-utils';

// Export useThemeTokens hook for main app compatibility
export { useThemeTokens } from './hooks';
