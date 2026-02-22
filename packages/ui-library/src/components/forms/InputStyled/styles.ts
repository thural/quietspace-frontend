/**
 * InputStyled Component Styles
 * 
 * Provides styling functions for the InputStyled component
 * using Emotion CSS with comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IInputStyleConfig, InputStyledVariant, InputStyledSize } from './interfaces';

/**
 * Create input styled container styles using theme tokens
 */
export const createInputStyledContainerStyles = (
    theme: ThemeTokens,
    config?: IInputStyleConfig
): string => {
    const { variant = 'default', size = 'md', error = false } = config || {};

    return css`
        position: relative;
        display: flex;
        align-items: center;
        
        .input-field {
            width: 100%;
            font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
            font-weight: ${theme.typography.fontWeight.normal};
            color: ${theme.colors.text.primary};
            background: ${theme.colors.background.primary};
            border: ${theme.border.xs} solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.md};
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
            outline: none;
            
            /* Size variants using theme spacing tokens */
            ${(() => {
                const paddingMap = {
                    xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    sm: `${theme.spacing.sm} ${theme.spacing.md}`,
                    md: `${theme.spacing.md} ${theme.spacing.lg}`,
                    lg: `${theme.spacing.lg} ${theme.spacing.xl}`,
                    xl: `${theme.spacing.xl} ${theme.spacing.xxl}`
                };
                return css`padding: ${(paddingMap as any)[size]};`;
            })()}
            
            /* Font size using theme typography tokens */
            ${(() => {
                const fontSizeMap = {
                    xs: theme.typography.fontSize.xs,
                    sm: theme.typography.fontSize.sm,
                    md: theme.typography.fontSize.base,
                    lg: theme.typography.fontSize.lg,
                    xl: theme.typography.fontSize.xl
                };
                return css`font-size: ${(fontSizeMap as any)[size]};`;
            })()}
            
            &::placeholder {
                color: ${theme.colors.text.tertiary};
            }
            
            &:focus {
                border-color: ${theme.colors.brand[500]};
                box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
            }
            
            &:hover:not(:focus):not(:disabled) {
                border-color: ${theme.colors.border.dark};
            }
            
            &:disabled {
                background: ${theme.colors.background.tertiary};
                color: ${theme.colors.text.tertiary};
                cursor: not-allowed;
                opacity: 0.6;
            }
            
            /* Error state using theme semantic tokens */
            ${error && css`
                border-color: ${theme.colors.semantic.error};
                
                &:focus {
                    border-color: ${theme.colors.semantic.error};
                    box-shadow: 0 0 0 3px ${theme.colors.semantic.error};
                }
            `}
            
            /* Variant styles */
            ${variant === 'outlined' && css`
                background: transparent;
                border-width: ${theme.border.sm};
            `}
            
            ${variant === 'filled' && css`
                background: ${theme.colors.background.tertiary};
                border: none;
                
                &:focus {
                    background: ${theme.colors.background.primary};
                    border: ${theme.border.xs} solid ${theme.colors.brand[500]};
                }
            `}
        }
        
        /* Helper text styles using theme tokens */
        .input-helper-text {
            font-size: ${theme.typography.fontSize.xs};
            margin-top: ${theme.spacing.xs};
            color: ${theme.colors.text.tertiary};
            
            &.error {
                color: ${theme.colors.semantic.error};
            }
        }
        
        /* Responsive design using theme breakpoints */
        @media (max-width: ${theme.breakpoints.sm}) {
            .input-field {
                ${(() => {
                    const paddingMap = {
                        xs: `${theme.spacing.xs} ${theme.spacing.xs}`,
                        sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
                        md: `${theme.spacing.sm} ${theme.spacing.md}`,
                        lg: `${theme.spacing.md} ${theme.spacing.lg}`,
                        xl: `${theme.spacing.lg} ${theme.spacing.lg}`
                    };
                    return css`padding: ${(paddingMap as any)[size]};`;
                })()}
                
                font-size: ${theme.typography.fontSize.sm};
            }
        }
    `;
};
