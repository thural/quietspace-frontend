/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  SliderType, 
  SliderOrientation, 
  SliderSize, 
  SliderVariant, 
  SliderHandleType, 
  SliderMarkType 
} from '../interfaces/Sliders.types';

/**
 * Creates base slider styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Slider configuration options
 * @returns {string} CSS class name
 */
export const createSliderStyles = (
  theme: ThemeTokens,
  options: {
    orientation?: SliderOrientation;
    size?: SliderSize;
    variant?: SliderVariant;
    disabled?: boolean;
    readonly?: boolean;
    isDragging?: boolean;
    isFocused?: boolean;
    isHovered?: boolean;
  } = {}
): string => css`
  /* Slider container */
  position: relative;
  display: flex;
  align-items: center;
  user-select: none;
  outline: none;
  
  /* Orientation styles */
  ${options.orientation === 'vertical' && css`
    flex-direction: column;
    width: ${getSliderSize(options.size || 'md')};
    height: 200px;
  `}
  
  ${options.orientation === 'horizontal' && css`
    width: 100%;
    height: ${getSliderSize(options.size || 'md')};
  `}
  
  /* Size variations */
  ${options.size === 'sm' && css`
    ${options.orientation === 'horizontal' ? 'height: 24px;' : 'width: 24px;'}
  `}
  
  ${options.size === 'lg' && css`
    ${options.orientation === 'horizontal' ? 'height: 48px;' : 'width: 48px;'}
  `}
  
  /* State styles */
  ${options.disabled && css`
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  `}
  
  ${options.readonly && css`
    cursor: default;
    pointer-events: none;
  `}
  
  ${options.isFocused && !options.disabled && !options.readonly && css`
    .slider-track::before {
      box-shadow: 0 0 0 3px ${getVariantColor(theme, options.variant || 'default')};
    }
  `}
  
  ${options.isHovered && !options.disabled && !options.readonly && css`
    .slider-handle {
      transform: scale(1.1);
    }
  `}
  
  ${options.isDragging && css`
    cursor: grabbing;
    
    .slider-handle {
      transform: scale(1.2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
  `}
`;

/**
 * Creates slider track styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Track configuration options
 * @returns {string} CSS class name
 */
export const createSliderTrackStyles = (
  theme: ThemeTokens,
  options: {
    orientation?: SliderOrientation;
    variant?: SliderVariant;
    showTrack?: boolean;
    disabled?: boolean;
    percentage?: number | number[];
  } = {}
): string => css`
  /* Track container */
  position: absolute;
  background: ${options.disabled ? theme.colors.background.disabled || '#f3f4f6' : theme.colors.border.primary};
  border-radius: ${theme.radius.full};
  cursor: pointer;
  
  /* Orientation styles */
  ${options.orientation === 'horizontal' && css`
    top: 50%;
    left: 0;
    right: 0;
    height: ${getTrackHeight(options.variant || 'default')};
    transform: translateY(-50%);
  `}
  
  ${options.orientation === 'vertical' && css`
    left: 50%;
    top: 0;
    bottom: 0;
    width: ${getTrackHeight(options.variant || 'default')};
    transform: translateX(-50%);
  `}
  
  /* Progress fill */
  ${options.showTrack !== false && css`
    &::before {
      content: '';
      position: absolute;
      background: ${getVariantColor(theme, options.variant || 'default')};
      border-radius: ${theme.radius.full};
      transition: all 0.2s ease;
      
      ${options.orientation === 'horizontal' ? css`
        top: 0;
        left: 0;
        bottom: 0;
        width: ${Array.isArray(options.percentage) ? options.percentage.map(p => `${p}%`).join(', ') : `${options.percentage || 0}%`};
        height: 100%;
      ` : css`
        top: 0;
        left: 0;
        right: 0;
        height: ${Array.isArray(options.percentage) ? options.percentage.map(p => `${p}%`).join(', ') : `${options.percentage || 0}%`};
        width: 100%;
      `}
    }
  `}
`;

/**
 * Creates slider handle styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Handle configuration options
 * @returns {string} CSS class name
 */
export const createSliderHandleStyles = (
  theme: ThemeTokens,
  options: {
    orientation?: SliderOrientation;
    size?: SliderSize;
    variant?: SliderVariant;
    handleType?: SliderHandleType;
    disabled?: boolean;
    isDragging?: boolean;
    position?: { x: number; y: number };
  } = {}
): string => css`
  /* Handle base */
  position: absolute;
  background: ${options.disabled ? theme.colors.background.disabled || '#f3f4f6' : getVariantColor(theme, options.variant || 'default')};
  border: 2px solid ${options.disabled ? theme.colors.border.disabled || '#e5e7eb' : getVariantColor(theme, options.variant || 'default')};
  border-radius: ${options.handleType === 'thumb' ? '50%' : theme.radius.full};
  cursor: ${options.disabled ? 'not-allowed' : 'grab'};
  transition: all 0.2s ease;
  z-index: 2;
  
  /* Handle type styles */
  ${options.handleType === 'thumb' && css`
    width: ${getHandleSize(options.size || 'md')};
    height: ${getHandleSize(options.size || 'md')};
    
    ${options.orientation === 'horizontal' ? css`
      top: 50%;
      transform: translate(-50%, -50%);
    ` : css`
      left: 50%;
      transform: translate(-50%, -50%);
    `}
  `}
  
  ${options.handleType === 'dot' && css`
    width: 12px;
    height: 12px;
    border-radius: 50%;
    
    ${options.orientation === 'horizontal' ? css`
      top: 50%;
      transform: translate(-50%, -50%);
    ` : css`
      left: 50%;
      transform: translate(-50%, -50%);
    `}
  `}
  
  ${options.handleType === 'line' && css`
    ${options.orientation === 'horizontal' ? css`
      width: 4px;
      height: ${getHandleSize(options.size || 'md')};
      top: 50%;
      transform: translate(-50%, -50%);
    ` : css`
      width: ${getHandleSize(options.size || 'md')};
      height: 4px;
      left: 50%;
      transform: translate(-50%, -50%);
    `}
  `}
  
  /* Position styles */
  ${options.position && css`
    ${options.orientation === 'horizontal' ? css`
      left: ${options.position.x}px;
      top: 50%;
      transform: translate(-50%, -50%);
    ` : css`
      top: ${options.position.y}px;
      left: 50%;
      transform: translate(-50%, -50%);
    `}
  `}
  
  /* State styles */
  ${options.isDragging && css`
    cursor: grabbing;
    transform: scale(1.2);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  `}
  
  ${!options.disabled && css`
    &:hover {
      transform: scale(1.1);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
    
    &:active {
      transform: scale(0.95);
    }
  `}
`;

/**
 * Creates slider marks styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Marks configuration options
 * @returns {string} CSS class name
 */
export const createSliderMarksStyles = (
  theme: ThemeTokens,
  options: {
    orientation?: SliderOrientation;
    marks?: Array<{ value: number; label?: string; type?: SliderMarkType }>;
    disabled?: boolean;
  } = {}
): string => css`
  /* Marks container */
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  
  ${options.orientation === 'horizontal' && css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 ${getHandleSize('md') / 2};
  `}
  
  ${options.orientation === 'vertical' && css`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: ${getHandleSize('md') / 2} 0;
  `}
  
  /* Mark styles */
  .mark {
    position: relative;
    color: ${options.disabled ? theme.colors.text.disabled || '#9ca3af' : theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.xs};
    font-weight: ${theme.typography.fontWeight.medium};
    
    &::before {
      content: '';
      position: absolute;
      background: ${options.disabled ? theme.colors.border.disabled || '#e5e7eb' : theme.colors.border.primary};
      border-radius: 50%;
    }
  }
  
  /* Tick mark */
  .mark[data-type="tick"]::before {
    width: 2px;
    height: 8px;
    
    ${options.orientation === 'horizontal' ? css`
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    ` : css`
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(90deg);
    `}
  `}
  
  /* Dot mark */
  .mark[data-type="dot"]::before {
    width: 6px;
    height: 6px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  `}
  
  /* Line mark */
  .mark[data-type="line"]::before {
    ${options.orientation === 'horizontal' ? css`
      width: 1px;
      height: 12px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    ` : css`
      width: 12px;
      height: 1px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(90deg);
    `}
  `}
`;

/**
 * Creates slider value display styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Value display configuration options
 * @returns {string} CSS class name
 */
export const createSliderValueStyles = (
  theme: ThemeTokens,
  options: {
    orientation?: SliderOrientation;
    size?: SliderSize;
    variant?: SliderVariant;
    showTooltip?: boolean;
    position?: { x: number; y: number };
    value?: string | number;
  } = {}
): string => css`
  /* Value display */
  position: absolute;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  white-space: nowrap;
  z-index: 3;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  /* Position styles */
  ${options.position && css`
    ${options.orientation === 'horizontal' ? css`
      ${options.position.y < 0 ? css`
        bottom: calc(100% + 8px);
      ` : css`
        top: calc(-100% - 8px);
      `}
      left: 50%;
      transform: translateX(-50%);
    ` : css`
      ${options.position.x < 0 ? css`
        right: calc(100% + 8px);
      ` : css`
        left: calc(-100% - 8px);
      `}
      top: 50%;
      transform: translateY(-50%);
    `}
  `}
  
  /* Tooltip styles */
  ${options.showTooltip && css`
    &::after {
      content: '';
      position: absolute;
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid ${theme.colors.border.primary};
      
      ${options.orientation === 'horizontal' ? css`
        ${options.position.y < 0 ? css`
          bottom: -4px;
          transform: translateX(-50%) rotate(180deg);
        ` : css`
          top: -4px;
          transform: translateX(-50%);
        `}
      ` : css`
        ${options.position.x < 0 ? css`
          right: -4px;
          transform: translateY(-50%) rotate(-90deg);
        ` : css`
          left: -4px;
          transform: translateY(-50%) rotate(90deg);
        `}
      `}
    }
  `}
`;

/**
 * Creates range slider styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Range slider configuration options
 * @returns {string} CSS class name
 */
export const createRangeSliderStyles = (
  theme: ThemeTokens,
  options: {
    orientation?: SliderOrientation;
    size?: SliderSize;
    variant?: SliderVariant;
    values?: number[];
    min?: number;
    max?: number;
  } = {}
): string => css`
  /* Range slider container */
  position: relative;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  
  /* Range values */
  .range-values {
    display: flex;
    gap: ${theme.spacing.xs};
    align-items: center;
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    margin-bottom: ${theme.spacing.sm};
  }
  
  .range-value {
    background: ${theme.colors.background.secondary};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
  }
`;

/* Utility functions */
const getSliderSize = (size: SliderSize): string => {
  const sizeMap: Record<SliderSize, string> = {
    sm: '32px',
    md: '40px',
    lg: '48px'
  };
  return sizeMap[size] || sizeMap.md;
};

const getHandleSize = (size: SliderSize): string => {
  const sizeMap: Record<SliderSize, string> = {
    sm: '16px',
    md: '20px',
    lg: '24px'
  };
  return sizeMap[size] || sizeMap.md;
};

const getTrackHeight = (variant: SliderVariant): string => {
  const heightMap: Record<SliderVariant, string> = {
    default: '4px',
    primary: '6px',
    secondary: '4px',
    success: '6px',
    warning: '6px',
    danger: '6px'
  };
  return heightMap[variant] || heightMap.default;
};

const getVariantColor = (theme: ThemeTokens, variant: SliderVariant): string => {
  const colorMap: Record<SliderVariant, string> = {
    default: theme.colors.brand?.['500'] || '#3b82f6',
    primary: theme.colors.brand?.['500'] || '#3b82f6',
    secondary: theme.colors.text.secondary,
    success: theme.colors.semantic?.success || '#10b981',
    warning: theme.colors.semantic?.warning || '#f59e0b',
    danger: theme.colors.semantic?.error || '#ef4444'
  };
  return colorMap[variant] || colorMap.default;
};
