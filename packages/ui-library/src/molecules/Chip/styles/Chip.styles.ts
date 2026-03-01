/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IChipStyleConfig, ChipVariant, ChipShape } from '../interfaces/IChip';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Chip component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IChipStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createChipStyles = (theme: ThemeTokens, config: IChipStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; iconSize: string; gap: string }> = {
    xs: { padding: '2px 6px', fontSize: theme.typography.fontSize.xs, iconSize: '12px', gap: theme.spacing.xs },
    sm: { padding: '4px 8px', fontSize: theme.typography.fontSize.sm, iconSize: '14px', gap: theme.spacing.xs },
    md: { padding: '6px 12px', fontSize: theme.typography.fontSize.base, iconSize: '16px', gap: theme.spacing.xs },
    lg: { padding: '8px 16px', fontSize: theme.typography.fontSize.lg, iconSize: '18px', gap: theme.spacing.sm },
    xl: { padding: '10px 20px', fontSize: theme.typography.fontSize.xl, iconSize: '20px', gap: theme.spacing.sm }
  };

  const shapeMap: Record<ChipShape, { borderRadius: string }> = {
    rounded: { borderRadius: theme.radius.sm },
    square: { borderRadius: '0' },
    pill: { borderRadius: '9999px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.secondary,
      color: theme.colors.text.primary,
      border: theme.colors.border.medium,
      hover: theme.colors.background.tertiary,
      active: theme.colors.background.quaternary,
      selected: theme.colors.brand[100]
    },
    primary: {
      background: theme.colors.brand[100],
      color: theme.colors.brand[700],
      border: theme.colors.brand[300],
      hover: theme.colors.brand[200],
      active: theme.colors.brand[300],
      selected: theme.colors.brand[500]
    },
    secondary: {
      background: theme.colors.semantic.success + '20',
      color: theme.colors.semantic.success,
      border: theme.colors.semantic.success + '40',
      hover: theme.colors.semantic.success + '30',
      active: theme.colors.semantic.success + '40',
      selected: theme.colors.semantic.success
    },
    success: {
      background: theme.colors.semantic.success + '20',
      color: theme.colors.semantic.success,
      border: theme.colors.semantic.success + '40',
      hover: theme.colors.semantic.success + '30',
      active: theme.colors.semantic.success + '40',
      selected: theme.colors.semantic.success
    },
    warning: {
      background: theme.colors.semantic.warning + '20',
      color: theme.colors.semantic.warning,
      border: theme.colors.semantic.warning + '40',
      hover: theme.colors.semantic.warning + '30',
      active: theme.colors.semantic.warning + '40',
      selected: theme.colors.semantic.warning
    },
    error: {
      background: theme.colors.semantic.error + '20',
      color: theme.colors.semantic.error,
      border: theme.colors.semantic.error + '40',
      hover: theme.colors.semantic.error + '30',
      active: theme.colors.semantic.error + '40',
      selected: theme.colors.semantic.error
    },
    info: {
      background: theme.colors.brand[500] + '20',
      color: theme.colors.brand[500],
      border: theme.colors.brand[500] + '40',
      hover: theme.colors.brand[500] + '30',
      active: theme.colors.brand[500] + '40',
      selected: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];
  const shape = shapeMap[config.shape || 'rounded'];

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${size.gap};
    padding: ${size.padding};
    font-size: ${size.fontSize};
    font-weight: ${theme.typography.fontWeight.medium};
    line-height: 1;
    background: ${config.selected ? colors.selected : colors.background};
    color: ${config.selected ? theme.colors.text.inverse : colors.color};
    border: 1px solid ${colors.border};
    border-radius: ${shape.borderRadius};
    cursor: ${config.disabled ? 'not-allowed' : 'pointer'};
    transition: all 0.2s ease;
    text-decoration: none;
    white-space: nowrap;
    user-select: none;
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    ${!config.disabled && css`
      &:hover {
        background: ${config.selected ? colors.selected : colors.hover};
        border-color: ${colors.border};
        transform: translateY(-1px);
        box-shadow: 0 2px 4px ${theme.colors.shadow.light};
      }
      
      &:active {
        background: ${config.selected ? colors.selected : colors.active};
        transform: translateY(0);
        box-shadow: none;
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `}
    
    .chip-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${size.iconSize};
      line-height: 1;
    }
    
    .chip-label {
      display: flex;
      align-items: center;
      line-height: 1;
    }
    
    .chip-close {
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: inherit;
      font-size: ${size.iconSize};
      line-height: 1;
      cursor: pointer;
      padding: 0;
      margin-left: ${theme.spacing.xs};
      border-radius: 50%;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.overlay};
        transform: scale(1.1);
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 1px;
      }
    }
    
    /* Link specific styles */
    ${config.isLink && css`
      &:hover {
        text-decoration: none;
      }
      
      &:visited {
        color: inherit;
      }
    `}
  `;
};

/**
 * Creates responsive styles for Chip
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .chip {
      padding: 4px 8px;
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .chip-icon {
      font-size: 14px;
    }
    
    .chip-close {
      font-size: 14px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .chip {
      padding: 2px 6px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .chip-icon {
      font-size: 12px;
    }
    
    .chip-close {
      font-size: 12px;
    }
  }
`;

/**
 * Creates animation keyframes for chip
 * @returns {string} CSS string for animations
 */
export const createChipAnimations = (): string => css`
  @keyframes chip-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes chip-out {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }
  
  @keyframes chip-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
  
  @keyframes chip-shake {
    0%, 100% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(-2px);
    }
    75% {
      transform: translateX(2px);
    }
  }
  
  @keyframes chip-bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-4px);
    }
  }
`;
