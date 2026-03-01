/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITooltipStyleConfig, TooltipVariant, TooltipPosition, ComponentSize } from '../interfaces/ITooltip';

/**
 * Creates base styles for Tooltip component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITooltipStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTooltipStyles = (theme: ThemeTokens, config: ITooltipStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; borderRadius: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, borderRadius: theme.radius.xs },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, borderRadius: theme.radius.sm },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, borderRadius: theme.radius.md },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, borderRadius: theme.radius.lg },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, borderRadius: theme.radius.xl }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.tertiary,
      color: theme.colors.text.primary,
      border: theme.colors.border.medium
    },
    primary: {
      background: theme.colors.brand[500],
      color: theme.colors.text.inverse,
      border: theme.colors.brand[500]
    },
    secondary: {
      background: theme.colors.background.secondary,
      color: theme.colors.text.primary,
      border: theme.colors.border.medium
    },
    success: {
      background: theme.colors.semantic.success,
      color: theme.colors.text.inverse,
      border: theme.colors.semantic.success
    },
    warning: {
      background: theme.colors.semantic.warning,
      color: theme.colors.text.inverse,
      border: theme.colors.semantic.warning
    },
    error: {
      background: theme.colors.semantic.error,
      color: theme.colors.text.inverse,
      border: theme.colors.semantic.error
    },
    info: {
      background: theme.colors.brand[100],
      color: theme.colors.brand[700],
      border: theme.colors.brand[200]
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    position: ${config.position === 'absolute' ? 'absolute' : 'fixed'};
    z-index: ${theme.zIndex.tooltip || 1000};
    display: ${config.visible ? 'block' : 'none'};
    pointer-events: ${config.interactive ? 'auto' : 'none'};
    
    .tooltip-content {
      position: relative;
      max-width: 300px;
      padding: ${sizeMap[config.size || 'md'].padding};
      background: ${colors.background};
      color: ${colors.color};
      border: 1px solid ${colors.border};
      border-radius: ${sizeMap[config.size || 'md'].borderRadius};
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      line-height: 1.4;
      text-align: left;
      box-shadow: ${theme.shadows.lg};
      transition: all 0.2s ease;
      opacity: ${config.visible ? 1 : 0};
      transform: ${config.visible ? 'translateY(0) scale(1)' : 'translateY(-4px) scale(0.95)'};
      
      ${config.interactive ? css`
        cursor: default;
      ` : ''}
    }
    
    .tooltip-arrow {
      position: absolute;
      width: 0;
      height: 0;
      border: ${config.arrowSize || 6}px solid transparent;
      
      &.tooltip-arrow-top {
        bottom: -${(config.arrowSize || 6) * 2}px;
        left: 50%;
        transform: translateX(-50%);
        border-top-color: ${colors.border};
      }
      
      &.tooltip-arrow-bottom {
        top: -${(config.arrowSize || 6) * 2}px;
        left: 50%;
        transform: translateX(-50%);
        border-bottom-color: ${colors.border};
      }
      
      &.tooltip-arrow-left {
        right: -${(config.arrowSize || 6) * 2}px;
        top: 50%;
        transform: translateY(-50%);
        border-left-color: ${colors.border};
      }
      
      &.tooltip-arrow-right {
        left: -${(config.arrowSize || 6) * 2}px;
        top: 50%;
        transform: translateY(-50%);
        border-right-color: ${colors.border};
      }
      
      &.tooltip-arrow-top-left {
        bottom: -${(config.arrowSize || 6) * 2}px;
        left: ${theme.spacing.md};
        border-top-color: ${colors.border};
      }
      
      &.tooltip-arrow-top-right {
        bottom: -${(config.arrowSize || 6) * 2}px;
        right: ${theme.spacing.md};
        border-top-color: ${colors.border};
      }
      
      &.tooltip-arrow-bottom-left {
        top: -${(config.arrowSize || 6) * 2}px;
        left: ${theme.spacing.md};
        border-bottom-color: ${colors.border};
      }
      
      &.tooltip-arrow-bottom-right {
        top: -${(config.arrowSize || 6) * 2}px;
        right: ${theme.spacing.md};
        border-bottom-color: ${colors.border};
      }
    }
  `;
};

/**
 * Creates positioning styles for Tooltip
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TooltipPosition} position - Tooltip position
 * @param {number} offset - Tooltip offset
 * @returns {string} CSS string for positioning
 */
export const createTooltipPositioning = (theme: ThemeTokens, position: TooltipPosition, offset: number = 8): string => {
  const positionStyles = {
    top: css`
      bottom: calc(100% + ${offset}px);
      left: 50%;
      transform: translateX(-50%);
    `,
    'top-left': css`
      bottom: calc(100% + ${offset}px);
      left: 0;
    `,
    'top-right': css`
      bottom: calc(100% + ${offset}px);
      right: 0;
    `,
    bottom: css`
      top: calc(100% + ${offset}px);
      left: 50%;
      transform: translateX(-50%);
    `,
    'bottom-left': css`
      top: calc(100% + ${offset}px);
      left: 0;
    `,
    'bottom-right': css`
      top: calc(100% + ${offset}px);
      right: 0;
    `,
    left: css`
      right: calc(100% + ${offset}px);
      top: 50%;
      transform: translateY(-50%);
    `,
    right: css`
      left: calc(100% + ${offset}px);
      top: 50%;
      transform: translateY(-50%);
    `
  };

  return positionStyles[position] || positionStyles.top;
};

/**
 * Creates responsive styles for Tooltip
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .tooltip-content {
      max-width: 250px;
      font-size: ${theme.typography.fontSize.sm};
      padding: 6px 12px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .tooltip-content {
      max-width: 200px;
      font-size: ${theme.typography.fontSize.xs};
      padding: 4px 8px;
    }
  }
`;

/**
 * Creates animation keyframes for tooltip
 * @returns {string} CSS string for animations
 */
export const createTooltipAnimations = (): string => css`
  @keyframes tooltip-fade-in {
    from {
      opacity: 0;
      transform: translateY(-4px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  
  @keyframes tooltip-fade-out {
    from {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    to {
      opacity: 0;
      transform: translateY(-4px) scale(0.95);
    }
  }
  
  @keyframes tooltip-slide-in-top {
    from {
      opacity: 0;
      transform: translateY(-8px) translateX(-50%) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) translateX(-50%) scale(1);
    }
  }
  
  @keyframes tooltip-slide-in-bottom {
    from {
      opacity: 0;
      transform: translateY(8px) translateX(-50%) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) translateX(-50%) scale(1);
    }
  }
  
  @keyframes tooltip-slide-in-left {
    from {
      opacity: 0;
      transform: translateX(-8px) translateY(-50%) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateX(0) translateY(-50%) scale(1);
    }
  }
  
  @keyframes tooltip-slide-in-right {
    from {
      opacity: 0;
      transform: translateX(8px) translateY(-50%) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateX(0) translateY(-50%) scale(1);
    }
  }
`;
