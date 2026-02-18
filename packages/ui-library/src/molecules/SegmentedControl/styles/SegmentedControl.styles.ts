/**
 * SegmentedControl Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for the SegmentedControl component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for the segmented control
 */
export const segmentedContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.xs};
  width: fit-content;
`;

/**
 * Styles for individual segment buttons
 */
export const segmentedButtonStyles = (
  theme: ThemeTokens,
  active: boolean = false,
  color: string = 'brand.500'
) => css`
  background: ${active ?
    (theme.colors as any)[color.split('.')[0]][color.split('.')[1]] :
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
    (theme.colors as any)[color.split('.')[0]][color.split('.')[1]] :
    theme.colors.background.tertiary};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[200]};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * Size variant styles for segmented controls
 */
export const segmentedSizeStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
) => {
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
 * Full width styles for segmented controls
 */
export const segmentedFullWidthStyles = () => css`
  width: 100%;
  
  ${segmentedButtonStyles({} as ThemeTokens)} {
    flex: 1;
  }
`;

/**
 * Compact variant styles
 */
export const segmentedCompactStyles = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.xs};
  gap: ${theme.spacing.xs};
  
  ${segmentedButtonStyles(theme, false)} {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Pills variant styles
 */
export const segmentedPillsStyles = (theme: ThemeTokens, color: string = 'brand.500') => css`
  background-color: transparent;
  gap: ${theme.spacing.sm};
  
  ${segmentedButtonStyles(theme, false, color)} {
    background-color: ${theme.colors.background.tertiary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    
    &.active {
      background-color: ${(theme.colors as any)[color.split('.')[0]][color.split('.')[1]]};
      border-color: ${(theme.colors as any)[color.split('.')[0]][color.split('.')[1]]};
      color: ${theme.colors.text.inverse};
    }
    
    &:hover:not(.active) {
      background-color: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.medium};
    }
  }
`;

/**
 * Responsive styles for mobile devices
 */
export const segmentedResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${segmentedContainerStyles(theme)} {
      width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }
    
    ${segmentedButtonStyles(theme, false)} {
      padding: ${theme.spacing.xs} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      min-width: fit-content;
    }
  }
`;
