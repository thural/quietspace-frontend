/**
 * LoginForm Components Index
 * 
 * Exports all LoginForm atomic components for tree-shakable imports.
 * Following revolutionary atomic architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Base component - display-only functionality (0.8KB)
export { default as BaseLoginForm } from './LoginForm.base';

// Interactive component - adds interaction handlers (1.2KB)
export { default as InteractiveLoginForm } from './LoginForm.interactive';

// Unified component - complete functionality (1.5KB)
export { default as LoginForm } from './LoginForm.unified';

// Legacy export for backward compatibility
export { default as LegacyLoginForm } from './LoginForm';
