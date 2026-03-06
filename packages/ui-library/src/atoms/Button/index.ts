/**
 * Button Component Export - Revolutionary Enhanced Tree-Shakable Architecture
 * 
 * Revolutionary barrel export for atomic Button components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Enhanced Tree-Shakable Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Button';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseButton } from './Button.base';
export { default as InteractiveButton } from './Button.interactive';
export { default as AnimatedButton } from './Button.animated';

// Unified component - Most common features (NEW)
export { default as Button } from './Button.unified';

// Combined components - Common feature combinations (NEW)
export { default as InteractiveValidatedButton } from './Button.interactive-validated';

// Layer 3 specialized components - Advanced features (NEW)
export { default as ValidatedButton } from './Button.validated';
export { DataButtonComponent as DataButton } from './Button.data';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseButtonProps,
    ButtonVariant
} from './interfaces/IButton.base';
export type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
export type { IAnimatedButtonProps } from './interfaces/IButton.animated';

// Layer 3 specialized component interfaces (NEW)
export type { IValidatedButtonProps, IValidatedButtonState } from './Button.validated';
export type { IDataButtonProps, IDataButtonState } from './Button.data';

// Unified component interfaces (NEW)
export type { IButtonProps, IButtonState } from './Button.unified';

// Combined component interfaces (NEW)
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
