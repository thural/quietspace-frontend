/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IDataVisualizationStyleConfig, DataVisualizationChartType, DataVisualizationAnimation } from '../interfaces/IDataVisualization';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for DataVisualization component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IDataVisualizationStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createDataVisualizationStyles = (theme: ThemeTokens, config: IDataVisualizationStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; height: string; iconSize: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: '24px', iconSize: '14px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: '32px', iconSize: '16px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: '40px', iconSize: '18px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: '48px', iconSize: '20px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: '56px', iconSize: '24px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500],
      grid: theme.colors.border.light
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[600],
      grid: theme.colors.brand[100]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + '20',
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500],
      grid: theme.colors.border.medium
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500],
      grid: theme.colors.border.medium
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500],
      grid: theme.colors.border.light
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  // Animation styles
  const animationStyles: Record<DataVisualizationAnimation, string> = {
    none: css`
      animation: none;
    `,
    ease: css`
      animation: data-viz-ease 0.3s ease-out;
    `,
    'ease-in': css`
      animation: data-viz-ease-in 0.3s ease-in;
    `,
    'ease-out': css`
      animation: data-viz-ease-out 0.3s ease-out;
    `,
    'ease-in-out': css`
      animation: data-viz-ease-in-out 0.3s ease-in-out;
    `,
    linear: css`
      animation: data-viz-linear 0.3s linear;
    `,
    bounce: css`
      animation: data-viz-bounce 0.5s ease-out;
    `,
    elastic: css`
      animation: data-viz-elastic 0.6s ease-out;
    `
  };

  return css`
    .data-visualization {
      display: flex;
      flex-direction: column;
      width: 100%;
      position: relative;
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      .data-viz-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .data-viz-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
        }
        
        .data-viz-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .data-viz-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
      }
      
      .data-viz-content {
        display: flex;
        flex: 1;
        position: relative;
        min-height: 200px;
        
        ${config.animation && animationStyles[config.animation]}
        
        .data-viz-chart {
          width: 100%;
          height: 100%;
          position: relative;
          
          .chart-svg {
            width: 100%;
            height: 100%;
            
            .chart-line {
              fill: none;
              stroke-width: 2;
              stroke-linecap: round;
              stroke-linejoin: round;
            }
            
            .chart-area {
              fill-opacity: 0.3;
            }
            
            .chart-bar {
              fill: ${colors.info};
              stroke: ${colors.info};
              stroke-width: 1;
            }
            
            .chart-pie {
              stroke: ${colors.background};
              stroke-width: 2;
            }
            
            .chart-donut {
              fill: none;
              stroke: ${colors.background};
              stroke-width: 2;
            }
            
            .chart-point {
              fill: ${colors.info};
              stroke: ${colors.background};
              stroke-width: 2;
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                r: 6;
                fill: ${colors.hover};
              }
            }
            
            .chart-grid-line {
              stroke: ${colors.grid};
              stroke-width: 1;
              stroke-dasharray: 2, 2;
            }
            
            .chart-axis {
              stroke: ${colors.textSecondary};
              stroke-width: 1;
              
              .axis-label {
                fill: ${colors.textSecondary};
                font-size: ${theme.typography.fontSize.sm};
              }
              
              .axis-tick {
                stroke: ${colors.textSecondary};
                font-size: ${theme.typography.fontSize.xs};
              }
            }
          }
        }
        
        .data-viz-legend {
          position: absolute;
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          padding: ${theme.spacing.sm};
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          z-index: 100;
          
          .legend-title {
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            margin-bottom: ${theme.spacing.xs};
          }
          
          .legend-items {
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.xs};
            
            .legend-item {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.xs};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                opacity: 0.8;
              }
              
              &.disabled {
                opacity: 0.5;
                cursor: not-allowed;
              }
              
              .legend-color {
                width: 12px;
                height: 12px;
                border-radius: ${theme.radius.xs};
                border: 1px solid ${colors.border};
              }
              
              .legend-label {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.text};
              }
            }
          }
        }
        
        .data-viz-tooltip {
          position: absolute;
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          padding: ${theme.spacing.sm};
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          z-index: 200;
          pointer-events: none;
          
          .tooltip-title {
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            margin-bottom: ${theme.spacing.xs};
          }
          
          .tooltip-content {
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            white-space: nowrap;
          }
          
          .tooltip-arrow {
            position: absolute;
            width: 0;
            height: 0;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-top: 6px solid ${colors.background};
            border-bottom: 6px solid transparent;
          }
        }
      }
      
      .data-viz-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-top: 1px solid ${colors.border};
        
        .data-viz-info {
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.textSecondary};
        }
        
        .data-viz-actions {
          display: flex;
          gap: ${theme.spacing.sm};
        }
      }
    }
    
    .data-viz-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .data-viz-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.errorBorder};
      line-height: 1.4;
    }
    
    .data-viz-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .data-viz-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .data-viz-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for DataVisualization
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .data-viz-content {
      min-height: 150px;
    }
    
    .data-viz-legend {
      .legend-items {
        .legend-item {
          .legend-color {
            width: 10px;
            height: 10px;
          }
          
          .legend-label {
            font-size: ${theme.typography.fontSize.xs};
          }
        }
      }
    }
    
    .data-viz-tooltip {
      .tooltip-title {
        font-size: ${theme.typography.fontSize.xs};
      }
      
      .tooltip-content {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .data-viz-header {
      padding: ${theme.spacing.sm};
      flex-direction: column;
      gap: ${theme.spacing.sm};
      
      .data-viz-title {
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .data-viz-actions {
        width: 100%;
        justify-content: center;
        
        .data-viz-button {
          flex: 1;
        }
      }
    }
    
    .data-viz-content {
      min-height: 120px;
    }
    
    .data-viz-footer {
      padding: ${theme.spacing.sm};
      flex-direction: column;
      gap: ${theme.spacing.sm};
    }
  }
`;

/**
 * Creates animation keyframes for data visualization
 * @returns {string} CSS string for animations
 */
export const createDataVisualizationAnimations = (): string => css`
  @keyframes data-viz-ease {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes data-viz-ease-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes data-viz-ease-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes data-viz-ease-in-out {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    50% {
      opacity: 1;
      transform: translateY(0);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes data-viz-linear {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes data-viz-bounce {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    20% {
      opacity: 1;
      transform: translateY(-5px);
    }
    40% {
      opacity: 1;
      transform: translateY(0);
    }
    50% {
      opacity: 1;
      transform: translateY(-3px);
    }
    60% {
      opacity: 1;
      transform: translateY(0);
    }
    80% {
      opacity: 1;
      transform: translateY(-1px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes data-viz-elastic {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    20% {
      opacity: 1;
      transform: translateY(-15px);
    }
    40% {
      opacity: 1;
      transform: translateY(5px);
    }
    60% {
      opacity: 1;
      transform: translateY(-3px);
    }
    80% {
      opacity: 1;
      transform: translateY(1px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes data-viz-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes data-viz-point-pulse {
    0%, 100% {
      r: 4;
    }
    50% {
      r: 6;
    }
  }
  
  @keyframes data-viz-tooltip-fade-in {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes data-viz-tooltip-fade-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-5px);
    }
  }
`;
