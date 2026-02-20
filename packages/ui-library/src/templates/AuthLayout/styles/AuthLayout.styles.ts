/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates auth layout container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Layout variant ('centered', 'split', 'card')
 * @returns {string} CSS string for auth layout container styling
 */
export const createAuthLayoutContainerStyles = (theme: ThemeTokens, variant: string = 'centered'): string => css`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  
  ${variant === 'centered' && css`
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, ${theme.colors.brand[500]} 0%, ${theme.colors.brand[600]} 100%);
  `}
  
  ${variant === 'split' && css`
    flex-direction: row;
    
    .auth-left {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, ${theme.colors.brand[500]} 0%, ${theme.colors.brand[600]} 100%);
      color: white;
      padding: ${theme.spacing.xl};
      
      @media (max-width: ${theme.breakpoints.md}) {
        display: none;
      }
    }
    
    .auth-right {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${theme.colors.background.primary};
      padding: ${theme.spacing.xl};
    }
  `}
  
  ${variant === 'card' && css`
    align-items: center;
    justify-content: center;
    background: ${theme.colors.background.secondary};
    padding: ${theme.spacing.lg};
  `}
`;

/**
 * Creates auth container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Layout variant ('centered', 'split', 'card')
 * @param {string} maxWidth - Maximum width for the container
 * @returns {string} CSS string for auth container styling
 */
export const createAuthContainerStyles = (theme: ThemeTokens, variant: string = 'centered', maxWidth: string = '400px'): string => css`
  width: 100%;
  max-width: ${maxWidth};
  background: ${variant === 'card' ? theme.colors.background.primary : 'transparent'};
  border-radius: ${variant === 'card' ? theme.radius.lg : '0'};
  box-shadow: ${variant === 'card' ? theme.shadows.xl : 'none'};
  border: ${variant === 'card' ? `${theme.border.sm} solid ${theme.colors.border.light}` : 'none'};
  padding: ${variant === 'card' ? theme.spacing.xl : '0'};
  
  ${variant === 'split' && css`
    max-width: none;
    width: 100%;
    padding: ${theme.spacing.xl};
  `}
`;

/**
 * Creates auth header styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} showBranding - Whether to show branding elements
 * @returns {string} CSS string for auth header styling
 */
export const createAuthHeaderStyles = (theme: ThemeTokens, showBranding: boolean = true): string => css`
  text-align: center;
  margin-bottom: ${theme.spacing.xl};
  
  ${showBranding && css`
    .auth-logo {
      margin-bottom: ${theme.spacing.lg};
      display: flex;
      justify-content: center;
      
      img {
        max-height: 48px;
        max-width: 200px;
      }
    }
  `}
  
  .auth-title {
    font-size: ${theme.typography.fontSize.xl};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.sm};
    line-height: 1.2;
  }
  
  .auth-subtitle {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.secondary};
    line-height: 1.5;
  }
`;

/**
 * Creates auth content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for auth content styling
 */
export const createAuthContentStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.xl};
`;

/**
 * Creates auth footer styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for auth footer styling
 */
export const createAuthFooterStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  padding-top: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  
  .auth-links {
    display: flex;
    justify-content: center;
    gap: ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.sm};
    
    a {
      color: ${theme.colors.brand[500]};
      text-decoration: none;
      transition: color 0.2s ease;
      
      &:hover {
        color: ${theme.colors.brand[600]};
      }
    }
  }
  
  .auth-copyright {
    margin-top: ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.xs};
    color: ${theme.colors.text.tertiary};
  }
`;

/**
 * Creates auth background styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for auth background styling
 */
export const createAuthBackgroundStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, ${theme.colors.brand[500]}20 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, ${theme.colors.brand[600]}20 0%, transparent 50%);
    opacity: 0.6;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.1;
  }
`;

/**
 * Creates auth split content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for auth split content styling
 */
export const createAuthSplitContentStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  color: white;
  
  .split-title {
    font-size: ${theme.typography.fontSize['3xl']};
    font-weight: ${theme.typography.fontWeight.bold};
    margin-bottom: ${theme.spacing.lg};
    line-height: 1.2;
  }
  
  .split-description {
    font-size: ${theme.typography.fontSize.lg};
    line-height: 1.6;
    margin-bottom: ${theme.spacing.xl};
    opacity: 0.9;
  }
  
  .split-features {
    text-align: left;
    
    .feature-item {
      display: flex;
      align-items: center;
      margin-bottom: ${theme.spacing.md};
      
      .feature-icon {
        width: 24px;
        height: 24px;
        margin-right: ${theme.spacing.sm};
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
      }
      
      .feature-text {
        flex: 1;
        font-size: ${theme.typography.fontSize.base};
        line-height: 1.4;
      }
    }
  }
`;

// Legacy exports for backward compatibility
/** @deprecated Use createAuthLayoutContainerStyles instead */
export const authLayoutContainerStyles = createAuthLayoutContainerStyles;

/** @deprecated Use createAuthContainerStyles instead */
export const authContainerStyles = createAuthContainerStyles;

/** @deprecated Use createAuthHeaderStyles instead */
export const authHeaderStyles = createAuthHeaderStyles;

/** @deprecated Use createAuthContentStyles instead */
export const authContentStyles = createAuthContentStyles;

/** @deprecated Use createAuthFooterStyles instead */
export const authFooterStyles = createAuthFooterStyles;

/** @deprecated Use createAuthBackgroundStyles instead */
export const authBackgroundStyles = createAuthBackgroundStyles;

/** @deprecated Use createAuthSplitContentStyles instead */
export const authSplitContentStyles = createAuthSplitContentStyles;
