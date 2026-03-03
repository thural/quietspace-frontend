/**
 * Button Component Export - Enterprise Architecture
 * 
 * Clean barrel export for consolidated Button component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

// Component export
export { default } from './Button';

// Button variants
export { default as IconButton } from './IconButton';
export { default as ButtonGroup } from './ButtonGroup';
export { default as FloatingButton } from './FloatingButton';
export { default as LoadingButton } from './LoadingButton';

// Interface exports
export type {
    IButtonProps,
    IButtonState,
    IButtonStyleConfig,
    ButtonVariant,
    ButtonType,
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
