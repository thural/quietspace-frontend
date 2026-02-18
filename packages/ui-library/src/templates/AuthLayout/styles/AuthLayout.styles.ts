/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { getSpacing, getColor, getBorderWidth, getRadius, getShadow, getTypography, getBreakpoint } from '../../../utils';

/**
 * Auth layout container styles
 */
export const authLayoutContainerStyles = (theme: any, variant: string = 'centered') => css`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  
  ${variant === 'centered' && css`
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, ${getColor(theme, 'primary.default')}10 0%, ${getColor(theme, 'primary.dark')}10 100%);
  `}
  
  ${variant === 'split' && css`
    flex-direction: row;
    
    .auth-left {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, ${getColor(theme, 'primary.default')} 0%, ${getColor(theme, 'primary.dark')} 100%);
      color: white;
      padding: ${getSpacing(theme, 'xl')};
      
      @media (max-width: ${getBreakpoint(theme, 'md')}) {
        display: none;
      }
    }
    
    .auth-right {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${getColor(theme, 'background.primary')};
      padding: ${getSpacing(theme, 'xl')};
    }
  `}
  
  ${variant === 'card' && css`
    align-items: center;
    justify-content: center;
    background: ${getColor(theme, 'background.secondary')};
    padding: ${getSpacing(theme, 'lg')};
  `}
`;

/**
 * Auth container styles
 */
export const authContainerStyles = (theme: any, variant: string = 'centered', maxWidth: string = '400px') => css`
  width: 100%;
  max-width: ${maxWidth};
  background: ${variant === 'card' ? getColor(theme, 'background.primary') : 'transparent'};
  border-radius: ${variant === 'card' ? getRadius(theme, 'lg') : '0'};
  box-shadow: ${variant === 'card' ? getShadow(theme, 'xl') : 'none'};
  border: ${variant === 'card' ? `${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')}` : 'none'};
  padding: ${variant === 'card' ? getSpacing(theme, 'xl') : '0'};
  
  ${variant === 'split' && css`
    max-width: none;
    width: 100%;
    padding: ${getSpacing(theme, 'xl')};
  `}
`;

/**
 * Auth header styles
 */
export const authHeaderStyles = (theme: any, showBranding: boolean = true) => css`
  text-align: center;
  margin-bottom: ${getSpacing(theme, 'xl')};
  
  .auth-logo {
    margin-bottom: ${getSpacing(theme, 'lg')};
    display: flex;
    justify-content: center;
    
    img {
      max-height: 48px;
      max-width: 200px;
    }
  }
  
  .auth-title {
    font-size: ${getTypography(theme, 'fontSize.xl')};
    font-weight: ${getTypography(theme, 'fontWeight.bold')};
    color: ${getColor(theme, 'text.primary')};
    margin-bottom: ${getSpacing(theme, 'sm')};
    line-height: 1.2;
  }
  
  .auth-subtitle {
    font-size: ${getTypography(theme, 'fontSize.md')};
    color: ${getColor(theme, 'text.secondary')};
    line-height: 1.5;
  }
`;

/**
 * Auth content styles
 */
export const authContentStyles = (theme: any) => css`
  margin-bottom: ${getSpacing(theme, 'xl')};
`;

/**
 * Auth footer styles
 */
export const authFooterStyles = (theme: any) => css`
  text-align: center;
  padding-top: ${getSpacing(theme, 'lg')};
  border-top: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  
  .auth-links {
    display: flex;
    justify-content: center;
    gap: ${getSpacing(theme, 'lg')};
    font-size: ${getTypography(theme, 'fontSize.sm')};
    
    a {
      color: ${getColor(theme, 'primary.default')};
      text-decoration: none;
      transition: color 0.2s ease;
      
      &:hover {
        color: ${getColor(theme, 'primary.dark')};
      }
    }
  }
  
  .auth-copyright {
    margin-top: ${getSpacing(theme, 'md')};
    font-size: ${getTypography(theme, 'fontSize.xs')};
    color: ${getColor(theme, 'text.tertiary')};
  }
`;

/**
 * Auth background styles
 */
export const authBackgroundStyles = (theme: any) => css`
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
    background: radial-gradient(circle at 20% 80%, ${getColor(theme, 'primary.default')}20 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, ${getColor(theme, 'primary.dark')}20 0%, transparent 50%);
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
export const authSplitContentStyles = (theme: any) => css`
  text-align: center;
  color: white;
  
  .split-title {
    font-size: ${getTypography(theme, 'fontSize.3xl')};
    font-weight: ${getTypography(theme, 'fontWeight.bold')};
    margin-bottom: ${getSpacing(theme, 'lg')};
    line-height: 1.2;
  }
  
  .split-description {
    font-size: ${getTypography(theme, 'fontSize.lg')};
    line-height: 1.6;
    margin-bottom: ${getSpacing(theme, 'xl')};
    opacity: 0.9;
  }
  
  .split-features {
    text-align: left;
    
    .feature-item {
      display: flex;
      align-items: center;
      margin-bottom: ${getSpacing(theme, 'md')};
      
      .feature-icon {
        width: 24px;
        height: 24px;
        margin-right: ${getSpacing(theme, 'sm')};
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
      }
      
      .feature-text {
        flex: 1;
        font-size: ${getTypography(theme, 'fontSize.md')};
        line-height: 1.4;
      }
    }
  }
`;
