/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IErrorModalStyleConfig } from '../interfaces/IErrorModal';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for ErrorModal component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IErrorModalStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createErrorModalStyles = (theme: ThemeTokens, config: IErrorModalStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.sm,
    sm: theme.spacing.md,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const variantStyles = {
    default: css`
      max-width: ${theme.breakpoints.md};
      width: 90%;
    `,
    fullscreen: css`
      width: 100vw;
      height: 100vh;
      max-width: none;
    `,
    compact: css`
      max-width: ${theme.breakpoints.sm};
      width: 80%;
    `
  };

  return css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    opacity: ${config.isOpen ? 1 : 0};
    visibility: ${config.isOpen ? 'visible' : 'hidden'};
    transition: all 0.3s ease;
    
    &.backdrop {
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(4px);
    }
  `;
};

/**
 * Creates styles for modal content
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IErrorModalStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createModalContentStyles = (theme: ThemeTokens, config: IErrorModalStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.sm,
    sm: theme.spacing.md,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const variantStyles = {
    default: css`
      border-radius: ${theme.radius.lg};
      box-shadow: ${theme.shadows.xl};
    `,
    fullscreen: css`
      border-radius: 0;
      box-shadow: none;
    `,
    compact: css`
      border-radius: ${theme.radius.md};
      box-shadow: ${theme.shadows.lg};
    `
  };

  return css`
    background: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.medium};
    color: ${theme.colors.text.primary};
    padding: ${sizeMap[config.size || 'md']};
    border-radius: ${theme.radius.lg};
    box-shadow: ${theme.shadows.xl};
    max-height: 80vh;
    overflow-y: auto;
    position: relative;
    
    ${variantStyles[config.variant || 'default']}
    
    &:focus {
      outline: 2px solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
  `;
};

/**
 * Creates styles for modal header
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createModalHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};
  padding-bottom: ${theme.spacing.sm};
  border-bottom: 1px solid ${theme.colors.border.light};
`;

/**
 * Creates styles for modal title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createModalTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0;
  flex: 1;
`;

/**
 * Creates styles for modal body
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createModalBodyStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

/**
 * Creates styles for error message
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.md};
  line-height: ${theme.typography.lineHeight.normal};
`;

/**
 * Creates styles for error details
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorDetailsStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-family: ${theme.typography.fontFamily.mono.join(', ')};
  background: ${theme.colors.background.secondary};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  margin-top: ${theme.spacing.sm};
  max-height: 200px;
  overflow-y: auto;
`;

/**
 * Creates styles for modal actions
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createModalActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  justify-content: flex-end;
  margin-top: ${theme.spacing.lg};
`;

/**
 * Creates styles for action button
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant
 * @returns {string} CSS string for styling
 */
export const createActionButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary'): string => {
  const variantStyles = {
    primary: css`
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.brand[500]};
      
      &:hover {
        background: ${theme.colors.brand[600]};
        border-color: ${theme.colors.brand[600]};
      }
    `,
    secondary: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.medium};
      
      &:hover {
        background: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.dark};
      }
    `
  };

  return css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    
    ${variantStyles[variant]}
    
    &:focus {
      outline: 2px solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;
};

/**
 * Creates styles for close button
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCloseButtonStyles = (theme: ThemeTokens): string => css`
  background: transparent;
  border: none;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.lg};
  line-height: 1;
  transition: all 0.2s ease;
  
  &:hover {
    color: ${theme.colors.text.primary};
    background: ${theme.colors.background.secondary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates responsive styles for ErrorModal
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .modal-content {
      width: 95%;
      padding: ${theme.spacing.md};
      margin: ${theme.spacing.sm};
    }
    
    .modal-header {
      margin-bottom: ${theme.spacing.sm};
    }
    
    .modal-actions {
      flex-direction: column;
      gap: ${theme.spacing.xs};
    }
  }
`;
