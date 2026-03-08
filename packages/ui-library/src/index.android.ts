/**
 * Android Platform Entry Point
 * 
 * Exports Android-specific implementations of all components.
 * Automatically selected when PLATFORM=android.
 */

// 🎯 ANDROID COMPONENT EXPORTS
export { default as Button } from './components/Button/Button.android';
export { default as BaseButton } from './components/Button/BaseButton.shared';

// 🎯 ANDROID INTERFACE EXPORTS
export type { IAndroidButtonProps } from './components/Button/interfaces/Button.android';
export type { IBaseButtonProps } from './components/Button/interfaces/BaseButton.shared';

// 🎯 ANDROID FEATURE EXPORTS
export { featureGuard } from './shared/decorators/featureGuard';

// 🎯 ANDROID UTILITIES
export * from './shared/utils';
