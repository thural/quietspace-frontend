/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IErrorAlertStyleConfig } from '../interfaces/IErrorAlert';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for ErrorAlert component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IErrorAlertStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createErrorAlertStyles = (theme: ThemeTokens, config: IErrorAlertStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.sm,
    sm: theme.spacing.md,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const currentVariant = config.variant || 'default';

  const variantStyles = {
    default: css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.medium};
      color: ${theme.colors.text.primary};
    `,
    filled: css`
      background: ${theme.colors.semantic.error};
      border: 1px solid ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
    `,
    outlined: css`
      background: transparent;
      border: 2px solid ${theme.colors.semantic.error};
      color: ${theme.colors.semantic.error};
    `
  };

  return css`
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
    padding: ${sizeMap[config.size || 'md']};
    border-radius: ${theme.radius.md};
    transition: all 0.2s ease;
    
    ${variantStyles[currentVariant]}
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.md};
    }
    
    &:focus-within {
      outline: 2px solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
  `;
};

/**
 * Creates styles for error icon
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorIconStyles = (theme: ThemeTokens): string => css`
  flex-shrink: 0;
  font-size: ${theme.typography.fontSize.xl};
  color: ${config.variant === 'filled' ? theme.colors.text.inverse : theme.colors.semantic.error};
  margin-right: ${theme.spacing.sm};
`;

/**
 * Creates styles for error content
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  min-width: 0;
`;

/**
 * Creates styles for error message
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: ${theme.typography.lineHeight.normal};
  color: inherit;
`;

/**
 * Creates styles for error details
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorDetailsStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: inherit;
  opacity: 0.8;
  font-family: ${theme.typography.fontFamily.mono.join(', ')};
`;

/**
 * Creates styles for dismiss button
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createDismissButtonStyles = (theme: ThemeTokens): string => css`
  background: transparent;
  border: none;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  color: inherit;
  opacity: 0.7;
  transition: all 0.2s ease;
  font-size: ${theme.typography.fontSize.sm};
  
  &:hover {
    opacity: 1;
    background: ${theme.colors.background.secondary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates responsive styles for ErrorAlert
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .error-alert {
      padding: ${theme.spacing.sm};
      gap: ${theme.spacing.xs};
    }
    
    .error-icon {
      font-size: ${theme.typography.fontSize.lg};
    }
    
    .error-message {
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;
