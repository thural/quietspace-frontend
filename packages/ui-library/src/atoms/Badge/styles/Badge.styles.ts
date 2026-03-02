/** @jsxImportSource @emotion/css */
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { BadgeVariant, BadgeShape, BadgePosition } from '../interfaces/IBadge';

/**
 * Badge animation keyframes
 */
const badgePulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const badgeEnter = keyframes`
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const badgeExit = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(0);
    opacity: 0;
  }
`;

/**
 * Size mapping for badge dimensions
 */
const getSizeStyles = (size: ComponentSize, theme: ThemeTokens) => {
  const sizeMap = {
    xs: {
      fontSize: theme.typography.fontSize.xs,
      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
      minWidth: theme.spacing.lg,
      height: theme.spacing.lg,
      borderRadius: theme.radius.sm,
    },
    sm: {
      fontSize: theme.typography.fontSize.sm,
      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
      minWidth: theme.spacing.xl,
      height: theme.spacing.xl,
      borderRadius: theme.radius.sm,
    },
    md: {
      fontSize: theme.typography.fontSize.base,
      padding: `${theme.spacing.xs} ${theme.spacing.md}`,
      minWidth: theme.spacing.xxl,
      height: theme.spacing.xxl,
      borderRadius: theme.radius.md,
    },
    lg: {
      fontSize: theme.typography.fontSize.lg,
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      minWidth: theme.spacing['3xl'],
      height: theme.spacing['3xl'],
      borderRadius: theme.radius.md,
    },
    xl: {
      fontSize: theme.typography.fontSize.xl,
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      minWidth: theme.spacing['4xl'],
      height: theme.spacing['4xl'],
      borderRadius: theme.radius.lg,
    },
  };

  return sizeMap[size] || sizeMap.md;
};

/**
 * Variant color mapping for badge styling
 */
const getVariantStyles = (variant: BadgeVariant, theme: ThemeTokens) => {
  const variantMap = {
    default: {
      backgroundColor: theme.colors.neutral[100],
      color: theme.colors.neutral[900],
      border: `1px solid ${theme.colors.neutral[200]}`,
    },
    primary: {
      backgroundColor: theme.colors.brand[500],
      color: theme.colors.background.transparent,
      border: `1px solid ${theme.colors.brand[500]}`,
    },
    secondary: {
      backgroundColor: theme.colors.neutral[600],
      color: theme.colors.background.transparent,
      border: `1px solid ${theme.colors.neutral[600]}`,
    },
    success: {
      backgroundColor: theme.colors.semantic.success,
      color: theme.colors.background.transparent,
      border: `1px solid ${theme.colors.semantic.success}`,
    },
    warning: {
      backgroundColor: theme.colors.semantic.warning,
      color: theme.colors.background.transparent,
      border: `1px solid ${theme.colors.semantic.warning}`,
    },
    error: {
      backgroundColor: theme.colors.semantic.error,
      color: theme.colors.background.transparent,
      border: `1px solid ${theme.colors.semantic.error}`,
    },
    info: {
      backgroundColor: theme.colors.semantic.info,
      color: theme.colors.background.transparent,
      border: `1px solid ${theme.colors.semantic.info}`,
    },
    light: {
      backgroundColor: theme.colors.neutral[50],
      color: theme.colors.neutral[700],
      border: `1px solid ${theme.colors.neutral[200]}`,
    },
    dark: {
      backgroundColor: theme.colors.neutral[900],
      color: theme.colors.background.transparent,
      border: `1px solid ${theme.colors.neutral[900]}`,
    },
    outline: {
      backgroundColor: theme.colors.background.transparent,
      color: theme.colors.brand[500],
      border: `1px solid ${theme.colors.brand[500]}`,
    },
    ghost: {
      backgroundColor: theme.colors.background.transparent,
      color: theme.colors.neutral[600],
      border: `1px solid transparent`,
    },
    filled: {
      backgroundColor: theme.colors.brand[500],
      color: theme.colors.text.inverse,
      border: `1px solid ${theme.colors.brand[500]}`,
    },
  };

  return variantMap[variant] || variantMap.default;
};

/**
 * Shape mapping for badge styling
 */
const getShapeStyles = (shape: BadgeShape) => {
  const shapeMap = {
    rounded: {
      borderRadius: '0.375rem',
    },
    square: {
      borderRadius: '0',
    },
    pill: {
      borderRadius: '9999px',
    },
    circle: {
      borderRadius: '50%',
      aspectRatio: '1',
    },
    left: {
      borderRadius: '0.375rem 0 0 0.375rem',
    },
    right: {
      borderRadius: '0.375rem 0.375rem 0 0',
    },
    center: {
      borderRadius: '0.375rem',
    },
  };

  return shapeMap[shape] || shapeMap.rounded;
};

/**
 * Position mapping for overlay badges
 */
