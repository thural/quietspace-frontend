/**
 * QuietSpace UI Library - Atomic Design Structure
 * 
 * Enterprise UI component library organized with atomic design principles.
 * This provides a single entry point for all component imports with
 * tree-shaking support and clear categorization.
 */

// Test component for validation
export * from './atoms/TestComponent';

// Atoms - Basic building blocks (only properly migrated ones)
export * from './atoms/Container';

// Theme provider and utilities
export * from './styles';

// Utilities and helpers (only working ones)
export * from './utils/theme-utils';

// Other modules will be added as they are properly migrated
// export * from './molecules';
// export * from './organisms';
// export * from './templates';
// export * from './utils';
// export * from './hooks';
// export * from './components';
