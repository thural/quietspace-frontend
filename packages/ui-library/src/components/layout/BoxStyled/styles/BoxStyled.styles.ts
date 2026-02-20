/**
 * BoxStyled Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for BoxStyled component
 * with theme integration, hover states, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * BoxStyled component variants
 */
type BoxVariant = 'default' | 'elevated' | 'outlined' | 'filled' | 'ghost';

type BoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Creates base box container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBoxContainerStyles = (theme: ThemeTokens): string => css`
  display: block;
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  box-shadow: 0 2px 8px ${theme.shadows.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: 0 4px 12px ${theme.shadows.md};
  }
  
  &:focus-within {
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px ${theme.colors.brand[200]}40;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates variant styles for box containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BoxVariant} variant - Style variant for the box
 * @returns {string} CSS string for styling
 */
export const createBoxVariantStyles = (
  theme: ThemeTokens,
  variant: BoxVariant = 'default'
): string => css`
  ${(() => {
    switch (variant) {
      case 'elevated':
        return css`
          box-shadow: 0 4px 16px ${theme.shadows.md};
          border: none;
          
          &:hover {
            box-shadow: 0 8px 24px ${theme.shadows.lg};
            transform: translateY(-2px);
          }
        `;
      case 'outlined':
        return css`
          background: transparent;
          border: ${theme.border.md} solid ${theme.colors.border.medium};
          box-shadow: none;
          
          &:hover {
            background: ${theme.colors.background.secondary};
            border-color: ${theme.colors.border.dark};
          }
        `;
      case 'filled':
        return css`
          background: ${theme.colors.background.secondary};
          border: none;
          box-shadow: none;
          
          &:hover {
            background: ${theme.colors.background.tertiary};
          }
        `;
      case 'ghost':
        return css`
          background: transparent;
          border: none;
          box-shadow: none;
          
          &:hover {
            background: ${theme.colors.background.secondary};
          }
        `;
      default:
        return css``;
    }
  })()};
`;

/**
 * Creates size variant styles for box containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BoxSize} size - Size variant for the box
 * @returns {string} CSS string for styling
 */
export const createBoxSizeStyles = (
  theme: ThemeTokens,
  size: BoxSize = 'md'
): string => css`
  ${(() => {
    switch (size) {
      case 'xs':
        return css`
          padding: ${theme.spacing.xs};
          border-radius: ${theme.radius.sm};
        `;
      case 'sm':
        return css`
          padding: ${theme.spacing.sm};
          border-radius: ${theme.radius.sm};
        `;
      case 'md':
        return css`
          padding: ${theme.spacing.md};
          border-radius: ${theme.radius.md};
        `;
      case 'lg':
        return css`
          padding: ${theme.spacing.lg};
          border-radius: ${theme.radius.lg};
        `;
      case 'xl':
        return css`
          padding: ${theme.spacing.xl};
          border-radius: ${theme.radius.lg};
        `;
      default:
        return css`
          padding: ${theme.spacing.md};
          border-radius: ${theme.radius.md};
        `;
    }
  })()};
`;

/**
 * Creates flexbox styles for box containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} direction - Flex direction (row, column, etc.)
 * @param {string} justify - Justify content value
 * @param {string} align - Align items value
 * @param {string} wrap - Flex wrap value
 * @returns {string} CSS string for styling
 */
export const createBoxFlexStyles = (
  theme: ThemeTokens,
  direction: string = 'column',
  justify: string = 'flex-start',
  align: string = 'stretch',
  wrap: string = 'nowrap'
): string => css`
  display: flex;
  flex-direction: ${direction};
  justify-content: ${justify};
  align-items: ${align};
  flex-wrap: ${wrap};
  gap: ${theme.spacing.sm};
`;

/**
 * Creates grid styles for box containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} columns - Grid template columns
 * @param {string} rows - Grid template rows
 * @param {string} gap - Grid gap value
 * @returns {string} CSS string for styling
 */
export const createBoxGridStyles = (
  theme: ThemeTokens,
  columns: string = '1fr',
  rows: string = 'auto',
  gap: string = 'md'
): string => css`
  display: grid;
  grid-template-columns: ${columns};
  grid-template-rows: ${rows};
  gap: ${(() => {
    switch (gap) {
      case 'xs': return theme.spacing.xs;
      case 'sm': return theme.spacing.sm;
      case 'md': return theme.spacing.md;
      case 'lg': return theme.spacing.lg;
      case 'xl': return theme.spacing.xl;
      default: return theme.spacing.md;
    }
  })()};
`;

/**
 * Creates responsive styles for box containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} mobile - Whether to apply mobile-specific styles
 * @returns {string} CSS string for styling
 */
export const createBoxResponsiveStyles = (
  theme: ThemeTokens,
  mobile: boolean = false
): string => css`
  ${mobile ? css`
    @media (max-width: ${theme.breakpoints.sm}) {
      padding: ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
      
      ${createBoxFlexStyles(theme, 'column', 'center', 'stretch')} {
        gap: ${theme.spacing.xs};
      }
    }
  ` : css`
    @media (max-width: ${theme.breakpoints.sm}) {
      padding: ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
    }
  `}
`;

/**
 * @deprecated Use createBoxContainerStyles instead
 */
export const boxContainerStyles = createBoxContainerStyles;
