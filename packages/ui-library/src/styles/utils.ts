/**
 * Enterprise Styled Components Utilities
 * 
 * Utility functions for creating styled-components that integrate
 * with QuietSpace enterprise theme system.
 * 
 * Note: Theme utility functions now imported from @quiet-space/core-theming
 * to eliminate duplication and maintain single source of truth.
 */

import { css, CSSObject } from 'styled-components';
import { getColor, getSpacing, getTypography } from '@quiet-space/core-theming';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
    EnterpriseComponentProps,
    EnterpriseStyledProps,
    ResponsiveProps,
    SpacingProps,
    ColorProps,
    TypographyProps,
    ThemeFunction,
    CSSInterpolation
} from './types';



/**
 * Get theme radius value
 */
export const getRadius = (theme: ThemeTokens | undefined, size: keyof ThemeTokens['radius']): string => {
    return theme?.radius[size] || '0px';
};

/**
 * Get theme shadow value
 */
export const getShadow = (theme: ThemeTokens | undefined, type: keyof ThemeTokens['shadows']): string => {
    return theme?.shadows[type] || 'none';
};

/**
 * Get theme transition value
 */
export const getTransition = (theme: ThemeTokens | undefined, type: string = 'default'): string => {
    if (!theme) return '0.2s';
    return theme?.animation?.duration?.fast || '0.2s';
};

/**
 * Get theme z-index value
 */
export const getZIndex = (theme: ThemeTokens | undefined, type: string): number => {
    return 1000;
};

/**
 * Create responsive styles using theme breakpoints
 */
export const responsive = (
    theme: ThemeTokens | undefined,
    styles: Partial<ResponsiveProps>
): CSSObject => {
    const responsiveStyles: CSSObject = {};

    if (styles.mobile && theme) {
        responsiveStyles[`@media (max-width: ${theme.breakpoints.sm})`] = {
            css: styles.mobile
        };
    }

    if (styles.tablet && theme) {
        responsiveStyles[`@media (min-width: ${theme.breakpoints.sm}) and (max-width: ${theme.breakpoints.lg})`] = {
            css: styles.tablet
        };
    }

    if (styles.desktop && theme) {
        responsiveStyles[`@media (min-width: ${theme.breakpoints.lg})`] = {
            css: styles.desktop
        };
    }

    return responsiveStyles;
};

/**
 * Create spacing styles from props
 */
export const createSpacingStyles = (
    theme: ThemeTokens | undefined,
    props: Partial<SpacingProps>
): CSSObject => {
    const styles: CSSObject = {};

    const spacingProps: (keyof SpacingProps)[] = [
        'margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
        'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'
    ];

    spacingProps.forEach(prop => {
        const value = props[prop];
        if (value !== undefined) {
            const cssProp = prop.replace(/([A-Z])/g, '-$1').toLowerCase();

            if (typeof value === 'number') {
                styles[cssProp] = theme ? getSpacing(theme, value.toString()) : `${value}px`;
            } else {
                styles[cssProp] = value;
            }
        }
    });

    return styles;
};

/**
 * Create color styles from props
 */
export const createColorStyles = (
    theme: ThemeTokens | undefined,
    props: Partial<ColorProps>
): CSSObject => {
    const styles: CSSObject = {};

    if (props.color) {
        styles.color = props.color.startsWith('theme.')
            ? (theme ? getColor(theme, props.color.replace('theme.', '')) : props.color)
            : props.color;
    }

    if (props.backgroundColor) {
        styles.backgroundColor = props.backgroundColor.startsWith('theme.')
            ? (theme ? getColor(theme, props.backgroundColor.replace('theme.', '')) : props.backgroundColor)
            : props.backgroundColor;
    }

    if (props.borderColor) {
        styles.borderColor = props.borderColor.startsWith('theme.')
            ? (theme ? getColor(theme, props.borderColor.replace('theme.', '')) : props.borderColor)
            : props.borderColor;
    }

    if (props.opacity !== undefined) {
        styles.opacity = props.opacity;
    }

    return styles;
};

/**
 * Create typography styles from props
 */
export const createTypographyStyles = (
    theme: ThemeTokens | undefined,
    props: Partial<TypographyProps>
): CSSObject => {
    const styles: CSSObject = {};

    if (props.fontSize) {
        styles.fontSize = typeof props.fontSize === 'number'
            ? (theme ? getSpacing(theme, props.fontSize.toString()) : `${props.fontSize}px`)
            : props.fontSize;
    }

    if (props.fontWeight) {
        styles.fontWeight = props.fontWeight;
    }

    if (props.fontFamily) {
        styles.fontFamily = props.fontFamily;
    }

    if (props.lineHeight) {
        styles.lineHeight = typeof props.lineHeight === 'number'
            ? props.lineHeight
            : props.lineHeight;
    }

    if (props.textAlign) {
        styles.textAlign = props.textAlign;
    }

    if (props.textTransform) {
        styles.textTransform = props.textTransform;
    }

    return styles;
};

/**
 * Combine multiple style utilities
 */
export const combineStyles = (
    theme: ThemeTokens | undefined,
    props: Partial<EnterpriseComponentProps>
): CSSObject => {
    return {
        ...createSpacingStyles(theme, props),
        ...createColorStyles(theme, props),
        ...createTypographyStyles(theme, props),
        ...responsive(theme, props),
    };
};

/**
 * Create CSS function with theme integration
 */
export const themedCSS = <T = {}>(styles: ThemeFunction<T>) => css<T & EnterpriseStyledProps>;

/**
 * Create accessibility styles
 */
export const createAccessibilityStyles = (
    props: Partial<EnterpriseComponentProps>
): CSSObject => {
    const styles: CSSObject = {};

    if (props['aria-label']) {
        styles['&[aria-label]'] = {};
    }

    if (props.role) {
        styles['&[role]'] = {};
    }

    if (props.tabIndex !== undefined) {
        styles['&[tabindex]'] = {};
    }

    return styles;
};

/**
 * Create focus styles for accessibility
 */
export const createFocusStyles = (theme: ThemeTokens | undefined): CSSObject => {
    return {
        '&:focus': {
            outline: `2px solid ${theme ? getColor(theme, 'focus') : '#000000'}`,
            outlineOffset: '2px',
        },
        '&:focus-visible': {
            outline: `2px solid ${theme ? getColor(theme, 'focus') : '#000000'}`,
            outlineOffset: '2px',
        },
    };
};

/**
 * Create hover styles with theme transitions
 */
export const createHoverStyles = (
    theme: ThemeTokens | undefined,
    hoverStyles: CSSObject
): CSSObject => {
    return {
        '&:hover': {
            ...hoverStyles,
            transition: getTransition(theme, 'fast'),
        },
    };
};

/**
 * Create active styles for interaction feedback
 */
export const createActiveStyles = (
    theme: ThemeTokens | undefined,
    activeStyles: CSSObject
): CSSObject => {
    return {
        '&:active': {
            ...activeStyles,
            transition: getTransition(theme, 'fast'),
        },
    };
};

/**
 * Create disabled styles
 */
export const createDisabledStyles = (theme: ThemeTokens | undefined): CSSObject => {
    return {
        '&:disabled, &[disabled]': {
            opacity: 0.6,
            cursor: 'not-allowed',
            pointerEvents: 'none',
        },
    };
};
