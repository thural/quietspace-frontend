/**
 * Enterprise Styled Components Utilities - Emotion CSS Version
 * 
 * Utility functions for creating Emotion CSS styles that integrate
 * with the QuietSpace enterprise theme system.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Get theme spacing value
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} [value] - Spacing value or factor name
 * @returns {string} CSS spacing value
 */
export const getSpacing = (theme: ThemeTokens, value?: string | number): string => {
    if (typeof value === 'number') {
        return `${value}px`;
    }
    if (typeof value === 'string' && theme.spacing[value as keyof typeof theme.spacing]) {
        return theme.spacing[value as keyof typeof theme.spacing];
    }
    return theme.spacing.md;
};

/**
 * Get theme color by path
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} path - Color path (e.g., 'brand.500', 'text.primary')
 * @returns {string} CSS color value
 */
export const getColor = (theme: ThemeTokens, path: string): string => {
    const keys = path.split('.');
    let value: any = theme.colors;

    for (const key of keys) {
        value = value?.[key];
    }

    return value || '#000000';
};

/**
 * Get theme typography value
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} path - Typography path (e.g., 'fontSize.base', 'fontWeight.medium')
 * @returns {string} CSS typography value
 */
export const getTypography = (theme: ThemeTokens, path: string): string => {
    const keys = path.split('.');
    let value: any = theme.typography;

    for (const key of keys) {
        value = value?.[key];
    }

    return value || '';
};

/**
 * Get theme radius value
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [size='md'] - Radius size name
 * @returns {string} CSS radius value
 */
export const getRadius = (theme: ThemeTokens, size: string = 'md'): string => {
    return theme.radius[size as keyof typeof theme.radius] || theme.radius.md;
};

/**
 * Get theme shadow value
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [type='md'] - Shadow type name
 * @returns {string} CSS shadow value
 */
export const getShadow = (theme: ThemeTokens, type: string = 'md'): string => {
    return theme.shadows[type as keyof typeof theme.shadows] || theme.shadows.md;
};

/**
 * Get theme transition value
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [properties='all'] - CSS properties to transition
 * @param {string} [duration] - Transition duration
 * @param {string} [easing] - Transition easing function
 * @returns {string} CSS transition value
 */
export const getTransition = (
    theme: ThemeTokens,
    properties: string = 'all',
    duration?: string,
    easing?: string
): string => {
    const dur = duration || theme.animation.duration.normal;
    const eas = easing || theme.animation.easing.ease;
    return `${properties} ${dur} ${eas}`;
};

/**
 * Get theme border width value
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [size='sm'] - Border width size name
 * @returns {string} CSS border width value
 */
export const getBorderWidth = (theme: ThemeTokens, size: string = 'sm'): string => {
    const borderWidths: Record<string, string> = {
        xs: '1px',
        sm: '2px',
        md: '3px',
        lg: '4px',
        xl: '5px'
    };
    return borderWidths[size] || borderWidths.sm;
};

/**
 * Get focus styles for interactive elements
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [color='brand.500'] - Focus color path
 * @returns {string} CSS focus styles
 */
export const getFocusStyles = (theme: ThemeTokens, color: string = 'brand.500'): string => {
    return `
        &:focus {
            outline: 2px solid ${getColor(theme, color)};
            outline-offset: 2px;
        }
        
        &:focus-visible {
            outline: 2px solid ${getColor(theme, color)};
            outline-offset: 2px;
        }
    `;
};

/**
 * Get disabled styles for interactive elements
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS disabled styles
 */
export const getDisabledStyles = (theme: ThemeTokens): string => {
    return `
        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            pointer-events: none;
        }
    `;
};

/**
 * Create responsive styles using theme breakpoints
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} styles - Responsive style definitions
 * @returns {string} CSS with responsive media queries
 */
export const createResponsiveStyles = (
    theme: ThemeTokens,
    styles: {
        xs?: string;
        sm?: string;
        md?: string;
        lg?: string;
        xl?: string;
    }
): string => {
    let responsiveCSS = '';

    if (styles.xs) {
        responsiveCSS += css`
            @media (max-width: ${theme.breakpoints.xs}) {
                ${styles.xs}
            }
        `;
    }

    if (styles.sm) {
        responsiveCSS += css`
            @media (max-width: ${theme.breakpoints.sm}) {
                ${styles.sm}
            }
        `;
    }

    if (styles.md) {
        responsiveCSS += css`
            @media (max-width: ${theme.breakpoints.md}) {
                ${styles.md}
            }
        `;
    }

    if (styles.lg) {
        responsiveCSS += css`
            @media (max-width: ${theme.breakpoints.lg}) {
                ${styles.lg}
            }
        `;
    }

    if (styles.xl) {
        responsiveCSS += css`
            @media (max-width: ${theme.breakpoints.xl}) {
                ${styles.xl}
            }
        `;
    }

    return responsiveCSS;
};

