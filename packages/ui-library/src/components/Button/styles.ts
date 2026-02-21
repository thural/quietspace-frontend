/**
 * Unified Button Component Styles
 * 
 * Consolidates styling from all button implementations
 * to provide comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Button style configuration interface
 */
export interface IButtonStyleConfig {
    fullWidth?: boolean;
    rounded?: boolean;
    outlined?: boolean;
    gradient?: boolean;
    disabled?: boolean;
    isPressed?: boolean;
    hasFocus?: boolean;
}

/**
 * Size mapping for consistent button sizing
 */
export const BUTTON_SIZE_MAP: Record<string, string> = {
    xs: '24px',
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '56px'
};

/**
 * Create comprehensive button styles
 */
export const createButtonStyles = (
    theme: ThemeTokens,
    variant: string,
    size: keyof typeof BUTTON_SIZE_MAP,
    config: IButtonStyleConfig
): string => {
    const {
        fullWidth = false,
        rounded = false,
        outlined = false,
        gradient = false,
        disabled = false,
        isPressed = false,
        hasFocus = false
    } = config;

    const sizeValue = BUTTON_SIZE_MAP[size] || BUTTON_SIZE_MAP.md;
    const paddingMap = {
        xs: `${theme.spacing.xxs} ${theme.spacing.sm}`,
        sm: `${theme.spacing.sm} ${theme.spacing.md}`,
        md: `${theme.spacing.md} ${theme.spacing.lg}`,
        lg: `${theme.spacing.lg} ${theme.spacing.xl}`,
        xl: `${theme.spacing.xl} ${theme.spacing.xxl}`
    };

    return css`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: none;
        cursor: pointer;
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
        font-weight: ${theme.typography.fontWeight.medium};
        text-decoration: none;
        outline: none;
        user-select: none;
        position: relative;
        overflow: hidden;
        
        /* Size variants */
        padding: ${paddingMap[size as keyof typeof paddingMap] || paddingMap.md};
        font-size: ${theme.typography.fontSize[size as keyof typeof theme.typography.fontSize] || theme.typography.fontSize.base};
        
        /* Full width modifier */
        ${fullWidth && css`
            width: 100%;
        `}
        
        /* Border radius */
        border-radius: ${rounded ? theme.radius.lg : theme.radius.md};
        
        /* States */
        opacity: ${disabled ? 0.6 : 1};
        cursor: ${disabled ? 'not-allowed' : 'pointer'};
        transform: ${isPressed ? 'scale(0.98)' : hasFocus ? 'scale(1.02)' : 'scale(1)'};
        
        /* Primary variant */
        ${variant === 'primary' && css`
            background-color: ${gradient ? theme.colors.brand[500] : theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            
            &:hover:not(:disabled) {
                background-color: ${gradient ? theme.colors.brand[600] : theme.colors.brand[600]};
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[300]};
                outline-offset: 2px;
            }
        `}
        
        /* Secondary variant */
        ${variant === 'secondary' && css`
            background-color: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
            border: 1px solid ${theme.colors.border.medium};
            
            &:hover:not(:disabled) {
                background-color: ${theme.colors.background.tertiary};
                border-color: ${theme.colors.border.dark};
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[300]};
                outline-offset: 2px;
            }
        `}
        
        /* Success variant */
        ${variant === 'success' && css`
            background-color: ${theme.colors.semantic.success};
            color: ${theme.colors.text.inverse};
            
            &:hover:not(:disabled) {
                background-color: ${theme.colors.semantic.success};
                filter: brightness(0.9);
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.semantic.success};
                outline-offset: 2px;
            }
        `}
        
        /* Warning variant */
        ${variant === 'warning' && css`
            background-color: ${theme.colors.semantic.warning};
            color: ${theme.colors.text.primary};
            
            &:hover:not(:disabled) {
                background-color: ${theme.colors.semantic.warning};
                filter: brightness(0.9);
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.semantic.warning};
                outline-offset: 2px;
            }
        `}
        
        /* Danger variant */
        ${variant === 'danger' && css`
            background-color: ${theme.colors.semantic.error};
            color: ${theme.colors.text.inverse};
            
            &:hover:not(:disabled) {
                background-color: ${theme.colors.semantic.error};
                filter: brightness(0.9);
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.semantic.error};
                outline-offset: 2px;
            }
        `}
        
        /* Info variant */
        ${variant === 'info' && css`
            background-color: ${theme.colors.semantic.info};
            color: ${theme.colors.text.inverse};
            
            &:hover:not(:disabled) {
                background-color: ${theme.colors.semantic.info};
                filter: brightness(0.9);
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.semantic.info};
                outline-offset: 2px;
            }
        `}
        
        /* Light variant */
        ${variant === 'light' && css`
            background-color: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
            border: 1px solid ${theme.colors.border.light};
            
            &:hover:not(:disabled) {
                background-color: ${theme.colors.background.tertiary};
                border-color: ${theme.colors.border.medium};
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[300]};
                outline-offset: 2px;
            }
        `}
        
        /* Dark variant */
        ${variant === 'dark' && css`
            background-color: ${theme.colors.neutral[800]};
            color: ${theme.colors.text.inverse};
            
            &:hover:not(:disabled) {
                background-color: ${theme.colors.neutral[900]};
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.md};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[300]};
                outline-offset: 2px;
            }
        `}
        
        /* Outlined modifier */
        ${outlined && css`
            background-color: transparent;
            border: 2px solid;
            
            ${variant === 'primary' && css`
                color: ${theme.colors.brand[500]};
                border-color: ${theme.colors.brand[500]};
                
                &:hover:not(:disabled) {
                    background-color: ${theme.colors.brand[500]};
                    color: ${theme.colors.text.inverse};
                }
            `}
        `}
        
        /* Gradient modifier */
        ${gradient && css`
            background: linear-gradient(135deg, ${theme.colors.brand[500]}, ${theme.colors.brand[600]});
            
            &:hover:not(:disabled) {
                background: linear-gradient(135deg, ${theme.colors.brand[600]}, ${theme.colors.brand[700]});
            }
        `}
        
        /* Active state */
        &:active {
            transform: translateY(0);
            box-shadow: ${theme.shadows.sm};
        }
        
        /* Focus state */
        &:focus-visible {
            outline: 2px solid ${theme.colors.brand[300]};
            outline-offset: 2px;
        }
    `;
};
