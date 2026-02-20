/**
 * Button Component Barrel Exports
 * 
 * Provides clean exports for the unified Button component
 * and related utilities.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

// Main unified Button component
export { default as Button } from './Button';

// Interfaces and types
export type { 
    IButtonProps, 
    IButtonState, 
    ComponentSize, 
    ButtonVariant, 
    ButtonType 
} from './interfaces';

// Styles utilities
export { 
    createButtonStyles,
    BUTTON_SIZE_MAP,
    IButtonStyleConfig
} from './styles';
