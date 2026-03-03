/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ExtendedStatCardType, 
  ExtendedStatCardVariant,
  ExtendedStatCardSize 
} from '../interfaces/ExtendedStats.types';

/**
 * Creates extended stat card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Extended stat card configuration options
 * @returns {string} CSS class name
 */
export const createExtendedStatCardStyles = (
  theme: ThemeTokens,
  options: {
    type?: ExtendedStatCardType;
    variant?: ExtendedStatCardVariant;
    size?: ExtendedStatCardSize;
    clickable?: boolean;
    loading?: boolean;
    error?: boolean;
    hovered?: boolean;
    focused?: boolean;
  } = {}
): string => css`
  /* Extended stat card container */
  position: relative;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.lg};
  padding: ${getExtendedStatCardPadding(options.type || 'default', options.size || 'md')};
  transition: all 0.3s ease;
  cursor: ${options.clickable ? 'pointer' : 'default'};
  overflow: hidden;
  
  /* Size variations */
  ${options.size === 'xs' && css`
    padding: ${theme.spacing.sm};
    min-height: 80px;
  `}
  
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.md};
    min-height: 100px;
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.xl};
    min-height: 200px;
  `}
  
  ${options.size === 'xl' && css`
    padding: ${theme.spacing['2xl']};
    min-height: 250px;
  `}
  
  /* Type variations */
  ${options.type === 'circular' && css`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  `}
  
  ${options.type === 'progress' && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.md};
  `}
  
  ${options.type === 'gauge' && css`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  `}
  
  ${options.type === 'trend' && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.md};
  `}
  
  ${options.type === 'comparison' && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.md};
  `}
  
  /* Variant styles */
  ${options.variant === 'gradient' && css`
    background: linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#3b82f6'}, ${theme.colors.brand?.['600'] || '#2563eb'});
    color: ${theme.colors.text.inverse || '#ffffff'};
    border: none;
  `}
  
  ${options.variant === 'success' && css`
    border-color: ${theme.colors.semantic?.success || '#10b981'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.success || '#10b981'}20, ${theme.colors.semantic?.success || '#10b981'});
    color: ${theme.colors.semantic?.success || '#10b981'};
  `}
  
  ${options.variant === 'warning' && css`
    border-color: ${theme.colors.semantic?.warning || '#f59e0b'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.warning || '#fef3c7'}, ${theme.colors.semantic?.warning || '#f59e0b'});
    color: ${theme.colors.semantic?.warning || '#f59e0b'};
  `}
  
  ${options.variant === 'danger' && css`
    border-color: ${theme.colors.semantic?.error || '#ef4444'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.error || '#fef2f2'}, ${theme.colors.semantic?.error || '#ef4444'});
    color: ${theme.colors.semantic?.error || '#ef4444'};
  `}
  
  /* State styles */
  ${options.loading && css`
    opacity: 0.7;
    pointer-events: none;
  `}
  
  ${options.error && css`
    border-color: ${theme.colors.semantic?.error || '#ef4444'};
    background: ${theme.colors.semantic?.error || '#ef4444'}10;
  `}
  
  ${options.hovered && options.clickable && css`
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  `}
  
  ${options.focused && options.clickable && css`
    outline: 2px solid ${theme.colors.brand?.['500'] || '#3b82f6'};
    outline-offset: 2px;
  `}
`;

/**
 * Creates progress stat card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Progress stat card configuration options
 * @returns {string} CSS class name
 */
export const createProgressStatCardStyles = (
  theme: ThemeTokens,
  options: {
    size?: ExtendedStatCardSize;
    showPercentage?: boolean;
  } = {}
): string => css`
  /* Progress stat card container */
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  
  /* Progress container */
  .progress-container {
    position: relative;
    width: 100%;
    height: ${options.size === 'xs' ? '8px' : options.size === 'sm' ? '12px' : options.size === 'lg' ? '16px' : '12px'};
    background: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.full};
    overflow: hidden;
  }
  
  /* Progress fill */
  .progress-fill {
    height: 100%;
    background: ${theme.colors.brand?.['500'] || '#3b82f6'};
    border-radius: ${theme.radius.full};
    transition: width 0.3s ease;
  }
  
  /* Progress label */
  .progress-label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
  }
  
  /* Progress percentage */
  ${options.showPercentage && css`
    .progress-percentage {
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.bold};
      color: ${theme.colors.text.primary};
      text-align: center;
      margin-top: ${theme.spacing.sm};
    }
  `}
`;

/**
 * Creates gauge stat card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Gauge stat card configuration options
 * @returns {string} CSS class name
 */
export const createGaugeStatCardStyles = (
  theme: ThemeTokens,
  options: {
    size?: ExtendedStatCardSize;
    showPercentage?: boolean;
  } = {}
): string => css`
  /* Gauge stat card container */
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  
  /* Gauge container */
  .gauge-container {
    position: relative;
    width: ${getGaugeSize(options.size || 'md')};
    height: ${getGaugeSize(options.size || 'md')};
    
    /* Gauge circle */
    .gauge-circle {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: conic-gradient(
        ${theme.colors.brand?.['500'] || '#3b82f6'} 0deg,
        ${theme.colors.brand?.['500'] || '#3b82f6'} calc(var(--percentage) * 3.6deg),
        ${theme.colors.background.secondary} calc(var(--percentage) * 3.6deg),
        ${theme.colors.background.secondary} 360deg
      );
      position: relative;
      
      /* Inner circle */
      &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 80%;
        height: 80%;
        background: ${theme.colors.background.primary};
        border-radius: 50%;
      }
    }
    
    /* Gauge value */
    .gauge-value {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: ${options.size === 'lg' ? '2rem' : options.size === 'xl' ? '2.5rem' : '1.5rem'};
      font-weight: ${theme.typography.fontWeight.bold};
      color: ${theme.colors.text.primary};
    }
  }
  
  /* Gauge percentage */
  ${options.showPercentage && css`
    .gauge-percentage {
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.secondary};
    }
  `}
`;

