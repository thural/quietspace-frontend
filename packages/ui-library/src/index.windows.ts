/**
 * Windows Platform Entry Point
 * 
 * Exports Windows-specific implementations of all components.
 * Automatically selected when PLATFORM=windows.
 */

// 🎯 WINDOWS COMPONENT EXPORTS
export { default as Button } from './components/Button/Button.windows';
export { default as BaseButton } from './components/Button/BaseButton.shared';

// 🎯 WINDOWS INTERFACE EXPORTS
export type { IWindowsButtonProps } from './components/Button/interfaces/Button.windows';
export type { IBaseButtonProps } from './components/Button/interfaces/BaseButton.shared';

// 🎯 WINDOWS FEATURE EXPORTS
export { featureGuard } from './shared/decorators/featureGuard';

// 🎯 WINDOWS UTILITIES
export * from './shared/utils';
