/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IProgressStyleConfig, ProgressVariant, ProgressShape } from '../interfaces/IProgress';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Progress component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IProgressStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createProgressStyles = (theme: ThemeTokens, config: IProgressStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { width: string; height: string; strokeWidth: string }> = {
    xs: { width: '40px', height: '40px', strokeWidth: '3px' },
    sm: { width: '60px', height: '60px', strokeWidth: '4px' },
    md: { width: '80px', height: '80px', strokeWidth: '5px' },
    lg: { width: '120px', height: '120px', strokeWidth: '6px' },
    xl: { width: '160px', height: '160px', strokeWidth: '8px' }
  };

  const radiusMap: Record<string, string> = {
    none: '0',
    sm: theme.radius.sm,
    md: theme.radius.md,
    lg: theme.radius.lg,
    xl: theme.radius.xl,
    full: '50%'
  };

  const variantColors = {
    success: {
      stroke: theme.colors.semantic.success,
      fill: theme.colors.semantic.success,
      trail: theme.colors.semantic.success + '20'
    },
    error: {
      stroke: theme.colors.semantic.error,
      fill: theme.colors.semantic.error,
      trail: theme.colors.semantic.error + '20'
    },
    warning: {
      stroke: theme.colors.semantic.warning,
      fill: theme.colors.semantic.warning,
      trail: theme.colors.semantic.warning + '20'
    },
    info: {
      stroke: theme.colors.semantic.info,
      fill: theme.colors.semantic.info,
      trail: theme.colors.semantic.info + '20'
    },
    default: {
      stroke: theme.colors.brand[500],
      fill: theme.colors.brand[500],
      trail: theme.colors.brand[200]
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    
    ${config.vertical ? css`
      flex-direction: column;
      width: ${config.size ? sizeMap[config.size].width : '100%'};
      height: ${config.size ? sizeMap[config.size].height : '8px'};
    ` : css`
      flex-direction: row;
      width: ${config.size ? sizeMap[config.size].width : '100%'};
      height: ${config.size ? sizeMap[config.size].height : '8px'};
    `}
    
    ${config.shape === 'circle' || config.shape === 'semicircle' ? css`
      .progress-circle {
        position: relative;
        display: inline-block;
        
        svg {
          transform: ${config.reversed ? 'rotate(-90deg)' : 'rotate(-90deg)'};
          ${config.vertical ? 'transform: rotate(0deg)' : ''}
        }
        
        .progress-path {
          fill: none;
          stroke: ${colors.trail};
          stroke-width: ${config.size ? sizeMap[config.size].strokeWidth : '5px'};
          stroke-linecap: ${config.showCap ? 'round' : 'butt'};
          transition: all 0.3s ease;
        }
        
        .progress-path-fill {
          fill: none;
          stroke: ${colors.stroke};
          stroke-width: ${config.size ? sizeMap[config.size].strokeWidth : '5px'};
          stroke-linecap: ${config.showCap ? 'round' : 'butt'};
          transition: all 0.3s ease;
          stroke-dasharray: ${config.striped ? '5, 5' : 'none'};
          animation: ${config.animated ? 'progress-dash 20s linear infinite' : 'none'};
        }
        
        .progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: ${theme.typography.fontSize.sm};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${theme.colors.text.primary};
          text-align: center;
        }
      }
    ` : css`
      .progress-line {
        position: relative;
        width: 100%;
        height: 100%;
        background: ${colors.trail};
        border-radius: ${config.radius ? radiusMap[config.radius || 'md'] : theme.radius.md};
        overflow: hidden;
        
        .progress-bar {
          height: 100%;
          background: ${colors.stroke};
          border-radius: ${config.radius ? radiusMap[config.radius || 'md'] : theme.radius.md};
          transition: all 0.3s ease;
          position: relative;
          
          ${config.striped ? css`
            background-image: linear-gradient(
              45deg,
              rgba(255, 255, 255, 0.15) 25%,
              transparent 25%,
              transparent 50%,
              rgba(255, 255, 255, 0.15) 50%,
              transparent 50%,
              transparent 75%,
              rgba(255, 255, 255, 0.15) 75%,
              transparent
            );
            background-size: 20px 20px;
            animation: ${config.animated ? 'progress-stripes 1s linear infinite' : 'none'};
          ` : ''}
          
          ${config.animated ? css`
            animation: progress-pulse 2s ease-in-out infinite;
          ` : ''}
        }
        
        .progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: ${theme.typography.fontSize.sm};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${theme.colors.text.inverse};
          text-align: center;
          z-index: 1;
        }
      }
    `}
    
    ${config.indeterminate ? css`
      .progress-bar {
        width: 30%;
        animation: progress-indeterminate 1.5s ease-in-out infinite;
      }
      
      .progress-path-fill {
        stroke-dasharray: 2.5, 2.5;
        animation: progress-dash 1.5s ease-in-out infinite;
      }
    ` : ''}
    
    ${config.segments ? css`
      .progress-line {
        display: flex;
        gap: ${config.gap || 2}px;
      }
      
      .progress-segment {
        flex: 1;
        height: 100%;
        background: ${colors.trail};
        border-radius: ${config.radius ? radiusMap[config.radius || 'md'] : theme.radius.md};
        
        &:not(:last-child) {
          border-radius: ${config.showCap ? radiusMap[config.radius || 'md'] : theme.radius.md} 0 0 ${config.showCap ? radiusMap[config.radius || 'md'] : theme.radius.md} ${config.showCap ? radiusMap[config.radius || 'md'] : theme.radius.md};
        }
        
        &:last-child {
          border-radius: 0 ${config.showCap ? radiusMap[config.radius || 'md'] : theme.radius.md} ${config.showCap ? radiusMap[config.radius || 'md'] : theme.radius.md} 0;
        }
        
        &.filled {
          background: ${colors.stroke};
        }
      }
    ` : ''}
  `;
};

/**
 * Creates styles for progress container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates responsive styles for Progress
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .progress-circle {
      svg {
        width: 60px;
        height: 60px;
      }
      
      .progress-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
    
    .progress-line {
      .progress-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .progress-circle {
      svg {
        width: 40px;
        height: 40px;
      }
      
      .progress-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
    
    .progress-line {
      .progress-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
`;

/**
 * Creates animation keyframes for progress
 * @returns {string} CSS string for animations
 */
export const createProgressAnimations = (): string => css`
  @keyframes progress-dash {
    from {
      stroke-dashoffset: 0;
    }
    to {
      stroke-dashoffset: -10;
    }
  }
  
  @keyframes progress-stripes {
    from {
      background-position: 0 0;
    }
    to {
      background-position: 20px 20px;
    }
  }
  
  @keyframes progress-indeterminate {
    0% {
      left: -30%;
    }
    60% {
      left: 100%;
    }
    100% {
      left: 100%;
    }
  }
  
  @keyframes progress-pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.7;
    }
    100% {
      opacity: 1;
    }
  }
`;
