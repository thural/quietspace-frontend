/**
 * ErrorMessage Component Styles
 * 
 * Enterprise Emotion CSS styles for the ErrorMessage component with
 * comprehensive theme integration and responsive design.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates error message container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Error message configuration options
 * @param {'default' | 'compact' | 'detailed'} options.variant - Error message variant
 * @returns {string} CSS string for error message container styling
 */
export const createErrorMessageContainerStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'compact' | 'detailed';
  } = {}
): string => {
  const { variant = 'default' } = options;

  const variantStyles = {
    default: css`
      padding: ${theme.spacing.md};
      border: ${theme.border.sm} solid #dc3545;
      border-radius: ${theme.radius.sm};
      background-color: #f8d7da;
      color: #721c24;
      margin-bottom: ${theme.spacing.md};
    `,
    compact: css`
      padding: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
    `,
    detailed: css`
      padding: ${theme.spacing.lg};
      border-width: ${theme.border.md};
    `
  };

  return css`
    ${variantStyles[variant]}
    
    .error-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: ${theme.spacing.xs};
    }
    
    .error-title {
      font-weight: ${theme.typography.fontWeight.semibold};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .error-actions {
      display: flex;
      gap: ${theme.spacing.xs};
    }
    
    .error-button {
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      border: ${theme.border.sm} solid #721c24;
      border-radius: ${theme.radius.sm || '2px'};
      background-color: transparent;
      color: #721c24;
      cursor: pointer;
      font-size: ${theme.typography.fontSize.sm};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      &:hover {
        background-color: #721c24;
        color: ${theme.colors.text.inverse};
      }
    }
    
    .error-content {
      font-size: ${theme.typography.fontSize.base};
      line-height: 1.4;
    }
    
    .error-details {
      margin-top: ${theme.spacing.xs};
      padding-top: ${theme.spacing.xs};
      border-top: ${theme.border.sm} solid #f5c6cb;
      font-size: ${theme.typography.fontSize.sm};
      color: #856404;
    }
  `;
};

// Legacy exports for backward compatibility
/** @deprecated Use createErrorMessageContainerStyles instead */
export const errorMessageContainerStyles = createErrorMessageContainerStyles;
