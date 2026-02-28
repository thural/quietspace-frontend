/**
 * Enterprise Component Utilities
 * 
 * Modern utility functions for theme integration and component styling
 * that work directly with the ThemeTokens system.
 * No legacy adapters or migration code - pure modern theme integration.
 */

import {
    LayoutProps,
    FlexProps,
    TypographyProps,
    ComponentVariant,
    ComponentSize
} from './types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Get spacing value from theme tokens or fallback
 */
export const getSpacing = (theme: ThemeTokens, value?: string | number): string => {
    if (value === undefined || value === null) return '0';

    if (typeof value === 'string') {
        // Handle direct token references
        if (theme.spacing[value as keyof typeof theme.spacing]) {
            return theme.spacing[value as keyof typeof theme.spacing];
        }
        return value;
    }

    return `${value}px`;
};

/**
 * Get color value from theme tokens or fallback
 */
export const getColor = (theme: ThemeTokens, colorPath?: string): string => {
    if (!colorPath) return 'inherit';

    // Handle brand colors (e.g., "brand.500")
    if (colorPath.startsWith('brand.')) {
        const shade = colorPath.split('.')[1];
        const brandColors = theme.colors.brand;
        return brandColors[shade as unknown as keyof typeof brandColors] || colorPath;
    }

    // Handle semantic colors
    if (colorPath.startsWith('semantic.')) {
        const semanticType = colorPath.split('.')[1] as keyof typeof theme.colors.semantic;
        return theme.colors.semantic[semanticType] || colorPath;
    }

    // Handle direct color paths
    const parts = colorPath.split('.');
    let colorValue: any = theme.colors;

    for (const part of parts) {
        if (colorValue && typeof colorValue === 'object' && part in colorValue) {
            colorValue = colorValue[part];
        } else {
            return colorPath; // Return original if path not found
        }
    }

    return typeof colorValue === 'string' ? colorValue : colorPath;
};

/**
 * Get typography value from theme tokens
 */
export const getTypography = (theme: ThemeTokens, path?: string): any => {
    if (!path) return theme.typography;

    const parts = path.split('.');
    let typoValue: any = theme.typography;

    for (const part of parts) {
        if (typoValue && typeof typoValue === 'object' && part in typoValue) {
            typoValue = typoValue[part];
        } else {
            return path;
        }
    }

    return typoValue || path;
};

/**
 * Get radius value from theme tokens
 */
export const getRadius = (theme: ThemeTokens, size?: string): string => {
    if (!size) return theme.radius.md;

    if (theme.radius[size as keyof typeof theme.radius]) {
        return theme.radius[size as keyof typeof theme.radius];
    }

    return size;
};

/**
 * Get shadow value from theme tokens
 */
export const getShadow = (theme: ThemeTokens, type?: string): string => {
    if (!type) return theme.shadows.md;

    if (theme.shadows[type as keyof typeof theme.shadows]) {
        return theme.shadows[type as keyof typeof theme.shadows];
    }

    return theme.shadows.md;
};

/**
 * Get animation duration from theme tokens
 */
export const getAnimationDuration = (theme: ThemeTokens, duration?: string): string => {
    if (!duration) return theme.animation.duration.normal;

    if (theme.animation.duration[duration as keyof typeof theme.animation.duration]) {
        return theme.animation.duration[duration as keyof typeof theme.animation.duration];
    }

    return theme.animation.duration.normal;
};

/**
 * Get animation easing from theme tokens
 */
export const getAnimationEasing = (theme: ThemeTokens, easing?: string): string => {
    if (!easing) return theme.animation.easing.ease;

    if (theme.animation.easing[easing as keyof typeof theme.animation.easing]) {
        return theme.animation.easing[easing as keyof typeof theme.animation.easing];
    }

    return theme.animation.easing.ease;
};

/**
 * Get transition value from theme animation tokens
 */
export const getTransition = (
    theme: ThemeTokens,
    properties: string = 'all',
    duration?: string,
    easing?: string
): string => {
    const durationValue = getAnimationDuration(theme, duration);
    const easingValue = getAnimationEasing(theme, easing);
    return `${properties} ${durationValue} ${easingValue}`;
};

