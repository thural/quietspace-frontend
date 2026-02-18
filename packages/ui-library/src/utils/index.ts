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
    createThemeAwareStyles
} from './emotion-utils';

// Theme utilities
export {
    ThemeTokenHelper,
    ThemedComponent,
    ThemeTokenMixin,
    type ComponentSize,
    type ComponentVariant
} from './themeTokenHelpers';

// Individual theme utility functions
export {
    getSpacing,
    getColor,
    getRadius,
    getBorderWidth,
    getShadow,
    getTransition,
    getBreakpoint,
    getTypography,
    getComponentSize,
    getSkeletonStyles,
    getSizeBasedSpacing,
    getFocusStyles,
    getButtonVariantStyles,
    getSizeStyles
} from './utils';
