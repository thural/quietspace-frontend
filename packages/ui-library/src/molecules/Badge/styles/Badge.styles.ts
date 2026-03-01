/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBadgeStyleConfig, BadgeVariant, BadgeShape } from '../interfaces/IBadge';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Badge component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IBadgeStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createBadgeStyles = (theme: ThemeTokens, config: IBadgeStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; minWidth: string; height: string }> = {
    xs: { padding: '2px 6px', fontSize: theme.typography.fontSize.xs, minWidth: '16px', height: '16px' },
    sm: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, minWidth: '20px', height: '20px' },
    md: { padding: '6px 10px', fontSize: theme.typography.fontSize.sm, minWidth: '24px', height: '24px' },
    lg: { padding: '8px 12px', fontSize: theme.typography.fontSize.base, minWidth: '28px', height: '28px' },
    xl: { padding: '10px 14px', fontSize: theme.typography.fontSize.lg, minWidth: '32px', height: '32px' }
  };

  const shapeMap: Record<string, string> = {
    rounded: theme.radius.md,
    square: '0',
    pill: '9999px',
    circle: '50%'
  };

  const variantColors = {
    default: {
      background: theme.colors.background.secondary,
      color: theme.colors.text.primary,
      border: theme.colors.border.light
    },
    primary: {
      background: theme.colors.brand[500],
      color: theme.colors.text.inverse,
      border: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.tertiary,
      color: theme.colors.text.secondary,
      border: theme.colors.border.medium
    },
    success: {
      background: theme.colors.semantic.success,
      color: theme.colors.text.inverse,
      border: theme.colors.semantic.success
    },
    error: {
      background: theme.colors.semantic.error,
      color: theme.colors.text.inverse,
      border: theme.colors.semantic.error
    },
    warning: {
      background: theme.colors.semantic.warning,
      color: theme.colors.text.inverse,
      border: theme.colors.semantic.warning
    },
    info: {
      background: theme.colors.semantic.info,
      color: theme.colors.text.inverse,
      border: theme.colors.semantic.info
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    font-weight: ${theme.typography.fontWeight.semibold};
    line-height: 1;
    white-space: nowrap;
    vertical-align: middle;
    transition: all 0.2s ease;
    
    ${config.positioned ? css`
      position: absolute;
      z-index: 10;
      transform: translate(50%, -50%);
      
      &[data-position="top-right"] {
        top: 0;
        right: 0;
      }
      
      &[data-position="top-left"] {
        top: 0;
        left: 0;
        transform: translate(-50%, -50%);
      }
      
      &[data-position="bottom-right"] {
        bottom: 0;
        right: 0;
        transform: translate(50%, 50%);
      }
      
      &[data-position="bottom-left"] {
        bottom: 0;
        left: 0;
        transform: translate(-50%, 50%);
      }
    ` : ''}
    
    ${config.dot ? css`
      width: ${sizeMap[config.size || 'md'].height};
      height: ${sizeMap[config.size || 'md'].height};
      min-width: auto;
      padding: 0;
      border-radius: 50%;
      
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: ${colors.background};
        animation: badge-pulse 2s ease-in-out infinite;
      }
    ` : css`
      padding: ${sizeMap[config.size || 'md'].padding};
      min-width: ${sizeMap[config.size || 'md'].minWidth};
      height: ${sizeMap[config.size || 'md'].height};
      border-radius: ${shapeMap[config.shape || 'rounded']};
      background: ${colors.background};
      color: ${colors.color};
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      border: 1px solid ${colors.border};
    `}
    
    ${config.clickable && !config.disabled ? css`
      cursor: pointer;
      
      &:hover {
        opacity: 0.8;
        transform: ${config.positioned ? 'translate(50%, -50%) scale(1.1)' : 'scale(1.05)'};
      }
      
      &:active {
        transform: ${config.positioned ? 'translate(50%, -50%) scale(0.95)' : 'scale(0.95)'};
      }
    ` : ''}
    
    ${config.disabled ? css`
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    ` : ''}
    
    .badge-content {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      
      .badge-icon {
        font-size: inherit;
        line-height: 1;
      }
      
      .badge-text {
        font-size: inherit;
        font-weight: inherit;
        line-height: 1;
      }
    }
  `;
};

/**
 * Creates styles for badge container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  display: inline-block;
`;

/**
 * Creates responsive styles for Badge
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .badge {
      font-size: ${theme.typography.fontSize.xs};
      padding: 4px 6px;
      min-width: 20px;
      height: 20px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .badge {
      font-size: ${theme.typography.fontSize.xs};
      padding: 2px 4px;
      min-width: 16px;
      height: 16px;
    }
  }
`;

/**
 * Creates animation keyframes for badge
 * @returns {string} CSS string for animations
 */
export const createBadgeAnimations = (): string => css`
  @keyframes badge-pulse {
    0% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.6;
      transform: scale(1.2);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes badge-bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-4px);
    }
  }
  
  @keyframes badge-fade-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;
