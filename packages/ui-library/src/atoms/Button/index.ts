/**
 * Button Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Button components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Button';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseButton } from './Button.base';
export { default as InteractiveButton } from './Button.interactive';
export { default as AnimatedButton } from './Button.animated';
export { default as ValidatedButton } from './Button.validated';
export { default as DataButton } from './Button.data';

// Button variants (legacy)
export { default as IconButton } from './IconButton';
export { default as ButtonGroup } from './ButtonGroup';
export { default as FloatingButton } from './FloatingButton';
export { default as LoadingButton } from './LoadingButton';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type { IBaseButtonProps, ButtonVariant, ButtonType } from './interfaces/IButton.base';
export type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
export type { IAnimatedButtonProps } from './interfaces/IButton.animated';
export type { IValidatedButtonProps } from './interfaces/IButton.validated';
export type { IDataButtonProps } from './interfaces/IButton.data';

// Legacy interface exports for backward compatibility
export type {
    IButtonProps,
    IButtonState,
    IButtonStyleConfig,
    IIconButtonProps,
    IButtonGroupItem,
    IButtonGroupProps,
    IFloatingButtonProps,
    ILoadingButtonProps
} from './interfaces';

// Style exports
export {
    createButtonStyles,
    createBaseButtonStyles,
    createVariantStyles,
    createSizeStyles,
    createModifierStyles,
    createResponsiveStyles
} from './Button.styles';