/**
 * Convert layout props to CSS styles using modern theme tokens
 */
export const layoutPropsToStyles = (props: LayoutProps, theme: ThemeTokens): string => {
    const styles: string[] = [];

    if (props.display) styles.push(`display: ${props.display}`);
    if (props.position) styles.push(`position: ${props.position}`);
    if (props.width) styles.push(`width: ${getSpacing(theme, props.width)}`);
    if (props.height) styles.push(`height: ${getSpacing(theme, props.height)}`);
    if (props.minWidth) styles.push(`min-width: ${getSpacing(theme, props.minWidth)}`);
    if (props.minHeight) styles.push(`min-height: ${getSpacing(theme, props.minHeight)}`);
    if (props.maxWidth) styles.push(`max-width: ${getSpacing(theme, props.maxWidth)}`);
    if (props.maxHeight) styles.push(`max-height: ${getSpacing(theme, props.maxHeight)}`);

    // Margin properties
    if (props.margin) styles.push(`margin: ${getSpacing(theme, props.margin)}`);
    if (props.marginTop) styles.push(`margin-top: ${getSpacing(theme, props.marginTop)}`);
    if (props.marginRight) styles.push(`margin-right: ${getSpacing(theme, props.marginRight)}`);
    if (props.marginBottom) styles.push(`margin-bottom: ${getSpacing(theme, props.marginBottom)}`);
    if (props.marginLeft) styles.push(`margin-left: ${getSpacing(theme, props.marginLeft)}`);

    // Padding properties
    if (props.padding) styles.push(`padding: ${getSpacing(theme, props.padding)}`);
    if (props.paddingTop) styles.push(`padding-top: ${getSpacing(theme, props.paddingTop)}`);
    if (props.paddingRight) styles.push(`padding-right: ${getSpacing(theme, props.paddingRight)}`);
    if (props.paddingBottom) styles.push(`padding-bottom: ${getSpacing(theme, props.paddingBottom)}`);
    if (props.paddingLeft) styles.push(`padding-left: ${getSpacing(theme, props.paddingLeft)}`);

    return styles.join('; ');
};

/**
 * Convert flex props to CSS styles using modern theme tokens
 */
export const flexPropsToStyles = (props: FlexProps, theme: ThemeTokens): string => {
    const layoutStyles = layoutPropsToStyles(props, theme);
    const flexStyles: string[] = [];

    if (props.flexDirection) flexStyles.push(`flex-direction: ${props.flexDirection}`);
    if (props.flexWrap) flexStyles.push(`flex-wrap: ${props.flexWrap}`);
    if (props.justifyContent) flexStyles.push(`justify-content: ${props.justifyContent}`);
    if (props.alignItems) flexStyles.push(`align-items: ${props.alignItems}`);
    if (props.alignContent) flexStyles.push(`align-content: ${props.alignContent}`);
    if (props.alignSelf) flexStyles.push(`align-self: ${props.alignSelf}`);
    if (props.gap) flexStyles.push(`gap: ${getSpacing(theme, props.gap)}`);
    if (props.rowGap) flexStyles.push(`row-gap: ${getSpacing(theme, props.rowGap)}`);
    if (props.columnGap) flexStyles.push(`column-gap: ${getSpacing(theme, props.columnGap)}`);
    if (props.flexBasis) flexStyles.push(`flex-basis: ${getSpacing(theme, props.flexBasis)}`);
    if (props.flexGrow !== undefined) flexStyles.push(`flex-grow: ${props.flexGrow}`);
    if (props.flexShrink !== undefined) flexStyles.push(`flex-shrink: ${props.flexShrink}`);
    if (props.order !== undefined) flexStyles.push(`order: ${props.order}`);

    return layoutStyles ? `${layoutStyles}; ${flexStyles.join('; ')}` : flexStyles.join('; ');
};

/**
 * Convert typography props to CSS styles using modern theme tokens
 */
