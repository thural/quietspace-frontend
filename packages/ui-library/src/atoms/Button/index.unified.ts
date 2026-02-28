/**
 * Unified Button Component Index - Consolidated
 * 
 * Consolidates exports from all button implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Button, Button as UnifiedButton } from './Button.unified';

// Consolidated interfaces
export {
  type IButtonProps,
  type IButtonState,
  type IButtonStyleConfig,
  type IButtonVariantConfig,
  type IButtonSizeConfig,
  type ButtonVariant,
  type ButtonType,
  BUTTON_SIZE_MAP,
  DEFAULT_BUTTON_CONFIG,
  BUTTON_VARIANT_CONFIGS,
  BUTTON_SIZE_CONFIGS
} from './interfaces/IButton.unified';

// Consolidated styles
export {
  createButtonStyles,
  createBaseButtonStyles,
  createVariantStyles,
  createSizeStyles,
  createModifierStyles,
  createResponsiveStyles,
  createAccessibilityStyles,
  createButtonGroupStyles
} from './Button.unified.styles';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as ButtonOriginal } from './Button';
export { default as ButtonClass } from './ButtonClass';
export { default as ButtonClassNew } from './ButtonClassNew';

// Legacy interfaces for backward compatibility
export type { IButtonProps as IButtonPropsLegacy } from './interfaces/IButton';

// Default export for convenience
export { default } from './Button.unified';
