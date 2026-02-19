/**
 * Enterprise Base Components - Emotion CSS
 * 
 * Modern base components that integrate directly with ThemeTokens system.
 * No legacy adapters or migration code - pure modern theme integration.
 * These components provide consistent styling patterns and accessibility features.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';
import {
    BaseComponentProps,
    LayoutProps,
    FlexProps,
    TypographyProps,
    ButtonProps,
    InputProps,
    ComponentVariant,
    ComponentSize
} from '../components/types';
import {
    getColor,
    getSpacing,
    getTypography,
    getRadius
} from '../components/utils';

// Helper functions for props conversion
const layoutPropsToStyles = (props: LayoutProps, theme: ThemeTokens): string => {
    const styles: string[] = [];

    if (props.display) styles.push(`display: ${props.display}`);
    if (props.position) styles.push(`position: ${props.position}`);
    if (props.width) styles.push(`width: ${getSpacing(theme, props.width)}`);
    if (props.height) styles.push(`height: ${getSpacing(theme, props.height)}`);
    if (props.minWidth) styles.push(`min-width: ${getSpacing(theme, props.minWidth)}`);
    if (props.minHeight) styles.push(`min-height: ${getSpacing(theme, props.minHeight)}`);
    if (props.maxWidth) styles.push(`max-width: ${getSpacing(theme, props.maxWidth)}`);
    if (props.maxHeight) styles.push(`max-height: ${getSpacing(theme, props.maxHeight)}`);
    if (props.padding) styles.push(`padding: ${getSpacing(theme, props.padding)}`);
    if (props.margin) styles.push(`margin: ${getSpacing(theme, props.margin)}`);

    return styles.join('; ');
};

const typographyPropsToStyles = (props: TypographyProps, theme: ThemeTokens): string => {
    const styles: string[] = [];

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

    if (props.size) styles.push(`font-size: ${getSpacing(theme, props.size)}`);
    if (props.weight) styles.push(`font-weight: ${props.weight}`);
    if (props.lineHeight) styles.push(`line-height: ${props.lineHeight}`);
    if (props.fontFamily) styles.push(`font-family: ${props.fontFamily}`);
    if (props.color) {
        if (props.color.startsWith('.')) {
            styles.push(`color: ${props.color}`);
        } else {
            styles.push(`color: ${getColor(theme, props.color)}`);
        }
    }
    if (props.textAlign) styles.push(`text-align: ${props.textAlign}`);
    if (props.textTransform) styles.push(`text-transform: ${props.textTransform}`);
    if (props.textDecoration) styles.push(`text-decoration: ${props.textDecoration}`);

    return styles.join('; ');
};

/**
 * Base container component with theme integration
 */
export const createBaseContainerStyles = (theme: ThemeTokens) => css`
    box-sizing: border-box;
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;

/**
 * Base button component with enterprise styling
 */
export const createBaseButtonStyles = (theme: ThemeTokens, props?: ButtonProps & LayoutProps & TypographyProps) => css`
    box-sizing: border-box;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-weight: ${theme.typography.fontWeight.medium};
    border-radius: ${theme.radius.md};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    /* Default styling */
    padding: ${theme.spacing.sm} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.base};
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    
    /* Focus styles */
    &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
    }
    
    /* Disabled styles */
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        pointer-events: none;
    }
    
    /* Hover styles */
    &:hover:not(:disabled) {
        opacity: 0.8;
    }
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
    
    /* Apply typography props */
    ${props ? typographyPropsToStyles(props as TypographyProps, theme) : ''}
`;

/**
 * Base input component with enterprise styling
 */
export const createBaseInputStyles = (theme: ThemeTokens, props?: InputProps & LayoutProps & TypographyProps) => css`
    box-sizing: border-box;
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-size: ${theme.typography.fontSize.base};
    border-radius: ${theme.radius.sm};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.border.light};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    
    /* Focus styles */
    &:focus {
        outline: none;
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${theme.colors.brand[500]}20;
    }
    
    /* Disabled styles */
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        pointer-events: none;
    }
    
    /* Placeholder styles */
    &::placeholder {
        color: ${theme.colors.text.secondary};
    }
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
    
    /* Apply typography props */
    ${props ? typographyPropsToStyles(props as TypographyProps, theme) : ''}