export const typographyPropsToStyles = (props: TypographyProps, theme: ThemeTokens): string => {
    const styles: string[] = [];

    // Handle variant
    if (props.variant) {
        const variantStyles = {
            h1: { fontSize: theme.typography.fontSize['3xl'], fontWeight: theme.typography.fontWeight.bold, lineHeight: theme.typography.lineHeight.tight },
            h2: { fontSize: theme.typography.fontSize['2xl'], fontWeight: theme.typography.fontWeight.semibold, lineHeight: theme.typography.lineHeight.tight },
            h3: { fontSize: theme.typography.fontSize.xl, fontWeight: theme.typography.fontWeight.semibold, lineHeight: theme.typography.lineHeight.tight },
            h4: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.medium, lineHeight: theme.typography.lineHeight.snug },
            h5: { fontSize: theme.typography.fontSize.base, fontWeight: theme.typography.fontWeight.medium, lineHeight: theme.typography.lineHeight.normal },
            h6: { fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium, lineHeight: theme.typography.lineHeight.normal },
            body1: { fontSize: theme.typography.fontSize.base, fontWeight: theme.typography.fontWeight.normal, lineHeight: theme.typography.lineHeight.normal },
            body2: { fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.normal, lineHeight: theme.typography.lineHeight.normal },
            caption: { fontSize: theme.typography.fontSize.xs, fontWeight: theme.typography.fontWeight.normal, lineHeight: theme.typography.lineHeight.normal },
            overline: { fontSize: theme.typography.fontSize.xs, fontWeight: theme.typography.fontWeight.medium, lineHeight: theme.typography.lineHeight.tight }
        };

        const variantStyle = variantStyles[props.variant as keyof typeof variantStyles];
        if (variantStyle) {
            if (variantStyle.fontSize) styles.push(`font-size: ${variantStyle.fontSize}`);
            if (variantStyle.fontWeight) styles.push(`font-weight: ${variantStyle.fontWeight}`);
            if (variantStyle.lineHeight) styles.push(`line-height: ${variantStyle.lineHeight}`);
        }
    }

    // Handle individual typography properties
    if (props.size) styles.push(`font-size: ${theme.spacing[props.size as keyof typeof theme.spacing] || props.size}`);
    if (props.weight) styles.push(`font-weight: ${props.weight}`);
    if (props.lineHeight) styles.push(`line-height: ${props.lineHeight}`);
    if (props.fontFamily) styles.push(`font-family: ${props.fontFamily}`);
    if (props.color) {
        if (props.color.startsWith('.')) {
            styles.push(`color: ${props.color}`);
        } else {
            styles.push(`color: ${theme.colors[props.color as keyof typeof theme.colors] || props.color}`);
        }
    }
    if (props.textAlign) styles.push(`text-align: ${props.textAlign}`);
    if (props.textTransform) styles.push(`text-transform: ${props.textTransform}`);
    if (props.textDecoration) styles.push(`text-decoration: ${props.textDecoration}`);

    // Handle text overflow
    if (props.truncate) {
        styles.push('white-space: nowrap');
        styles.push('overflow: hidden');
        styles.push('text-overflow: ellipsis');
    }

    if (props.lineClamp) {
        styles.push(`display: -webkit-box`);
        styles.push(`-webkit-line-clamp: ${props.lineClamp}`);
        styles.push('-webkit-box-orient: vertical');
        styles.push('overflow: hidden');
    }

    return styles.join('; ');
};

/**
 * Get variant-specific styles for buttons using modern theme tokens
 */
