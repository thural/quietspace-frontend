/**
 * Web Platform Entry Point
 * 
 * Exports web-specific implementations of all components.
 * Automatically selected when PLATFORM=web.
 */

// 🎯 WEB COMPONENT EXPORTS
export { default as Button } from './components/Button/Button.web';
export { default as BaseButton } from './components/Button/BaseButton.shared';

// 🎯 WEB INTERFACE EXPORTS
export type { IWebButtonProps } from './components/Button/interfaces/Button.web';
export type { IBaseButtonProps } from './components/Button/interfaces/BaseButton.shared';

// 🎯 WEB FEATURE EXPORTS
export { featureGuard } from './shared/decorators/featureGuard';

// 🎯 WEB UTILITIES
export * from './shared/utils';
