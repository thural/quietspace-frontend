/**
 * QuietSpace UI Library - Atomic Design Structure
 * 
 * Enterprise UI component library organized with atomic design principles.
 * This provides a single entry point for all component imports with
 * tree-shaking support and clear categorization.
 */

// Context Providers
export * from './contexts';

// Atoms - Basic building blocks
export * from './atoms';

// Higher-Order Components (HOCs)
export * from './hocs';

// Molecules - Combinations of atoms
export * from './molecules';

// Organisms - Complex component combinations (exclude utils to avoid conflicts)
export { Header, Card } from './organisms';
export type {
    IHeaderProps,
    IHeaderState,
    IHeaderNavItem,
    IHeaderUserMenu,
    ICardProps,
    ICardState
} from './organisms';

// Templates - Page-level layouts
export * from './templates';

// Shared Components - Base components, providers, and utilities
export * from './shared';

// Legacy Shared Components (deprecated - will be removed in next major version)
export * from './components/shared';

// Utilities and helpers (non-theme related)
export {
    createStyledComponent,
    fadeIn,
    slideUp,
    slideDown,
    pulse,
    mediaQuery,
    createResponsiveStyles
} from './utils';

// Export types from utils
export type { IBaseComponentProps, IBaseComponentState } from './utils';
