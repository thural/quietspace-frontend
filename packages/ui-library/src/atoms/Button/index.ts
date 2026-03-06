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
export { default as ValidatedButton } from './Button.validated';
export { default as DataButton } from './Button.data';

// Unified component - Most common features (NEW)
export { default as Button } from './Button.unified';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseButtonProps,
    ButtonVariant
} from './interfaces/IButton.base';
export type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
export type { IAnimatedButtonProps } from './interfaces/IButton.animated';
export type { IValidatedButtonProps } from './interfaces/IButton.validated';
export type {
    IDataButtonProps,
    IDataState,
    DataFetchCallback
} from './interfaces/IButton.data';

// Unified component interfaces (NEW)
export type { IButtonProps, IButtonState } from './Button.unified';

// Legacy interface exports for backward compatibility
export type {
    IButtonProps as ILegacyButtonProps,
    IButtonStyleConfig,
    IButtonState as ILegacyButtonState,
    IIconButtonProps,
    IButtonGroupItem,
    IButtonGroupProps,
    IFloatingButtonProps
} from './interfaces';

// Style exports
export {
    createButtonStyles,
    createInteractiveButtonStyles
} from './styles';
