/**
 * iOS Platform Entry Point
 * 
 * Exports iOS-specific implementations of all components.
 * Automatically selected when PLATFORM=ios.
 */

// 🎯 IOS COMPONENT EXPORTS
export { default as Button } from './components/Button/Button.ios';
export { default as BaseButton } from './components/Button/BaseButton.shared';

// 🎯 IOS INTERFACE EXPORTS
export type { IIOSButtonProps } from './components/Button/interfaces/Button.ios';
export type { IBaseButtonProps } from './components/Button/interfaces/BaseButton.shared';

// 🎯 IOS FEATURE EXPORTS
export { featureGuard } from './shared/decorators/featureGuard';

// 🎯 IOS UTILITIES
export * from './shared/utils';
