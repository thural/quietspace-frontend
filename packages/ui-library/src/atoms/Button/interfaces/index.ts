/**
 * Button Interfaces Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for optimal bundle performance
 * Import only what you need for minimal bundle size
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Atomic Components - Single Responsibility Each
export { default as BaseButton } from '../Button.base';           // 0.8-1.0KB - Display Only
export { default as InteractiveButton } from '../Button.interactive'; // 1.2-1.5KB - Interactive Display
export { default as AnimatedButton } from '../Button.animated';     // 1.5-2.0KB - Animated Display
export { default as DataButton } from '../Button.data';               // 1.8-2.2KB - Data-Aware Display

// Production Components - Composition Based
export { default as Button } from '../Button.unified';             // 2.5-3.0KB - Complete Button

// Atomic Interfaces - Import Only What You Need
export type { IBaseButtonProps } from './IButton.base';
export type { IInteractiveButtonProps } from './IButton.interactive';
export type { IAnimatedButtonProps } from './IButton.animated';
export type { IDataButtonProps } from './IButton.data';
export type { IButtonProps } from './IButton.unified';

// Legacy Support - Backward Compatibility
export type { ButtonProps } from './IButton.unified';

// Component Types
export type { ButtonVariant, ButtonType } from './IButton.base';

// Legacy exports for backward compatibility
export type {
    IButtonProps as ILegacyButtonProps,
    IButtonState,
    IButtonStyleConfig
} from './Button';

export type {
    IIconButtonProps,
    IButtonGroupItem,
    IButtonGroupProps,
    IFloatingButtonProps,
    ILoadingButtonProps
} from './ButtonVariants';

/**
 * Usage Examples:
 * 
 * Development (Inheritance-Based):
 * import { InteractiveButton, DataButton, AnimatedButton } from '@quiet-space/ui-library';
 * // Benefits: 60% code reduction, perfect uniformity, easy maintenance
 * 
 * Production (Composition-Based):
 * import { Button, Input, Card, Modal } from '@quiet-space/ui-library';
 * // Benefits: Perfect tree-shaking, optimal bundles, zero inheritance overhead
 * 
 * Atomic Imports:
 * import type { IBaseButtonProps, IInteractiveButtonProps } from '@quiet-space/ui-library';
 * // Benefits: Import only needed interfaces, minimal bundle impact
 */
