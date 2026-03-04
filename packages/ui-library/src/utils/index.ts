/**
 * Shared UI Utilities Index.
 *
 * Exports all UI utility functions and helpers from the shared UI library.
 */

// Styled components utilities
export { createStyledComponent } from './styledFactory';

// Animation utilities
export { fadeIn, slideUp, slideDown, pulse } from './animations';

// Media query utilities
export { mediaQuery, createResponsiveStyles } from './mediaQueries';

// Emotion utilities (non-theme related)
export {
    createButtonStyles,
    createFocusRingStyles,
    createDisabledStyles,
    createHoverStyles,
    createActiveStyles,
    combineStyles,
    createConditionalStyles,
    createThemeAwareStyles
} from './emotion-utils';

// Theme utilities
export {
    getSpacing,
    getColor,
    getTypography,
    getRadius,
    getBorderWidth,
    getTransition,
    getShadow,
    mapComponentSizeToFontSize
} from './utils';

// Re-export BaseComponentProps from shared for backward compatibility
export type { IBaseComponentProps, IBaseComponentState } from '../shared/base/BaseClassComponent';