export const getButtonVariantStyles = (variant: ComponentVariant, theme: ThemeTokens): string => {
    const variants: Record<ComponentVariant, string> = {
        primary: `
            background-color: ${getColor(theme, 'brand.500')};
            color: ${getColor(theme, 'text.inverse')};
            border: 1px solid ${getColor(theme, 'brand.500')};
            &:hover {
                background-color: ${getColor(theme, 'brand.600')};
                border-color: ${getColor(theme, 'brand.600')};
            }
            &:active {
                background-color: ${getColor(theme, 'brand.700')};
                border-color: ${getColor(theme, 'brand.700')};
            }
        `,
        secondary: `
            background-color: ${getColor(theme, 'background.secondary')};
            color: ${getColor(theme, 'text.primary')};
            border: 1px solid ${getColor(theme, 'border.light')};
            &:hover {
                background-color: ${getColor(theme, 'background.tertiary')};
                border-color: ${getColor(theme, 'border.medium')};
            }
        `,
        success: `
            background-color: ${getColor(theme, 'semantic.success')};
            color: ${getColor(theme, 'text.inverse')};
            border: 1px solid ${getColor(theme, 'semantic.success')};
            &:hover {
                background-color: ${getColor(theme, 'semantic.success')};
                opacity: 0.9;
            }
        `,
        warning: `
            background-color: ${getColor(theme, 'semantic.warning')};
            color: ${getColor(theme, 'text.inverse')};
            border: 1px solid ${getColor(theme, 'semantic.warning')};
            &:hover {
                background-color: ${getColor(theme, 'semantic.warning')};
                opacity: 0.9;
            }
        `,
        danger: `
            background-color: ${getColor(theme, 'semantic.error')};
            color: ${getColor(theme, 'text.inverse')};
            border: 1px solid ${getColor(theme, 'semantic.error')};
            &:hover {
                background-color: ${getColor(theme, 'semantic.error')};
                opacity: 0.9;
            }
        `,
        info: `
            background-color: ${getColor(theme, 'semantic.info')};
            color: ${getColor(theme, 'text.inverse')};
            border: 1px solid ${getColor(theme, 'semantic.info')};
            &:hover {
                background-color: ${getColor(theme, 'semantic.info')};
                opacity: 0.9;
            }
        `,
        light: `
            background-color: ${getColor(theme, 'background.primary')};
            color: ${getColor(theme, 'text.primary')};
            border: 1px solid ${getColor(theme, 'border.light')};
            &:hover {
                background-color: ${getColor(theme, 'background.secondary')};
                border-color: ${getColor(theme, 'border.medium')};
            }
        `,
        dark: `
            background-color: ${getColor(theme, 'text.primary')};
            color: ${getColor(theme, 'text.inverse')};
            border: 1px solid ${getColor(theme, 'text.primary')};
            &:hover {
                background-color: ${getColor(theme, 'text.secondary')};
                border-color: ${getColor(theme, 'text.secondary')};
            }
        `
    };

    return variants[variant] || variants.primary;
};

/**
 * Get size-specific styles for components using modern theme tokens
 */
export const getSizeStyles = (size: ComponentSize, theme: ThemeTokens): string => {
    const sizes = {
        xs: `
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.xs};
            border-radius: ${getRadius(theme, 'none')};
            border-width: ${theme.border.hairline};
        `,
        sm: `
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.sm};
            border-radius: ${getRadius(theme, 'sm')};
            border-width: ${theme.border.xs};
        `,
        md: `
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
            border-radius: ${getRadius(theme, 'md')};
            border-width: ${theme.border.sm};
        `,
        lg: `
            padding: ${theme.spacing.lg} ${theme.spacing.xl};
            font-size: ${theme.typography.fontSize.lg};
            border-radius: ${getRadius(theme, 'lg')};
            border-width: ${theme.border.md};
        `,
        xl: `
            padding: ${theme.spacing.xl} ${theme.spacing.xxl};
            font-size: ${theme.typography.fontSize.xl};
            border-radius: ${getRadius(theme, 'xl')};
            border-width: ${theme.border.lg};
        `
    };

    return sizes[size] || sizes.md;
};

/**
 * Generate responsive styles using modern theme breakpoints
 */
export const generateResponsiveStyles = (
    baseStyles: string,
    theme: ThemeTokens,
    responsive?: {
        xs?: string;
        sm?: string;
        md?: string;
        lg?: string;
        xl?: string;
    }
): string => {
    let styles = baseStyles;

    if (responsive?.xs) {
        styles += ` @media (max-width: ${theme.breakpoints.xs}) { ${responsive.xs} }`;
    }
    if (responsive?.sm) {
        styles += ` @media (max-width: ${theme.breakpoints.sm}) { ${responsive.sm} }`;
    }
    if (responsive?.md) {
        styles += ` @media (max-width: ${theme.breakpoints.md}) { ${responsive.md} }`;
    }
    if (responsive?.lg) {
        styles += ` @media (max-width: ${theme.breakpoints.lg}) { ${responsive.lg} }`;
    }
    if (responsive?.xl) {
        styles += ` @media (max-width: ${theme.breakpoints.xl}) { ${responsive.xl} }`;
    }

    return styles;
};