/**
 * Creates comparison stat card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Comparison stat card configuration options
 * @returns {string} CSS class name
 */
export const createComparisonStatCardStyles = (
  theme: ThemeTokens,
  options: {
    showIcons?: boolean;
  } = {}
): string => css`
  /* Comparison stat card container */
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  
  /* Comparison items */
  .comparison-items {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
  
  .comparison-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.sm};
    background: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.md};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.primary};
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    .item-label {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
    }
    
    .item-value {
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
    }
  }
`;

/**
 * Creates trend stat card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Trend stat card configuration options
 * @returns {string} CSS class name
 */
export const createTrendStatCardStyles = (
  theme: ThemeTokens,
  options: {
    showChart?: boolean;
  } = {}
): string => css`
  /* Trend stat card container */
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  
  /* Trend chart */
  ${options.showChart && css`
    .trend-chart {
      width: 100%;
      height: 100px;
      
      .chart-line {
        stroke: ${theme.colors.brand?.['500'] || '#3b82f6'};
        stroke-width: 2;
        fill: none;
      }
      
      .chart-area {
        fill: ${theme.colors.brand?.['500'] || '#3b82f6'};
        opacity: 0.2;
      }
    }
  `}
  
  /* Trend period */
  .trend-period {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    text-align: center;
  }
`;

/**
 * Creates circular stat card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Circular stat card configuration options
 * @returns {string} CSS class name
 */
export const createCircularStatCardStyles = (
  theme: ThemeTokens,
  options: {
    size?: ExtendedStatCardSize;
    showPercentage?: boolean;
  } = {}
): string => css`
  /* Circular stat card container */
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  
  /* Circular progress */
  .circular-progress {
    position: relative;
    width: ${getCircularSize(options.size || 'md')};
    height: ${getCircularSize(options.size || 'md')};
    
    .progress-circle {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
      
      .progress-bg {
        fill: none;
        stroke: ${theme.colors.background.secondary};
        stroke-width: 8;
      }
      
      .progress-fill {
        fill: none;
        stroke: ${theme.colors.brand?.['500'] || '#3b82f6'};
        stroke-width: 8;
        stroke-linecap: round;
        transition: stroke-dashoffset 0.3s ease;
      }
    }
    
    .progress-value {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: ${options.size === 'lg' ? '1.5rem' : options.size === 'xl' ? '2rem' : '1.25rem'};
      font-weight: ${theme.typography.fontWeight.bold};
      color: ${theme.colors.text.primary};
    }
  }
  
  /* Circular percentage */
  ${options.showPercentage && css`
    .circular-percentage {
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.secondary};
    }
  `}
`;

/* Utility functions */
const getExtendedStatCardPadding = (type: ExtendedStatCardType, size: ExtendedStatCardSize): string => {
  const paddingMap: Record<ExtendedStatCardType, Record<ExtendedStatCardSize, string>> = {
    default: {
      xs: '0.75rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem',
      xl: '2.5rem'
    },
    compact: {
      xs: '0.5rem',
      sm: '0.75rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    detailed: {
      xs: '1rem',
      sm: '1.5rem',
      md: '2rem',
      lg: '2.5rem',
      xl: '3rem'
    },
    minimal: {
      xs: '0.5rem',
      sm: '0.75rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    circular: {
      xs: '1rem',
      sm: '1.5rem',
      md: '2rem',
      lg: '2.5rem',
      xl: '3rem'
    },
    progress: {
      xs: '1rem',
      sm: '1.5rem',
      md: '2rem',
      lg: '2.5rem',
      xl: '3rem'
    },
    gauge: {
      xs: '1rem',
      sm: '1.5rem',
      md: '2rem',
      lg: '2.5rem',
      xl: '3rem'
    },
    trend: {
      xs: '1rem',
      sm: '1.5rem',
      md: '2rem',
      lg: '2.5rem',
      xl: '3rem'
    },
    comparison: {
      xs: '1rem',
      sm: '1.5rem',
      md: '2rem',
      lg: '2.5rem',
      xl: '3rem'
    }
  };
  return paddingMap[type]?.[size] || paddingMap.default.md;
};

const getGaugeSize = (size: ExtendedStatCardSize): string => {
  const sizeMap: Record<ExtendedStatCardSize, string> = {
    xs: '60px',
    sm: '80px',
    md: '100px',
    lg: '120px',
    xl: '140px'
  };
  return sizeMap[size] || sizeMap.md;
};

const getCircularSize = (size: ExtendedStatCardSize): string => {
  const sizeMap: Record<ExtendedStatCardSize, string> = {
    xs: '60px',
    sm: '80px',
    md: '100px',
    lg: '120px',
    xl: '140px'
  };
  return sizeMap[size] || sizeMap.md;
};
