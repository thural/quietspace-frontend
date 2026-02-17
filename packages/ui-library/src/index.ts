/**
 * QuietSpace UI Library - Atomic Design Structure
 * 
 * Enterprise UI component library organized with atomic design principles.
 * This provides a single entry point for all component imports with
 * tree-shaking support and clear categorization.
 */

// Test component for validation
export * from './atoms/TestComponent';

// Atoms - Basic building blocks
export * from './atoms';

// Molecules - Combinations of atoms
export * from './molecules';

// Organisms - Complex sections
export * from './organisms';

// Templates - Page-level layouts
export * from './templates';

// Utilities and helpers
export * from './utils';

// Styles and theming
export * from './styles';

// Hooks for React integration
export * from './hooks';

// Legacy exports for backward compatibility
export * from './components';
