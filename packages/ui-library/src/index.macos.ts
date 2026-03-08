/**
 * macOS Platform Entry Point
 * 
 * Exports macOS-specific implementations of all components.
 * Automatically selected when PLATFORM=macos.
 */

// 🎯 MACOS COMPONENT EXPORTS
export { default as Button } from './components/Button/Button.macos';
export { default as BaseButton } from './components/Button/BaseButton.shared';

// 🎯 MACOS INTERFACE EXPORTS
export type { IMacOSButtonProps } from './components/Button/interfaces/Button.macos';
export type { IBaseButtonProps } from './components/Button/interfaces/BaseButton.shared';

// 🎯 MACOS FEATURE EXPORTS
export { featureGuard } from './shared/decorators/featureGuard';

// 🎯 MACOS UTILITIES
export * from './shared/utils';