/**
 * Create focus styles using modern theme tokens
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
 * Get border width value from theme tokens
 */
export const getBorderWidth = (theme: ThemeTokens, size?: string): string => {
    if (!size) return theme.border?.md || '2px';

    if (theme.border[size as keyof typeof theme.border]) {
        return theme.border[size as keyof typeof theme.border];
    }

    const borderSizes = {
        hairline: '1px',
        xs: '1px',
        sm: '2px',
        md: '2px',
        lg: '2px',
        xl: '3px',
        '2xl': '4px'
    };
    return borderSizes[size as keyof typeof borderSizes] || borderSizes.md;
};

/**
 * Get micro spacing value from theme tokens
 */
export const getMicroSpacing = (theme: ThemeTokens, size?: string): string => {
    if (!size) return theme.spacing?.xs || '4px';

    const microSizes = {
        '2px': theme.spacing?.xs || '4px',
        '4px': theme.spacing?.xs || '4px',
        '6px': theme.spacing?.xs || '4px',
        '8px': theme.spacing?.sm || '8px',
        '12px': theme.spacing?.sm || '8px'
    };
    return microSizes[size as keyof typeof microSizes] || getSpacing(theme, size);
};

/**
 * Get component-specific size from theme tokens
 */
export const getComponentSize = (theme: ThemeTokens, component: string, size?: string): any => {
    if (!theme.size || !theme.size[component as keyof typeof theme.size]) {
        return {};
    }

    const componentSizes = theme.size[component as keyof typeof theme.size] as any;
    if (!size) return componentSizes;

    return componentSizes[size] || componentSizes.md || {};
};

/**
 * Get skeleton component styles from theme tokens
 */
export const getSkeletonStyles = (theme: ThemeTokens): string => {
    const skeletonSize = getComponentSize(theme, 'skeleton');
    return `
        min-width: ${skeletonSize?.minWidth || '172px'};
        height: ${skeletonSize?.height || '256px'};
    `;
};

/**
 * Create disabled styles using modern theme tokens
 */
export const getDisabledStyles = (_theme: ThemeTokens): string => {
    return `
        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            pointer-events: none;
        }
    `;
};

/**
 * Common styled component patterns to reduce duplication
 */

/**
 * Get size-based spacing for components (sm, md, lg)
 */
export const getSizeBasedSpacing = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md'): string => {
    const spacingMap = {
        sm: getSpacing(theme, 'sm'),
        md: getSpacing(theme, 'md'),
        lg: getSpacing(theme, 'lg')
    };
    return spacingMap[size];
};

/**
 * Get common input field styles
 */
export const getInputFieldStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeStyles = {
        sm: {
            padding: `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}`,
            fontSize: getTypography(theme, 'fontSize.sm'),
            borderRadius: getRadius(theme, 'sm')
        },
        md: {
            padding: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
            fontSize: getTypography(theme, 'fontSize.md'),
            borderRadius: getRadius(theme, 'md')
        },
        lg: {
            padding: `${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')}`,
            fontSize: getTypography(theme, 'fontSize.lg'),
            borderRadius: getRadius(theme, 'lg')
        }
    };

    return {
        ...sizeStyles[size],
        border: `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.light')}`,
        backgroundColor: getColor(theme, 'background.primary'),
        color: getColor(theme, 'text.primary'),
        transition: getTransition(theme, 'all'),
        '&:focus': {
            outline: 'none',
            borderColor: getColor(theme, 'brand.500'),
            boxShadow: `0 0 0 2px ${getColor(theme, 'brand.500')}20`
        },
        '&:disabled': {
            backgroundColor: getColor(theme, 'background.tertiary'),
            color: getColor(theme, 'text.secondary'),
            cursor: 'not-allowed'
        }
    };
};

