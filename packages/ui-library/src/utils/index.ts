/**
 * Shared UI Utilities Index.
 *
 * Exports all UI utility functions and helpers from the shared UI library.
 */

// Styled components utilities
export { createStyledComponent } from './styledFactory';

// Animation utilities
export { animations } from './animations';

// Media query utilities
export { media } from './mediaQueries';

// Theme utilities
export {
    getSpacing,
    getColor,
    getTypography,
    getRadius,
    getShadow,
    getBorderWidth,
    getTransition,
    getBreakpoint
} from './theme-utils';

// Emotion utilities
export {
    createResponsiveStyles,
    createButtonStyles,
    createFocusRingStyles,
    createDisabledStyles,
    createHoverStyles,
    createActiveStyles,
    combineStyles,
    createConditionalStyles,
    createThemeAwareStyles,
    getButtonVariantStyles,
    getSizeStyles,
    getFocusStyles
} from './emotion-utils';

// Types
export * from './types';
