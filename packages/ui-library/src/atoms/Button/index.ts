/**
 * Button Component Export - Hybrid Component Architecture
 * 
 * Hybrid barrel export combining inheritance-based development with 
 * composition-based production optimization for maximum benefits.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Hybrid Component Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Button';

// 🏗️ Hybrid Architecture Components - Inheritance-based for Development
export { default as BaseButton } from './Button.base';
export { default as ValidatedButton } from './Button.validated';
export { default as DataButton } from './Button.data';

// 📦 Production Components - Composition-based for Performance
export { default as Button } from './Button.unified';

// Combined components - Common feature combinations
export { default as InteractiveValidatedButton } from './Button.interactive-validated';

// 🏗️ Hybrid Architecture Interfaces - Development Components
export type { IBaseButtonState } from './Button.base';
export type { IBaseButtonProps } from './interfaces/IButton.base';
export type { IValidatedButtonProps, IValidatedButtonState } from './Button.validated';
export type { IDataButtonProps, IDataButtonState } from './Button.data';

// 📦 Production Interfaces - Performance Components
export type { IButtonProps, IButtonState } from './Button.unified';

// Combined component interfaces
export type { IInteractiveValidatedButtonProps, IInteractiveValidatedButtonState } from './Button.interactive-validated';

// Legacy interface exports for backward compatibility
export type {
    IButtonProps as ILegacyButtonProps,
    IButtonStyleConfig,
    IButtonState as ILegacyButtonState,
    IIconButtonProps,
    IButtonGroupItem,
    IButtonGroupProps,
    IFloatingButtonProps,
    ILoadingButtonProps
} from './interfaces';

// Style exports
export {
    createButtonStyles,
    createInteractiveButtonStyles
} from './styles';
