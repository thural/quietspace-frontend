/**
 * FileInput Component Styles
 * 
 * Emotion CSS styles for the FileInput component with file handling.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create file input container styles using theme tokens
 */
export const createFileInputContainerStyles = (theme: ThemeTokens) => css`
  position: relative;
  display: inline-block;
  width: 100%;
`;

/**
 * Create file input button styles using theme tokens
 */
export const createFileInputButtonStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md', disabled?: boolean) => {
    const sizeStyles = {
        sm: { padding: `${theme.spacing.xs} ${theme.spacing.sm}`, fontSize: theme.typography.fontSize.sm },
        md: { padding: `${theme.spacing.sm} ${theme.spacing.md}`, fontSize: theme.typography.fontSize.base },
        lg: { padding: `${theme.spacing.md} ${theme.spacing.lg}`, fontSize: theme.typography.fontSize.lg }
    };

    const currentSize = sizeStyles[size] || sizeStyles.md;

    return css`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: ${currentSize.padding};
        font-size: ${currentSize.fontSize};
        font-family: ${theme.typography.fontFamily.sans.join(', ')};
        color: ${theme.colors.text.primary};
        background: ${theme.colors.background.primary};
        border: ${theme.border.sm} solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        cursor: ${disabled ? 'not-allowed' : 'pointer'};
        transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        outline: none;
        
        &:hover:not(:disabled) {
            background: ${theme.colors.background.secondary};
            border-color: ${theme.colors.border.dark};
        }
        
        &:focus {
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
        }
        
        ${disabled && css`
            opacity: 0.6;
            cursor: not-allowed;
            background: ${theme.colors.background.tertiary};
            color: ${theme.colors.text.tertiary};
        `}
    `;
};

/**
 * Create file input hidden styles
 */
export const createFileInputHiddenStyles = css`
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
`;