const getPositionStyles = (position: string) => {
  const positionMap: Record<string, any> = {
    'top-right': {
      top: '-8px',
      right: '-8px',
    },
    'top-left': {
      top: '-8px',
      left: '-8px',
    },
    'bottom-right': {
      bottom: '-8px',
      right: '-8px',
    },
    'bottom-left': {
      bottom: '-8px',
      left: '-8px',
    },
    top: {
      top: '-8px',
      left: '50%',
      transform: 'translateX(-50%)',
    },
    bottom: {
      bottom: '-8px',
      left: '50%',
      transform: 'translateX(-50%)',
    },
    left: {
      left: '-8px',
      top: '50%',
      transform: 'translateY(-50%)',
    },
    right: {
      right: '-8px',
      top: '50%',
      transform: 'translateY(-50%)',
    },
    center: {
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
    },
  };

  return positionMap[position] || positionMap['top-right'];
};

/**
 * Creates base badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgeVariant} variant - Badge variant
 * @param {ComponentSize} size - Badge size
 * @param {BadgeShape} shape - Badge shape
 * @returns {string} CSS string for badge styling
 */
export const createBadgeStyles = (
  theme: ThemeTokens,
  variant: BadgeVariant = 'default',
  size: ComponentSize = 'md',
  shape: BadgeShape = 'rounded'
): string => {
  const sizeStyles = getSizeStyles(size, theme);
  const variantStyles = getVariantStyles(variant, theme);
  const shapeStyles = getShapeStyles(shape);

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: ${theme.typography.fontWeight.medium};
    font-family: ${theme.typography.fontFamily.sans[0]};
    line-height: 1;
    white-space: nowrap;
    vertical-align: middle;
    text-transform: none;
    letter-spacing: 0;
    user-select: none;
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
    cursor: default;
    outline: none;
    
    /* Size styles */
    font-size: ${sizeStyles.fontSize};
    padding: ${sizeStyles.padding};
    min-width: ${sizeStyles.minWidth};
    height: ${sizeStyles.height};
    border-radius: ${shapeStyles.borderRadius};
    
    /* Variant styles */
    background-color: ${variantStyles.backgroundColor};
    color: ${variantStyles.color};
    border: ${variantStyles.border};
    
    /* Shape overrides */
    border-radius: ${shapeStyles.borderRadius};
    
    /* Interactive states */
    &:hover {
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.sm};
    }
    
    &:focus {
      outline: 2px solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
    
    &:active {
      transform: translateY(0);
      box-shadow: ${theme.shadows.sm};
    }
    
    /* Disabled state */
    &:disabled,
    &.disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
      
      &:hover {
        transform: none;
        box-shadow: none;
      }
    }
    
    /* Animation states */
    &.animating-enter {
      animation: ${badgeEnter} ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
    }
    
    &.animating-exit {
      animation: ${badgeExit} ${theme.animation.duration.fast} ${theme.animation.easing.easeIn};
    }
    
    &.animating-pulse {
      animation: ${badgePulse} ${theme.animation.duration.slow} ${theme.animation.easing.easeInOut} infinite;
    }
  `;
};

/**
 * Creates interactive badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for interactive badge styling
 */
export const createInteractiveBadgeStyles = (theme: ThemeTokens): string => css`
  cursor: pointer;
  
  &:hover {
    transform: translateY(-1px) scale(1.05);
    box-shadow: ${theme.shadows.md};
  }
  
  &:active {
    transform: translateY(0) scale(0.98);
  }
`;

/**
 * Creates dot badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgeVariant} variant - Badge variant
 * @param {ComponentSize} size - Badge size
 * @returns {string} CSS string for dot badge styling
 */
export const createDotBadgeStyles = (
  theme: ThemeTokens,
  variant: BadgeVariant = 'default',
  size: ComponentSize = 'md'
): string => {
  const variantStyles = getVariantStyles(variant, theme);

  const sizeMap = {
    xs: { width: '6px', height: '6px' },
    sm: { width: '8px', height: '8px' },
    md: { width: '10px', height: '10px' },
    lg: { width: '12px', height: '12px' },
    xl: { width: '14px', height: '14px' },
  };

  const dotSize = sizeMap[size] || sizeMap.md;

  return css`
    display: inline-block;
    width: ${dotSize.width};
    height: ${dotSize.height};
    border-radius: 50%;
    background-color: ${variantStyles.backgroundColor};
    border: 2px solid ${theme.colors.background.primary};
    box-shadow: ${theme.shadows.sm};
    animation: ${badgePulse} ${theme.animation.duration.slow} ${theme.animation.easing.easeInOut} infinite;
  `;
};

/**
 * Creates count badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgeVariant} variant - Badge variant
 * @param {ComponentSize} size - Badge size
 * @returns {string} CSS string for count badge styling
 */
export const createCountBadgeStyles = (
  theme: ThemeTokens,
  variant: BadgeVariant = 'default',
  size: ComponentSize = 'md'
): string => {
  const variantStyles = getVariantStyles(variant, theme);

  const sizeMap = {
    xs: { fontSize: theme.typography.fontSize.xs, padding: '2px 6px' },
    sm: { fontSize: theme.typography.fontSize.sm, padding: '2px 8px' },
    md: { fontSize: theme.typography.fontSize.base, padding: '4px 8px' },
    lg: { fontSize: theme.typography.fontSize.lg, padding: '4px 10px' },
    xl: { fontSize: theme.typography.fontSize.xl, padding: '6px 12px' },
  };

  const countSize = sizeMap[size] || sizeMap.md;

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: ${theme.typography.fontWeight.bold};
    font-size: ${countSize.fontSize};
    padding: ${countSize.padding};
    border-radius: 9999px;
    background-color: ${variantStyles.backgroundColor};
    color: ${variantStyles.color};
    border: ${variantStyles.border};
    min-width: 20px;
    height: 20px;
    line-height: 1;
  `;
};

