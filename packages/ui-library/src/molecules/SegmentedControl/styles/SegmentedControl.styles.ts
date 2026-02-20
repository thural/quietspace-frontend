/**
 * SegmentedControl Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for SegmentedControl component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * SegmentedControl component variants
 */
type SegmentedControlVariant = 'default' | 'pills' | 'compact';

type SegmentedControlSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type SegmentedControlColor = 'brand.500' | 'semantic.primary' | 'semantic.secondary' | 'semantic.success' | 'semantic.warning' | 'semantic.error';

/**
 * Creates base container styles for segmented control using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSegmentedContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.xs};
  width: fit-content;
`;

/**
 * @deprecated Use createSegmentedContainerStyles instead
 */
export const segmentedContainerStyles = createSegmentedContainerStyles;

/**
 * Creates styles for individual segment buttons using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether the segment is currently active
 * @param {SegmentedControlColor} color - Color theme for the segment
 * @param {boolean} disabled - Whether the segment is disabled
 * @returns {string} CSS string for styling
 */
export const createSegmentedButtonStyles = (
  theme: ThemeTokens,
  active: boolean = false,
  color: SegmentedControlColor = 'brand.500',
  disabled: boolean = false
): string => css`
  background: ${(() => {
    if (disabled) return theme.colors.background.tertiary;
    if (active) {
      const [category, shade] = color.split('.');
      return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
    }
    return 'transparent';
  })()};
  color: ${(() => {
    if (disabled) return theme.colors.text.tertiary;
    if (active) return theme.colors.text.inverse;
    return theme.colors.text.primary;
  })()};
  border: none;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  font-size: ${theme.typography.fontSize.base};
  border-radius: ${theme.radius.sm};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-weight: ${theme.typography.fontWeight.medium};
  white-space: nowrap;
  position: relative;

  &:hover:not(:disabled):not(.active) {
    background: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[200]};
  }

  &:disabled {
    opacity: 0.6;
  }
`;

/**
 * @deprecated Use createSegmentedButtonStyles instead
 */
export const segmentedButtonStyles = createSegmentedButtonStyles;

/**
 * Creates size variant styles for segmented controls using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {SegmentedControlSize} size - Size variant for the control
 * @returns {string} CSS string for styling
 */
export const createSegmentedSizeStyles = (
  theme: ThemeTokens,
  size: SegmentedControlSize = 'md'
): string => css`
  ${(() => {
    switch (size) {
      case 'xs':
        return css`
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          font-size: ${theme.typography.fontSize.xs};
        `;
      case 'sm':
        return css`
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          font-size: ${theme.typography.fontSize.sm};
        `;
      case 'md':
        return css`
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          font-size: ${theme.typography.fontSize.base};
        `;
      case 'lg':
        return css`
          padding: ${theme.spacing.md} ${theme.spacing.xl};
          font-size: ${theme.typography.fontSize.lg};
        `;
      case 'xl':
        return css`
          padding: ${theme.spacing.md} ${theme.spacing.xxl};
          font-size: ${theme.typography.fontSize.xl};
        `;
      default:
        return css`
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          font-size: ${theme.typography.fontSize.base};
        `;
    }
  })()};
`;

/**
 * @deprecated Use createSegmentedSizeStyles instead
 */
export const segmentedSizeStyles = createSegmentedSizeStyles;

/**
 * Creates full width styles for segmented controls using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSegmentedFullWidthStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  
  ${createSegmentedButtonStyles(theme)} {
    flex: 1;
  }
`;

/**
 * @deprecated Use createSegmentedFullWidthStyles instead
 */
export const segmentedFullWidthStyles = createSegmentedFullWidthStyles;

/**
 * Creates compact variant styles for segmented controls using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSegmentedCompactStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs};
  gap: ${theme.spacing.xs};
  
  ${createSegmentedButtonStyles(theme, false)} {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * @deprecated Use createSegmentedCompactStyles instead
 */
export const segmentedCompactStyles = createSegmentedCompactStyles;

/**
 * Creates pills variant styles for segmented controls using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {SegmentedControlColor} color - Color theme for the pills
 * @returns {string} CSS string for styling
 */
export const createSegmentedPillsStyles = (
  theme: ThemeTokens,
  color: SegmentedControlColor = 'brand.500'
): string => css`
  background-color: transparent;
  gap: ${theme.spacing.sm};
  
  ${createSegmentedButtonStyles(theme, false, color)} {
    background-color: ${theme.colors.background.tertiary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    
    &.active {
      background-color: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
      border-color: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
      color: ${theme.colors.text.inverse};
      
      &:hover {
        background-color: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
        opacity: 0.9;
      }
    }
    
    &:hover:not(.active) {
      background-color: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.medium};
    }
  }
`;

/**
 * @deprecated Use createSegmentedPillsStyles instead
 */
export const segmentedPillsStyles = createSegmentedPillsStyles;

/**
 * Creates responsive styles for mobile devices using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSegmentedResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${createSegmentedContainerStyles(theme)} {
      width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }
    
    ${createSegmentedButtonStyles(theme, false)} {
      padding: ${theme.spacing.xs} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      min-width: fit-content;
    }
  }
`;

/**
 * @deprecated Use createSegmentedResponsiveStyles instead
 */
export const segmentedResponsiveStyles = createSegmentedResponsiveStyles;
