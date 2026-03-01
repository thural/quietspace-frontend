/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IRatingStyleConfig, RatingVariant, RatingIcon } from '../interfaces/IRating';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Rating component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IRatingStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createRatingStyles = (theme: ThemeTokens, config: IRatingStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { iconSize: string; gap: string; fontSize: string; padding: string }> = {
    xs: { iconSize: '12px', gap: theme.spacing.xs, fontSize: theme.typography.fontSize.xs, padding: '2px 4px' },
    sm: { iconSize: '16px', gap: theme.spacing.xs, fontSize: theme.typography.fontSize.sm, padding: '4px 8px' },
    md: { iconSize: '20px', gap: theme.spacing.sm, fontSize: theme.typography.fontSize.base, padding: '6px 12px' },
    lg: { iconSize: '24px', gap: theme.spacing.sm, fontSize: theme.typography.fontSize.lg, padding: '8px 16px' },
    xl: { iconSize: '28px', gap: theme.spacing.md, fontSize: theme.typography.fontSize.xl, padding: '12px 20px' }
  };

  const variantColors = {
    default: {
      filled: theme.colors.brand[500],
      empty: theme.colors.border.medium,
      hover: theme.colors.brand[400],
      disabled: theme.colors.text.secondary
    },
    primary: {
      filled: theme.colors.brand[600],
      empty: theme.colors.brand[200],
      hover: theme.colors.brand[500],
      disabled: theme.colors.text.secondary
    },
    secondary: {
      filled: theme.colors.semantic.success,
      empty: theme.colors.border.light,
      hover: theme.colors.semantic.success,
      disabled: theme.colors.text.secondary
    },
    outline: {
      filled: theme.colors.brand[500],
      empty: 'transparent',
      hover: theme.colors.brand[400],
      disabled: theme.colors.text.secondary
    },
    ghost: {
      filled: theme.colors.brand[500],
      empty: 'transparent',
      hover: theme.colors.background.secondary,
      disabled: theme.colors.text.secondary
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: inline-flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    
    .rating-container {
      display: flex;
      align-items: center;
      gap: ${sizeMap[config.size || 'md'].gap};
      cursor: ${config.disabled || config.readonly ? 'default' : 'pointer'};
      padding: ${sizeMap[config.size || 'md'].padding};
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      ${!config.readonly && !config.disabled && css`
        &:hover {
          background: ${config.variant === 'ghost' ? theme.colors.background.secondary : 'transparent'};
        }
      `}
    }
    
    .rating-stars {
      display: flex;
      align-items: center;
      gap: ${sizeMap[config.size || 'md'].gap};
    }
    
    .rating-star {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      color: ${colors.empty};
      cursor: ${config.disabled || config.readonly ? 'default' : 'pointer'};
      transition: all 0.2s ease;
      position: relative;
      line-height: 1;
      
      ${config.disabled ? css`
        cursor: not-allowed;
      ` : ''}
      
      ${!config.readonly && !config.disabled && config.allowHover && css`
        &:hover {
          color: ${colors.hover};
          transform: scale(1.1);
        }
      `}
      
      &.filled {
        color: ${colors.filled};
      }
      
      &.half-filled {
        position: relative;
        
        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          background: ${colors.filled};
          clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);
        }
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
        border-radius: ${theme.radius.xs};
      }
    }
    
    .rating-value {
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin-left: ${theme.spacing.sm};
    }
    
    .rating-count {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      margin-left: ${theme.spacing.xs};
    }
    
    .rating-clear {
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: ${colors.disabled};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      cursor: pointer;
      padding: 2px;
      border-radius: ${theme.radius.xs};
      transition: all 0.2s ease;
      margin-left: ${theme.spacing.xs};
      
      &:hover {
        color: ${theme.colors.semantic.error};
        background: ${theme.colors.semantic.error}10;
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    }
    
    /* Icon-specific styles */
    .rating-star[data-icon="star"] {
      &::before {
        clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);
      }
    }
    
    .rating-star[data-icon="heart"] {
      &::before {
        clip-path: polygon(0 50%, 25% 0, 50% 25%, 75% 0, 100% 50%, 75% 100%, 50% 75%, 25% 100%);
      }
    }
    
    .rating-star[data-icon="thumbs-up"] {
      &::before {
        clip-path: polygon(0 50%, 30% 30%, 30% 0, 70% 0, 70% 30%, 100% 50%, 70% 70%, 70% 100%, 30% 100%, 30% 70%);
      }
    }
    
    .rating-star[data-icon="diamond"] {
      &::before {
        clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
      }
    }
  `;
};

/**
 * Creates responsive styles for Rating
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .rating-container {
      padding: 4px 8px;
      gap: ${theme.spacing.xs};
    }
    
    .rating-stars {
      gap: ${theme.spacing.xs};
    }
    
    .rating-star {
      font-size: 16px;
    }
    
    .rating-value {
      font-size: ${theme.typography.fontSize.sm};
      margin-left: ${theme.spacing.xs};
    }
    
    .rating-count {
      font-size: ${theme.typography.fontSize.xs};
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .rating-container {
      padding: 2px 4px;
      gap: ${theme.spacing.xs};
    }
    
    .rating-stars {
      gap: ${theme.spacing.xs};
    }
    
    .rating-star {
      font-size: 14px;
    }
    
    .rating-value {
      font-size: ${theme.typography.fontSize.xs};
      margin-left: ${theme.spacing.xs};
    }
    
    .rating-count {
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;

/**
 * Creates animation keyframes for rating
 * @returns {string} CSS string for animations
 */
export const createRatingAnimations = (): string => css`
  @keyframes rating-star-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
  }
  
  @keyframes rating-star-in {
    from {
      opacity: 0;
      transform: scale(0.5) rotate(-180deg);
    }
    to {
      opacity: 1;
      transform: scale(1) rotate(0deg);
    }
  }
  
  @keyframes rating-star-hover {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
  }
  
  @keyframes rating-clear-fade {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }
`;
