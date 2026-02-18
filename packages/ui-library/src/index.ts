/**
 * QuietSpace UI Library - Atomic Design Structure
 * 
 * Enterprise UI component library organized with atomic design principles.
 * This provides a single entry point for all component imports with
 * tree-shaking support and clear categorization.
 */

// Test component for validation
export * from './atoms/TestComponent';

// Organisms - Complex component combinations (Phase 3 Complete)
export * from './organisms';

// Templates - Page-level layouts (Phase 4 Starting)
export * from './templates';

// Theme provider and utilities
export * from './styles';

// Utilities and helpers (only working ones)
export * from './utils/theme-utils';

// Other modules will be added as they are properly migrated
// export * from './atoms';
// export * from './molecules';
// export * from './utils';
// export * from './hooks';
// export * from './components';
