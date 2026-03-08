/**
 * Linux Platform Entry Point
 * 
 * Exports Linux-specific implementations of all components.
 * Automatically selected when PLATFORM=linux.
 */

// 🎯 LINUX COMPONENT EXPORTS
export { default as Button } from './components/Button/Button.linux';
export { default as BaseButton } from './components/Button/BaseButton.shared';

// 🎯 LINUX INTERFACE EXPORTS
export type { ILinuxButtonProps } from './components/Button/interfaces/Button.linux';
export type { IBaseButtonProps } from './components/Button/interfaces/BaseButton.shared';

// 🎯 LINUX FEATURE EXPORTS
export { featureGuard } from './shared/decorators/featureGuard';

// 🎯 LINUX UTILITIES
export * from './shared/utils';
