/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IAvatarStyleConfig, AvatarShape } from '../interfaces/IAvatar';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Avatar component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createAvatarStyles = (theme: ThemeTokens, config: IAvatarStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: '24px',
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '64px'
  };

  const fontSizeMap: Record<ComponentSize, string> = {
    xs: theme.typography.fontSize.xs,
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg,
    xl: theme.typography.fontSize.xl
  };

  const shapeStyles = {
    circle: css`
      border-radius: 50%;
    `,
    square: css`
      border-radius: ${theme.radius.sm};
    `,
    rounded: css`
      border-radius: ${theme.radius.lg};
    `
  };

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: ${sizeMap[config.size || 'md']};
    height: ${sizeMap[config.size || 'md']};
    font-size: ${fontSizeMap[config.size || 'md']};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.inverse};
    background: ${theme.colors.background.tertiary};
    overflow: hidden;
    user-select: none;
    
    ${shapeStyles[config.shape || 'circle']}
    
    ${config.border ? css`
      border: 2px solid ${theme.colors.border.light};
    ` : ''}
    
    ${config.shadow ? css`
      box-shadow: ${theme.shadows.md};
    ` : ''}
    
    ${config.clickable ? css`
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        transform: scale(1.05);
        box-shadow: ${theme.shadows.lg};
      }
      
      &:active {
        transform: scale(0.95);
      }
    ` : ''}
    
    ${config.loading ? css`
      background: ${theme.colors.background.secondary};
      
      &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20%;
        height: 20%;
        margin: -10% 0 0 -10%;
        border: 2px solid ${theme.colors.border.medium};
        border-radius: 50%;
        border-top-color: ${theme.colors.brand[500]};
        animation: spin 1s linear infinite;
      }
      
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    ` : ''}
    
    .avatar-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    
    .avatar-fallback {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      text-transform: uppercase;
      background: linear-gradient(135deg, ${theme.colors.brand[400]}, ${theme.colors.brand[600]});
    }
    
    .avatar-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      opacity: 0.7;
    }
  `;
};

/**
 * Creates styles for status indicator
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} position - Status position
 * @returns {string} CSS string for styling
 */
export const createStatusStyles = (theme: ThemeTokens, position: string = 'bottom-right'): string => {
  const positionMap: Record<string, string> = {
    'top-right': css`
      top: 0;
      right: 0;
    `,
    'bottom-right': css`
      bottom: 0;
      right: 0;
    `,
    'top-left': css`
      top: 0;
      left: 0;
    `,
    'bottom-left': css`
      bottom: 0;
      left: 0;
    `
  };

  return css`
    position: absolute;
    width: 25%;
    height: 25%;
    border: 2px solid ${theme.colors.background.primary};
    border-radius: 50%;
    
    ${positionMap[position]}
    
    &.online {
      background: ${theme.colors.semantic.success};
    }
    
    &.offline {
      background: ${theme.colors.text.tertiary};
    }
    
    &.away {
      background: ${theme.colors.semantic.warning};
    }
    
    &.busy {
      background: ${theme.colors.semantic.error};
    }
    
    &.invisible {
      background: transparent;
      border-color: ${theme.colors.border.medium};
    }
  `;
};

/**
 * Creates styles for badge
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} position - Badge position
 * @param {string} variant - Badge variant
 * @returns {string} CSS string for styling
 */
export const createBadgeStyles = (theme: ThemeTokens, position: string = 'top-right', variant: string = 'primary'): string => {
  const positionMap: Record<string, string> = {
    'top-right': css`
      top: -5%;
      right: -5%;
    `,
    'bottom-right': css`
      bottom: -5%;
      right: -5%;
    `,
    'top-left': css`
      top: -5%;
      left: -5%;
    `,
    'bottom-left': css`
      bottom: -5%;
      left: -5%;
    `
  };

  const variantMap: Record<string, string> = {
    primary: css`
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
    `,
    secondary: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    `,
    success: css`
      background: ${theme.colors.semantic.success};
      color: ${theme.colors.text.inverse};
    `,
    warning: css`
      background: ${theme.colors.semantic.warning};
      color: ${theme.colors.text.inverse};
    `,
    danger: css`
      background: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
    `,
    info: css`
      background: ${theme.colors.semantic.info};
      color: ${theme.colors.text.inverse};
    `
  };

  return css`
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 40%;
    height: 40%;
    font-size: 0.7em;
    font-weight: ${theme.typography.fontWeight.semibold};
    padding: 2px;
    border-radius: ${theme.radius.full};
    
    ${positionMap[position]}
    ${variantMap[variant]}
  `;
};

/**
 * Creates responsive styles for Avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .avatar {
      width: 32px;
      height: 32px;
      font-size: ${theme.typography.fontSize.sm};
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .avatar {
      width: 28px;
      height: 28px;
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;
