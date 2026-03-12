/**
 * Button Component Exports
 * 
 * Multiplatform Button component with RSD and native implementations.
 * Uses library-agnostic token system for consistent theming.
 */

// Main RSD implementation (web/desktop)
export { Button, type IButtonProps, type IButtonState } from './Button.rsd';

// Native implementation (mobile)
export { Button as NativeButton } from './Button.native';

// Export types for consumers (already exported above)
// Types are available from the main export
