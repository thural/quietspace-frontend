/**
 * Button Interfaces Index
 * 
 * Revolutionary atomic architecture with generalized interfaces
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy exports for backward compatibility
export type {
    IButtonProps,
    IButtonState,
    IButtonStyleConfig,
    ButtonVariant,
    ButtonType
} from './IButton';

export type {
    IIconButtonProps,
    IButtonGroupItem,
    IButtonGroupProps,
    IFloatingButtonProps,
    ILoadingButtonProps
} from './ButtonVariants';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type { IBaseButtonProps } from './IButton.base';
export type { IInteractiveButtonProps } from './IButton.interactive';
export type { IAnimatedButtonProps } from './IButton.animated';

// Complete interface
export type { IButtonProps as ICompleteButtonProps } from './IButton';
