/**
 * Button Component Styles - Clean Architecture
 * 
 * Follows 2025-2026 best practices for clean, decoupled @emotion/css usage.
 * Style objects are defined outside components for better performance and
 * maintainability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentVariant, ComponentSize } from '../../utils/types';

// Type for CSS class names (string return type from @emotion/css)
type CSSClassName = string;

/**
 * Base button styles
 * Applied to all button variants and sizes
 */
export const base: CSSClassName = css`
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 6px;
    font-family: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.13s ease;
    outline: none;
    text-decoration: none;
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    
    &:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
    }
`;

/**
 * Button variant styles
 * Defines the visual appearance for each button variant
 */
export const variants = {
    primary: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
        color: ${theme.colors.text.inverse || '#ffffff'};

        &:hover:not(:disabled) {
            background-color: ${theme.colors.brand?.['600'] || '#2563eb'};
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,

    secondary: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.background?.secondary || '#f8fafc'};
        color: ${theme.colors.text?.primary || '#1e293b'};
        border: 1px solid ${theme.colors.border?.light || '#e2e8f0'};

        &:hover:not(:disabled) {
            background-color: ${theme.colors.background?.tertiary || '#f1f5f9'};
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,

    success: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.semantic?.success || '#10b981'};
        color: ${theme.colors.text.inverse || '#ffffff'};

        &:hover:not(:disabled) {
            background-color: #059669;
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,

    warning: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.semantic?.warning || '#f59e0b'};
        color: ${theme.colors.text.inverse || '#ffffff'};

        &:hover:not(:disabled) {
            background-color: #d97706;
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,

    danger: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.semantic?.error || '#ef4444'};
        color: ${theme.colors.text.inverse || '#ffffff'};

        &:hover:not(:disabled) {
            background-color: #dc2626;
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,

    info: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.semantic?.info || '#06b6d4'};
        color: ${theme.colors.text.inverse || '#ffffff'};

        &:hover:not(:disabled) {
            background-color: #0891b2;
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,

    light: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.background?.tertiary || '#f1f5f9'};
        color: ${theme.colors.text?.primary || '#1e293b'};

        &:hover:not(:disabled) {
            background-color: ${theme.colors.border?.light || '#e2e8f0'};
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,

    dark: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background-color: ${theme.colors.text?.primary || '#1e293b'};
        color: ${theme.colors.text?.inverse || '#ffffff'};

        &:hover:not(:disabled) {
            background-color: ${theme.colors.text?.secondary || '#475569'};
            transform: translateY(-1px);
            box-shadow: ${theme.shadows?.sm || '0 1px 2px 0 rgb(0 0 0 / 0.05)'};
        }

        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `,
};

/**
 * Button size styles
 * Defines the spacing and typography for each button size
 */
export const sizes = {
    xs: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        padding: ${theme.spacing?.xs || '0.25rem'} ${theme.spacing?.sm || '0.5rem'};
        font-size: ${theme.typography?.fontSize?.xs || '0.75rem'};
        min-height: 1.5rem;
    `,

    sm: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        padding: ${theme.spacing?.sm || '0.5rem'} ${theme.spacing?.md || '1rem'};
        font-size: ${theme.typography?.fontSize?.sm || '0.875rem'};
        min-height: 2rem;
    `,

    md: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        padding: ${theme.spacing?.md || '1rem'} ${theme.spacing?.lg || '1.5rem'};
        font-size: ${theme.typography?.fontSize?.base || '1rem'};
        min-height: 2.5rem;
    `,

    lg: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        padding: ${theme.spacing?.lg || '1.5rem'} ${theme.spacing?.xl || '2rem'};
        font-size: ${theme.typography?.fontSize?.lg || '1.125rem'};
        min-height: 3rem;
    `,

    xl: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        padding: ${theme.spacing?.xl || '2rem'} ${theme.spacing?.['2xl'] || '3rem'};
        font-size: ${theme.typography?.fontSize?.xl || '1.25rem'};
        min-height: 3.5rem;
    `,
};

/**
 * Button modifier styles
 * Additional styles for special button states and features
 */
export const modifiers = {
    fullWidth: css`
        width: 100%;
    `,

    rounded: css`
        border-radius: 9999px;
    `,

    outlined: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background: transparent;
        border: 1px solid ${theme.colors.brand?.['500'] || '#3b82f6'};
        color: ${theme.colors.brand?.['500'] || '#3b82f6'};

        &:hover:not(:disabled) {
            background-color: ${theme.colors.brand?.['50'] || '#eff6ff'};
        }
    `,

    gradient: ({ theme }: { theme: ThemeTokens }): CSSClassName => css`
        background: linear-gradient(
            45deg,
            ${theme.colors.brand?.['500'] || '#3b82f6'},
            ${theme.colors.brand?.['600'] || '#2563eb'}
        );
        color: ${theme.colors.text.inverse || '#ffffff'};
        border: none;

        &:hover:not(:disabled) {
            background: linear-gradient(
                45deg,
                ${theme.colors.brand?.['600'] || '#2563eb'},
                ${theme.colors.brand?.['700'] || '#1d4ed8'}
            );
        }
    `,

    loading: css`
        position: relative;
        pointer-events: none;

        &::after {
            content: '';
            position: absolute;
            width: 1em;
            height: 1em;
            margin: auto;
            border: 2px solid transparent;
            border-top-color: currentColor;
            border-radius: 50%;
            animation: spin 0.6s linear infinite;
        }

        @keyframes spin {
            to {
                transform: rotate(360deg);
            }
        }
    `,
};

/**
 * Composable button style function
 * Combines base, variant, size, and modifier styles
 * 
 * @param options - Button style options
 * @returns Composed button styles
 */
export const button = ({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    rounded = false,
    outlined = false,
    gradient = false,
    loading = false,
    theme,
}: {
    variant?: ComponentVariant;
    size?: ComponentSize;
    fullWidth?: boolean;
    rounded?: boolean;
    outlined?: boolean;
    gradient?: boolean;
    loading?: boolean;
    theme: ThemeTokens;
}): CSSClassName => css`
    ${base};
    ${variants[variant]({ theme })};
    ${sizes[size]({ theme })};
    ${fullWidth && modifiers.fullWidth};
    ${rounded && modifiers.rounded};
    ${outlined && modifiers.outlined({ theme })};
    ${gradient && modifiers.gradient({ theme })};
    ${loading && modifiers.loading};
`;
