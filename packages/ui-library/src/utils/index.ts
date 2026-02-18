/**
 * Shared UI Utilities Index.
 *
 * Exports all UI utility functions and helpers from the shared UI library.
 */

// Base class component
export { BaseClassComponent, type IBaseComponentProps, type IBaseComponentState } from './BaseClassComponent';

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
    getBreakpoint,
    getComponentSize,
    getSkeletonStyles,
    getSizeBasedSpacing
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

// Migration helpers for styled-components to emotion conversion
export {
    convertStyledComponentTheme,
    convertWithConfigPattern,
    convertThemeInterpolation,
    createStyledComponentsConverter,
    migrationTemplates,
    convertObjectStyles
} from './emotion-utils';

// Types
export type {
    BaseComponentProps,
    TypographyProps,
    ComponentVariant,
    ComponentSize,
    UIComponentSize,
    InteractiveProps
} from './types';
