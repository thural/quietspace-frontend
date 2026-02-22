/**
 * SegmentedControl Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for SegmentedControl component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base container styles for segmented control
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
 * Creates styles for individual segment buttons
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether the segment is active
 * @param {string} color - Color variant for the segment
 * @returns {string} CSS string for styling
 */
export const createSegmentedButtonStyles = (
  theme: ThemeTokens,
  active: boolean = false,
  color: string = 'brand.500'
): string => css`
  background: ${active ?
    theme.colors.brand[500] :
    'transparent'};
  color: ${active ?
    theme.colors.text.inverse :
    theme.colors.text.primary};
  border: none;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  cursor: pointer;
  font-size: ${theme.typography.fontSize.base};
  border-radius: ${theme.radius.sm};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-weight: ${theme.typography.fontWeight.medium};
  white-space: nowrap;
  position: relative;

  &:hover {
    background: ${active ?
    theme.colors.brand[500] :
    theme.colors.background.tertiary};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * @deprecated Use createSegmentedButtonStyles instead
 */
export const segmentedButtonStyles = createSegmentedButtonStyles;

/**
 * Creates size variant styles for segmented controls
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} size - Size variant
 * @returns {string} CSS string for styling
 */
export const createSegmentedSizeStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
): string => {
  const sizeMap = {
    xs: css`
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
    `,
    sm: css`
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
    `,
    md: css`
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.base};
    `,
    lg: css`
      padding: ${theme.spacing.md} ${theme.spacing.xl};
      font-size: ${theme.typography.fontSize.lg};
    `,
    xl: css`
      padding: ${theme.spacing.md} ${theme.spacing.xxl};
      font-size: ${theme.typography.fontSize.xl};
    `
  };

  return sizeMap[size] || sizeMap.md;
};

/**
 * @deprecated Use createSegmentedSizeStyles instead
 */
export const segmentedSizeStyles = createSegmentedSizeStyles;

/**
 * Creates full width styles for segmented controls
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSegmentedFullWidthStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  
  ${createSegmentedButtonStyles(theme, false)} {
    flex: 1;
  }
`;

/**
 * @deprecated Use createSegmentedFullWidthStyles instead
 */
export const segmentedFullWidthStyles = createSegmentedFullWidthStyles;

/**
 * Creates compact variant styles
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
 * Creates pills variant styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Color variant for the pills
 * @returns {string} CSS string for styling
 */
export const createSegmentedPillsStyles = (theme: ThemeTokens, color: string = 'brand.500'): string => css`
  background-color: transparent;
  gap: ${theme.spacing.sm};
  
  ${createSegmentedButtonStyles(theme, false, color)} {
    background-color: ${theme.colors.background.tertiary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    
    &.active {
      background-color: ${theme.colors.brand[500]};
      border-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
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
 * Creates responsive styles for mobile devices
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