/**
 * Creates overlay badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} position - Badge position
 * @returns {string} CSS string for overlay badge styling
 */
export const createOverlayBadgeStyles = (
  theme: ThemeTokens,
  position: string = 'top-right'
): string => {
  const positionStyles = getPositionStyles(position);

  return css`
    position: absolute;
    z-index: 1000;
    top: ${positionStyles.top || 'auto'};
    right: ${positionStyles.right || 'auto'};
    bottom: ${positionStyles.bottom || 'auto'};
    left: ${positionStyles.left || 'auto'};
    transform: ${positionStyles.transform || 'none'};
  `;
};

/**
 * Creates responsive badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive badge styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.sm};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    min-width: ${theme.spacing.lg};
    height: ${theme.spacing.lg};
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    font-size: ${theme.typography.fontSize.xs};
    padding: ${theme.spacing.xs};
    min-width: ${theme.spacing.md};
    height: ${theme.spacing.md};
  }
`;

/**
 * Creates badge position styles (display component feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgePosition} position - Badge position
 * @returns {string} CSS string for positioning
 */
export const createBadgePositionStyles = (theme: ThemeTokens, position: BadgePosition): string => {
  const positionMap = {
    'top-right': css`
      top: 0;
      right: 0;
      transform: translate(50%, -50%);
    `,
    'top-left': css`
      top: 0;
      left: 0;
      transform: translate(-50%, -50%);
    `,
    'bottom-right': css`
      bottom: 0;
      right: 0;
      transform: translate(50%, 50%);
    `,
    'bottom-left': css`
      bottom: 0;
      left: 0;
      transform: translate(-50%, 50%);
    `,
    'top': css`
      top: 0;
      left: 50%;
      transform: translateX(-50%);
    `,
    'bottom': css`
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    `,
    'left': css`
      top: 50%;
      left: 0;
      transform: translateY(-50%);
    `,
    'right': css`
      top: 50%;
      right: 0;
      transform: translateY(-50%);
    `,
    'center': css`
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    `
  };

  return positionMap[position] || positionMap['top-right'];
};

/**
 * Creates badge count styles (display component feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} count - Count value
 * @param {number} maxCount - Maximum count to display
 * @returns {string} CSS string for count styling
 */
export const createBadgeCountStyles = (theme: ThemeTokens, count: number, maxCount: number = 99): string => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${theme.spacing.lg};
  height: ${theme.spacing.lg};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background: ${theme.colors.semantic.error};
  color: ${theme.colors.text.inverse};
  border-radius: ${theme.radius.full};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1;
  
  ${count > maxCount ? css`
    &::after {
      content: '+${maxCount}';
    }
  ` : ''}
`;

/**
 * Creates badge dot indicator styles (display component feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for dot styling
 */
export const createBadgeDotStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: 0;
  right: 0;
  width: 6px;
  height: 6px;
  background: ${theme.colors.semantic.error};
  border-radius: ${theme.radius.full};
  border: 2px solid ${theme.colors.background.primary};
`;

/**
 * Creates comprehensive badge styles with all display component features
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} options - Style options
 * @returns {string} Complete CSS string for badge styling
 */
export const createUnifiedBadgeStyles = (
  theme: ThemeTokens,
  options: {
    variant?: BadgeVariant;
    size?: ComponentSize;
    shape?: BadgeShape;
    interactive?: boolean;
    disabled?: boolean;
    visible?: boolean;
    position?: BadgePosition;
    dot?: boolean;
    count?: boolean;
    countValue?: number;
    maxCount?: number;
    showZero?: boolean;
  } = {}
): string => {
  const {
    variant = 'default',
    size = 'md',
    shape = 'rounded',
    interactive = false,
    disabled = false,
    visible = true,
    position,
    dot = false,
    count = false,
    countValue,
    maxCount = 99,
    showZero = false
  } = options;

  const baseStyles = createBadgeStyles(theme, variant, size, shape);

  return css`
    ${baseStyles}
    
    ${position ? createBadgePositionStyles(theme, position) : ''}
    
    ${dot ? createBadgeDotStyles(theme) : ''}
    
    ${count ? createBadgeCountStyles(theme, countValue || 0, maxCount) : ''}
    
    ${count && !showZero && countValue === 0 ? css`
      .badge-count {
        display: none;
      }
    ` : ''}
  `;
};
