/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ILoaderStyleConfig, LoaderVariant } from '../interfaces/ILoader';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Loader component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ILoaderStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createLoaderStyles = (theme: ThemeTokens, config: ILoaderStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { width: string; height: string; fontSize: string }> = {
    xs: { width: '20px', height: '20px', fontSize: theme.typography.fontSize.xs },
    sm: { width: '30px', height: '30px', fontSize: theme.typography.fontSize.sm },
    md: { width: '40px', height: '40px', fontSize: theme.typography.fontSize.base },
    lg: { width: '50px', height: '50px', fontSize: theme.typography.fontSize.lg },
    xl: { width: '60px', height: '60px', fontSize: theme.typography.fontSize.xl }
  };

  const radiusMap: Record<string, string> = {
    none: '0',
    sm: theme.radius.sm,
    md: theme.radius.md,
    lg: theme.radius.lg,
    xl: theme.radius.xl,
    full: '50%'
  };

  const speedMap: Record<string, number> = {
    slow: 3,
    normal: 1.5,
    fast: 0.8
  };

  const variantStyles = {
    default: css`
      .loader-spinner {
        border: 3px solid ${theme.colors.brand[500]};
        border-top: 3px solid ${theme.colors.background.primary};
        border-radius: ${config.radius ? radiusMap[config.radius] : theme.radius.md};
        animation: spin ${speedMap[config.speed || 'normal']}s linear infinite;
      }
    `,
    dots: css`
      .loader-dots {
        display: flex;
        gap: ${theme.spacing.xs};
        
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: ${theme.colors.brand[500]};
          animation: dot-pulse ${speedMap[config.speed || 'normal']}s ease-in-out infinite;
          
          &:nth-child(2) { animation-delay: 0.2s; }
          &:nth-child(3) { animation-delay: 0.4s; }
        }
      }
    `,
    pulse: css`
      .loader-pulse {
        width: 100%;
        height: 100%;
        background: ${theme.colors.brand[500]};
        border-radius: ${config.radius ? radiusMap[config.radius] : theme.radius.md};
        animation: pulse ${speedMap[config.speed || 'normal']}s ease-in-out infinite;
      }
    `,
    spinner: css`
      .loader-spinner {
        border: 3px solid ${theme.colors.brand[500]};
        border-top: 3px solid ${theme.colors.background.primary};
        border-radius: ${config.radius ? radiusMap[config.radius] : theme.radius.md};
        animation: spin ${speedMap[config.speed || 'normal']}s linear infinite;
      }
    `,
    bars: css`
      .loader-bars {
        display: flex;
        gap: ${theme.spacing.xs};
        align-items: flex-end;
        
        .bar {
          width: 4px;
          background: ${theme.colors.brand[500]};
          border-radius: 2px;
          animation: bar-stretch ${speedMap[config.speed || 'normal']}s ease-in-out infinite;
          
          &:nth-child(2) { animation-delay: 0.2s; }
          &:nth-child(3) { animation-delay: 0.4s; }
          &:nth-child(4) { animation-delay: 0.6s; }
        }
      }
    `,
    circular: css`
      .loader-circular {
        position: relative;
        
        .circular-segment {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 3px solid ${theme.colors.background.primary};
          border-radius: 50%;
          border-top-color: ${theme.colors.brand[500]};
          animation: circular-rotate ${speedMap[config.speed || 'normal']}s linear infinite;
          
          &:nth-child(1) { transform: rotate(0deg); }
          &:nth-child(2) { transform: rotate(45deg); }
          &:nth-child(3) { transform: rotate(90deg); }
          &:nth-child(4) { transform: rotate(135deg); }
          &:nth-child(5) { transform: rotate(180deg); }
          &:nth-child(6) { transform: rotate(225deg); }
          &:nth-child(7) { transform: rotate(270deg); }
          &:nth-child(8) { transform: rotate(315deg); }
        }
      }
    `
  };

  return css`
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    
    ${config.overlay ? css`
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${config.overlayColor || 'rgba(0, 0, 0, 0.5)'};
      z-index: 9999;
      backdrop-filter: blur(2px);
    ` : ''}
    
    .loader-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.md};
      background: ${theme.colors.background.primary};
      border-radius: ${config.radius ? radiusMap[config.radius] : theme.radius.md};
      box-shadow: ${theme.shadows.md};
      min-width: ${sizeMap[config.size || 'md'].width};
      min-height: ${sizeMap[config.size || 'md'].height};
      
      ${config.loading ? css`
        opacity: 1;
        visibility: visible;
      ` : css`
        opacity: 0;
        visibility: hidden;
      `}
      
      ${variantStyles[config.variant || 'default']}
      
      .loader-icon {
        font-size: ${sizeMap[config.size || 'md'].fontSize};
        color: ${theme.colors.brand[500]};
      }
      
      .loader-text {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.primary};
        text-align: center;
        
        ${config.textPosition === 'top' ? css`
          order: -1;
          margin-bottom: ${theme.spacing.sm};
        ` : ''}
        
        ${config.textPosition === 'bottom' ? css`
          order: 1;
          margin-top: ${theme.spacing.sm};
        ` : ''}
        
        ${config.textPosition === 'left' ? css`
          order: -1;
          margin-right: ${theme.spacing.sm};
          align-self: flex-start;
        ` : ''}
        
        ${config.textPosition === 'right' ? css`
          order: 1;
          margin-left: ${theme.spacing.sm};
          align-self: flex-end;
        ` : ''}
      }
    }
  `;
};

/**
 * Creates responsive styles for Loader
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .loader-container {
      min-width: 120px;
      min-height: 120px;
      padding: ${theme.spacing.sm};
      
      .loader-icon {
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .loader-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .loader-container {
      min-width: 100px;
      min-height: 100px;
      padding: ${theme.spacing.sm};
      
      .loader-icon {
        font-size: ${theme.typography.fontSize.xs};
      }
      
      .loader-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
`;

/**
 * Creates animation keyframes for loader
 * @returns {string} CSS string for animations
 */
export const createLoaderAnimations = (): string => css`
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  @keyframes dot-pulse {
    0%, 80%, 100% {
      opacity: 0.3;
      transform: scale(1);
    }
    40% {
      opacity: 1;
      transform: scale(1.2);
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.5;
      transform: scale(0.9);
    }
  }
  
  @keyframes bar-stretch {
    0%, 40%, 100% {
      height: 20%;
    }
    20% {
      height: 40%;
    }
    60% {
      height: 60%;
    }
    80% {
      height: 80%;
    }
  }
  
  @keyframes circular-rotate {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;