/**
 * Create layout styles from props
 * @param {Object} props - Layout props
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS layout styles
 */
export const layoutPropsToStyles = (props: any, theme: ThemeTokens): string => {
    const styles: string[] = [];

    if (props.display) {
        styles.push(`display: ${props.display};`);
    }

    if (props.width || props.w) {
        styles.push(`width: ${getSpacing(theme, props.width || props.w)};`);
    }

    if (props.height || props.h) {
        styles.push(`height: ${getSpacing(theme, props.height || props.h)};`);
    }

    if (props.margin || props.m) {
        styles.push(`margin: ${getSpacing(theme, props.margin || props.m)};`);
    }

    if (props.padding || props.p) {
        styles.push(`padding: ${getSpacing(theme, props.padding || props.p)};`);
    }

    if (props.flexDirection) {
        styles.push(`flex-direction: ${props.flexDirection};`);
    }

    if (props.alignItems) {
        styles.push(`align-items: ${props.alignItems};`);
    }

    if (props.justifyContent) {
        styles.push(`justify-content: ${props.justifyContent};`);
    }

    return styles.join(' ');
};

/**
 * Create typography styles from props
 * @param {Object} props - Typography props
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS typography styles
 */
export const typographyPropsToStyles = (props: any, theme: ThemeTokens): string => {
    const styles: string[] = [];

    if (props.fontSize) {
        styles.push(`font-size: ${getTypography(theme, `fontSize.${props.fontSize}`)};`);
    }

    if (props.fontWeight) {
        styles.push(`font-weight: ${getTypography(theme, `fontWeight.${props.fontWeight}`)};`);
    }

    if (props.fontFamily) {
        styles.push(`font-family: ${getTypography(theme, `fontFamily.${props.fontFamily}`)};`);
    }

    if (props.lineHeight) {
        styles.push(`line-height: ${getTypography(theme, `lineHeight.${props.lineHeight}`)};`);
    }

    if (props.color) {
        styles.push(`color: ${getColor(theme, props.color)};`);
    }

    return styles.join(' ');
};

/**
 * Create flex styles from props
 * @param {Object} props - Flex props
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS flex styles
 */
export const flexPropsToStyles = (props: any, theme: ThemeTokens): string => {
    const styles: string[] = [];

    if (props.wrap) {
        styles.push(`flex-wrap: ${props.wrap};`);
    }

    if (props.grow) {
        styles.push(`flex-grow: ${props.grow};`);
    }

    if (props.shrink) {
        styles.push(`flex-shrink: ${props.shrink};`);
    }

    if (props.basis) {
        styles.push(`flex-basis: ${getSpacing(theme, props.basis)};`);
    }

    return styles.join(' ');
};

/**
 * Get input field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [size='md'] - Input size
 * @returns {Object} Input field style object
 */
export const getInputFieldStyles = (theme: ThemeTokens, size: string = 'md'): Record<string, string> => {
    const sizeMap = {
        sm: { padding: `${theme.spacing.xs} ${theme.spacing.sm}`, fontSize: theme.typography.fontSize.sm },
        md: { padding: `${theme.spacing.sm} ${theme.spacing.md}`, fontSize: theme.typography.fontSize.base },
        lg: { padding: `${theme.spacing.md} ${theme.spacing.lg}`, fontSize: theme.typography.fontSize.lg }
    };

    const styles = sizeMap[size as keyof typeof sizeMap] || sizeMap.md;

    return {
        ...styles,
        border: `1px solid ${theme.colors.border.light}`,
        borderRadius: theme.radius.sm,
        backgroundColor: theme.colors.background.primary,
        color: theme.colors.text.primary,
        fontFamily: theme.typography.fontFamily.sans,
        transition: `${theme.animation.duration.normal} ${theme.animation.easing.ease}`
    };
};

/**
 * Get container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [variant='card'] - Container variant
 * @returns {Object} Container style object
 */
export const getContainerStyles = (theme: ThemeTokens, variant: string = 'card'): Record<string, string> => {
    const baseStyles = {
        boxSizing: 'border-box',
        transition: `${theme.animation.duration.normal} ${theme.animation.easing.ease}`
    };

    switch (variant) {
        case 'card':
            return {
                ...baseStyles,
                backgroundColor: theme.colors.background.primary,
                borderRadius: theme.radius.lg,
                boxShadow: theme.shadows.sm,
                padding: theme.spacing.lg
            };
        case 'modal':
            return {
                ...baseStyles,
                backgroundColor: theme.colors.background.primary,
                borderRadius: theme.radius.lg,
                boxShadow: theme.shadows.xl,
                padding: theme.spacing.xl
            };
        case 'panel':
            return {
                ...baseStyles,
                backgroundColor: theme.colors.background.secondary,
                borderRadius: theme.radius.md,
                border: `1px solid ${theme.colors.border.light}`,
                padding: theme.spacing.md
            };
        default:
            return baseStyles;
    }
};
