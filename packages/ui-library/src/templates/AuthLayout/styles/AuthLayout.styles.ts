/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Auth layout container styles
 */
export const authLayoutContainerStyles = (theme: ThemeTokens, variant: string = 'centered') => css`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  
  ${variant === 'centered' && css`
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, ${theme.colors.brand[500]}10 0%, ${theme.colors.brand[600]}10 100%);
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
 * Auth container styles
 */
export const authContainerStyles = (theme: ThemeTokens, variant: string = 'centered', maxWidth: string = '400px') => css`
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
 * Auth header styles
 */
export const authHeaderStyles = (theme: ThemeTokens, showBranding: boolean = true) => css`
  text-align: center;
  margin-bottom: ${theme.spacing.xl};
  
  .auth-logo {
    margin-bottom: ${theme.spacing.lg};
    display: flex;
    justify-content: center;
    
    img {
      max-height: 48px;
      max-width: 200px;
    }
  }
  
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
 * Auth content styles
 */
export const authContentStyles = (theme: ThemeTokens) => css`
  margin-bottom: ${theme.spacing.xl};
`;

/**
 * Auth footer styles
 */
export const authFooterStyles = (theme: ThemeTokens) => css`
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
 * Auth background styles
 */
export const authBackgroundStyles = (theme: ThemeTokens) => css`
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
 * Auth split content styles
 */
export const authSplitContentStyles = (theme: ThemeTokens) => css`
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
