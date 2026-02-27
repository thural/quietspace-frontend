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

// Interface exports
export type {
    IButtonProps,
    IButtonState,
    IButtonStyleConfig,
    ButtonVariant,
    ButtonType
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
