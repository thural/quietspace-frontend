/**
 * Theme Components - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates theme container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Container variant ('default' | 'card' | 'modal')
 * @param {boolean} responsive - Whether to apply responsive styles
 * @returns {string} CSS string for theme container styling
 */
export const createThemeContainerStyles = (theme: ThemeTokens, variant: 'default' | 'card' | 'modal' = 'default', responsive: boolean = false): string => css`
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  ${variant === 'card' ? css`
    box-shadow: ${theme.shadows.md};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
  ` : variant === 'modal' ? css`
    box-shadow: ${theme.shadows.xl};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
  ` : css``}
  
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      padding: ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
    }
  `}
`;

/**
 * Creates theme flex container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} direction - Flex direction ('row' | 'column')
 * @param {string} align - Flex alignment ('flex-start' | 'center' | 'flex-end' | 'space-between')
 * @param {string} justify - Flex justification ('flex-start' | 'center' | 'flex-end' | 'space-between')
 * @param {string} gap - Gap size (keyof typeof theme.spacing)
 * @param {boolean} responsive - Whether to apply responsive styles
 * @param {boolean} wrap - Whether to apply flex-wrap
 * @returns {string} CSS string for theme flex container styling
 */
export const createThemeFlexContainerStyles = (theme: ThemeTokens, direction: 'row' | 'column' = 'row', align: 'flex-start' | 'center' | 'flex-end' | 'space-between' = 'flex-start', justify: 'flex-start' | 'center' | 'flex-end' | 'space-between', gap: keyof typeof theme.spacing, responsive: boolean = false, wrap: boolean = false): string => css`
  display: flex;
  flex-direction: ${direction};
  align-items: ${align};
  justify-content: ${justify};
  gap: ${gap ? theme.spacing[gap as keyof typeof theme.spacing] : theme.spacing.sm};
  flex-wrap: ${wrap ? 'wrap' : 'nowrap'};
  
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      flex-direction: column;
      gap: ${theme.spacing.sm};
    }
  `}
`;

/**
 * Creates theme grid container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} columns - Number of grid columns
 * @param {string} gap - Gap size (keyof typeof theme.spacing)
 * @param {boolean} responsive - Whether to apply responsive styles
 * @returns {string} CSS string for theme grid container styling
 */
export const createThemeGridContainerStyles = (theme: ThemeTokens, columns: number = 1, gap: keyof typeof theme.spacing, responsive: boolean = false): string => css`
  display: grid;
  grid-template-columns: repeat(${columns}, 1fr);
  gap: ${gap ? theme.spacing[gap as keyof typeof theme.spacing] : theme.spacing.md};
  
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.sm};
    }
  `}
`;

/**
 * Creates theme text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Text variant ('body' | 'heading' | 'subheading' | 'caption')
 * @param {string} size - Text size ('xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl')
 * @param {string} weight - Text weight ('normal' | 'medium' | 'semibold' | 'bold')
 * @param {string} color - Text color
 * @param {boolean} responsive - Whether to apply responsive styles
 * @returns {string} CSS string for theme text styling
 */
export const createThemeTextStyles = (theme: ThemeTokens, variant: 'body' | 'heading' | 'subheading' | 'caption' = 'body', size: 'base' | 'sm' | 'lg' | 'xl' | '2xl' | '3xl' = 'base', weight: 'normal' | 'medium' | 'semibold' | 'bold' = 'normal', color: string, responsive: boolean = false): string => css`
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize[size]};
  font-weight: ${theme.typography.fontWeight[weight]};
  line-height: ${theme.typography.lineHeight.normal};
  color: ${color || theme.colors.text.primary};
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  ${variant === 'heading' && css`
    font-weight: ${theme.typography.fontWeight.semibold};
    line-height: ${theme.typography.lineHeight.tight};
  `}
  
  ${variant === 'subheading' && css`
    font-weight: ${theme.typography.fontWeight.medium};
    line-height: ${theme.typography.lineHeight.tight};
  `}
  
  ${variant === 'caption' && css`
    font-size: ${theme.typography.fontSize.sm};
    color: ${color || theme.colors.text.secondary};
  `}
  
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      font-size: ${size === 'lg' ? theme.typography.fontSize.base : theme.typography.fontSize[size]};
    }
  `}
`;

/**
 * Creates theme button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant ('primary' | 'secondary' | 'outline' | 'ghost')
 * @param {string} size - Button size ('sm' | 'md' | 'lg')
 * @param {boolean} responsive - Whether to apply responsive styles
 * @returns {string} CSS string for theme button styling
 */
export const createThemeButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary', size: 'md' | 'lg' | 'sm', responsive: boolean = false): string => css`
  border: none;
  border-radius: ${theme.radius.md};
  cursor: pointer;
  font-weight: ${theme.typography.fontWeight.semibold};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  
  ${variant === 'primary' ? css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
  ` : variant === 'secondary' ? css`
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
  ` : variant === 'outline' ? css`
    background-color: transparent;
    color: ${theme.colors.text.primary};
    border: ${theme.border.sm} solid ${theme.colors.brand[500]};
  ` : css`
    background-color: transparent;
    color: ${theme.colors.text.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
  `}
  
  ${size === 'lg' ? css`
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.base};
  ` : size === 'sm' ? css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.sm};
  ` : css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      ${size === 'lg' && css`
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base};
      ` : size === 'sm' && css`
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.xs};
      `}
    }
`}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &:hover:not(:disabled) {
    ${variant === 'primary' ? css`
      background-color: ${theme.colors.brand[600]};
      color: ${theme.colors.text.inverse};
    ` : variant === 'secondary' ? css`
      background-color: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
    ` : css`
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    `}
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createThemeContainerStyles instead */
export const ThemeContainer = 'legacy-theme-container-style';

/** @deprecated Use createThemeFlexContainerStyles instead */
export const ThemeFlexContainer = 'legacy-theme-flex-container-style';

/** @deprecated Use createThemeGridContainerStyles instead */
export const ThemeGridContainer = 'legacy-theme-grid-container-style';

/** @deprecated Use createThemeTextStyles instead */
export const ThemeText = 'legacy-theme-text-style';

/** @deprecated Use createThemeButtonStyles instead */
export const ThemeButton = 'legacy-theme-button-style';