/**
 * Get breakpoint value from theme tokens or fallback
 */
export const getBreakpoint = (theme: ThemeTokens, breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'): string => {
    if (!theme?.breakpoints) return '768px'; // fallback

    const breakpointMap = {
        xs: theme.breakpoints.xs || '480px',
        sm: theme.breakpoints.sm || '768px',
        md: theme.breakpoints.md || '1024px',
        lg: theme.breakpoints.lg || '1280px',
        xl: theme.breakpoints.xl || '1440px',
        '2xl': theme.breakpoints['2xl'] || '1920px'
    };

    return breakpointMap[breakpoint] || '768px';
};

/**
 * Get common button styles for interactive elements
 */
export const getInteractiveButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'ghost' = 'primary', size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeStyles = {
        sm: {
            padding: `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}`,
            fontSize: getTypography(theme, 'fontSize.sm'),
            borderRadius: getRadius(theme, 'sm')
        },
        md: {
            padding: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
            fontSize: getTypography(theme, 'fontSize.md'),
            borderRadius: getRadius(theme, 'md')
        },
        lg: {
            padding: `${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')}`,
            fontSize: getTypography(theme, 'fontSize.lg'),
            borderRadius: getRadius(theme, 'lg')
        }
    };

    const variantStyles = {
        primary: {
            backgroundColor: getColor(theme, 'brand.500'),
            color: getColor(theme, 'text.inverse'),
            border: 'none',
            '&:hover': {
                backgroundColor: getColor(theme, 'brand.600')
            }
        },
        secondary: {
            backgroundColor: getColor(theme, 'background.secondary'),
            color: getColor(theme, 'text.primary'),
            border: `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.light')}`,
            '&:hover': {
                backgroundColor: getColor(theme, 'background.tertiary')
            }
        },
        ghost: {
            backgroundColor: 'transparent',
            color: getColor(theme, 'text.primary'),
            border: 'none',
            '&:hover': {
                backgroundColor: getColor(theme, 'background.secondary')
            }
        }
    };

    return {
        ...sizeStyles[size],
        ...variantStyles[variant],
        cursor: 'pointer',
        transition: getTransition(theme, 'all'),
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: getTypography(theme, 'fontWeight.medium'),
        '&:disabled': {
            backgroundColor: getColor(theme, 'background.tertiary'),
            color: getColor(theme, 'text.secondary'),
            cursor: 'not-allowed',
            opacity: 0.6
        }
    };
};

/**
 * Get common container styles
 */
export const getContainerStyles = (theme: ThemeTokens, variant: 'card' | 'modal' | 'panel' = 'card') => {
    const baseStyles = {
        backgroundColor: getColor(theme, 'background.primary'),
        borderRadius: getRadius(theme, 'md'),
        boxShadow: getShadow(theme, 'sm')
    };

    const variantStyles = {
        card: {
            ...baseStyles,
            padding: getSpacing(theme, 'lg'),
            border: `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.light')}`
        },
        modal: {
            ...baseStyles,
            padding: getSpacing(theme, 'xl'),
            maxWidth: '90vw',
            maxHeight: '90vh',
            overflow: 'auto'
        },
        panel: {
            ...baseStyles,
            padding: getSpacing(theme, 'md'),
            backgroundColor: getColor(theme, 'background.secondary')
        }
    };

    return variantStyles[variant];
};

/**
 * Maps ComponentSize to typography fontSize keys
 * This function bridges the gap between ComponentSize ('md') and fontSize ('base')
 */
export const mapComponentSizeToFontSize = (size: ComponentSize): 'xs' | 'sm' | 'base' | 'lg' | 'xl' => {
    switch (size) {
        case 'xs':
            return 'xs';
        case 'sm':
            return 'sm';
        case 'md':
            return 'base'; // Map 'md' to 'base' in fontSize
        case 'lg':
            return 'lg';
        case 'xl':
            return 'xl';
        default:
            return 'base'; // Default fallback
    }
};