`;

/**
 * Base text component with typography integration
 */
export const createBaseTextStyles = (theme: ThemeTokens, props?: LayoutProps & TypographyProps) => css`
    box-sizing: border-box;
    
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    color: ${theme.colors.text.primary};
    
    /* Default body text */
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.normal};
    line-height: ${theme.typography.lineHeight.normal};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
    
    /* Apply typography props */
    ${props ? typographyPropsToStyles(props as TypographyProps, theme) : ''}
    
    /* Apply color props */
    ${props && props.color ? `color: ${theme.colors[props.color as keyof typeof theme.colors] || props.color};` : ''}
`;

/**
 * Base flex container component
 */
export const createBaseFlexStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    display: flex;
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

/**
 * Base center container component
 */
export const createBaseCenterStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

/**
 * Base skeleton component for loading states
 */
export const createBaseSkeletonStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    background-color: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.sm};
    
    /* Animation for skeleton loading */
    @keyframes skeleton-loading {
        0% {
            background-color: ${theme.colors.background.secondary};
        }
        50% {
            background-color: ${theme.colors.border.light};
        }
        100% {
            background-color: ${theme.colors.background.secondary};
        }
    }
    
    animation: skeleton-loading 1.5s ease-in-out infinite;
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

/**
 * Base loading overlay component
 */
export const createBaseLoadingOverlayStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${theme.colors.background.primary}80;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

/**
 * Base spinner component
 */
export const createBaseSpinnerStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    width: 24px;
    height: 24px;
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-top: ${theme.border.sm} solid ${theme.colors.brand[500]};
    border-radius: 50%;
    
    /* Animation for spinner */
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    animation: spin 1s linear infinite;
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

/**
 * Base avatar component
 */
export const createBaseAvatarStyles = (theme: ThemeTokens, props?: LayoutProps & { color?: string }) => css`
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    font-weight: ${theme.typography.fontWeight.bold};
    border-radius: 50%;
    
    /* Default size */
    width: 40px;
    height: 40px;
    font-size: 16px;
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
    
    /* Apply color props */
    ${props && props.color ? `color: ${theme.colors[props.color as keyof typeof theme.colors] || props.color};` : ''}
`;

/**
 * Base progress bar component
 */
export const createBaseProgressStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    width: 100%;
    height: 8px;
    background-color: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.sm};
    overflow: hidden;
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

export const createBaseProgressBarStyles = (theme: ThemeTokens, progress?: number, props?: LayoutProps) => css`
    box-sizing: border-box;
    height: 100%;
    background-color: ${theme.colors.semantic.success};
    border-radius: ${theme.radius.sm};
    transition: width ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    width: ${progress ? `${progress}%` : '0%'};
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

/**
 * Base tabs container
 */
export const createBaseTabsContainerStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

export const createBaseTabsListStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    display: flex;
    border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

export const createBaseTabStyles = (theme: ThemeTokens, active?: boolean, props?: LayoutProps & TypographyProps) => css`
    box-sizing: border-box;
    border: none;
    background: none;
    cursor: pointer;
    
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-size: ${theme.typography.fontSize.base};
    padding: ${theme.spacing.sm} ${theme.spacing.lg};
    color: ${active ? theme.colors.brand[500] : theme.colors.text.secondary};
    border-bottom: ${theme.border.md} solid ${active ? theme.colors.brand[500] : 'transparent'};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    /* Focus styles */
    &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
    }
    
    /* Hover styles */
    &:hover {
        color: ${theme.colors.brand[500]};
    }
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
    
    /* Apply typography props */
    ${props ? typographyPropsToStyles(props as TypographyProps, theme) : ''}
`;

export const createBaseTabContentStyles = (theme: ThemeTokens, props?: LayoutProps) => css`
    box-sizing: border-box;
    padding: ${theme.spacing.lg};
    
    /* Apply layout props */
    ${props ? layoutPropsToStyles(props as LayoutProps, theme) : ''}
`;

// Consolidated exports for backward compatibility
export const BaseStyles = {
    container: createBaseContainerStyles,
    button: createBaseButtonStyles,
    input: createBaseInputStyles,
    text: createBaseTextStyles,
    flex: createBaseFlexStyles,
    center: createBaseCenterStyles,
    skeleton: createBaseSkeletonStyles,
    loadingOverlay: createBaseLoadingOverlayStyles,
    spinner: createBaseSpinnerStyles,
    avatar: createBaseAvatarStyles,
    progress: createBaseProgressStyles,
    progressBar: createBaseProgressBarStyles,
    tabsContainer: createBaseTabsContainerStyles,
    tabsList: createBaseTabsListStyles,
    tab: createBaseTabStyles,
    tabContent: createBaseTabContentStyles,
};

export default BaseStyles;
