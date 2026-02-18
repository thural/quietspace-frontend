/**
 * Shared UI Utilities Index.
 *
 * Exports all UI utility functions and helpers from the shared UI library.
 */

// Styled components utilities
export { createStyledComponent } from './styledFactory';
export { BaseClassComponent } from './BaseClassComponent';
export type { IBaseComponentProps, IBaseComponentState } from './BaseClassComponent';

// Animation utilities
export { animations } from './animations';

// Media query utilities
export { media } from './mediaQueries';

// Emotion utilities (non-theme related)
export {
    createResponsiveStyles,
    createButtonStyles,
    createFocusRingStyles,
    createDisabledStyles,
    createHoverStyles,
    createActiveStyles,
    combineStyles,
    createConditionalStyles,
    createThemeAwareStyles
} from './emotion-utils';
