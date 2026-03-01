/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Creates base user profile styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Profile variant
 * @param {ComponentSize} size - Profile size
 * @returns {string} CSS string for profile styling
 */
export const createUserProfileStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'default',
  size: ComponentSize = 'md'
): string => css`
  background-color: ${getUserProfileBackgroundColor(theme, variant)};
  color: ${getUserProfileTextColor(theme, variant)};
  padding: ${getUserProfilePadding(theme, size)};
  border-radius: ${theme.radius.lg};
  font-family: ${theme.typography.fontFamily.sans[0]};
  
  /* Size variations */
  ${size === 'xs' && css`
    padding: ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.sm};
  `}
  
  ${size === 'sm' && css`
    padding: ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.base};
  `}
  
  ${size === 'lg' && css`
    padding: ${theme.spacing['2xl']};
    font-size: ${theme.typography.fontSize.lg};
  `}
  
  ${size === 'xl' && css`
    padding: ${theme.spacing['3xl']};
    font-size: ${theme.typography.fontSize.xl};
  `}
  
  /* Variant variations */
  ${variant === 'primary' && css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.background.transparent};
    border: 1px solid ${theme.colors.brand[600]};
  `}
  
  ${variant === 'secondary' && css`
    background-color: ${theme.colors.neutral[800]};
    color: ${theme.colors.background.transparent};
    border: 1px solid ${theme.colors.neutral[900]};
  `}
  
  ${variant === 'light' && css`
    background-color: ${theme.colors.neutral[50]};
    color: ${theme.colors.text.primary};
    border: 1px solid ${theme.colors.neutral[200]};
  `}
  
  ${variant === 'dark' && css`
    background-color: ${theme.colors.neutral[900]};
    color: ${theme.colors.background.transparent};
    border: 1px solid ${theme.colors.neutral[700]};
  `}
`;

/**
 * Creates profile header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createProfileHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
`;

/**
 * Creates profile content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createProfileContentStyles = (theme: ThemeTokens): string => css`
  line-height: 1.6;
  
  p {
    margin-bottom: ${theme.spacing.md};
  }
`;

/**
 * Creates profile stats styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stats styling
 */
export const createProfileStatsStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
  
  > div {
    text-align: center;
    padding: ${theme.spacing.lg};
    background-color: ${theme.colors.neutral[50]};
    border-radius: ${theme.radius.md};
    border: 1px solid ${theme.colors.neutral[200]};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
    
    &:hover {
      background-color: ${theme.colors.neutral[100]};
      transform: translateY(-2px);
    }
    
    > div:first-child {
      font-size: ${theme.typography.fontSize['2xl']};
      font-weight: ${theme.typography.fontWeight.bold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.sm};
    }
    
    > div:last-child {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
    }
  }
`;

/**
 * Creates profile actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createProfileActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};
`;

/**
 * Creates responsive styles for profile
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg};
    
    .profile-header {
      flex-direction: column;
      text-align: center;
    }
    
    .profile-stats {
      grid-template-columns: repeat(2, 1fr);
    }
    
    .profile-actions {
      flex-direction: column;
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
    
    .profile-header img {
      width: 80px;
      height: 80px;
    }
    
    .profile-stats {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.md};
    }
  }
`;

/**
 * Gets user profile background color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Profile variant
 * @returns {string} Background color value
 */
const getUserProfileBackgroundColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
  switch (variant) {
    case 'primary':
      return theme.colors.brand[500];
    case 'secondary':
      return theme.colors.neutral[800];
    case 'success':
      return theme.colors.semantic.success;
    case 'warning':
      return theme.colors.semantic.warning;
    case 'danger':
      return theme.colors.semantic.error;
    case 'info':
      return theme.colors.semantic.info;
    case 'light':
      return theme.colors.neutral[50];
    case 'dark':
      return theme.colors.neutral[900];
    default:
      return theme.colors.background.primary;
  }
};

/**
 * Gets user profile text color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Profile variant
 * @returns {string} Text color value
 */
const getUserProfileTextColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
  switch (variant) {
    case 'primary':
    case 'secondary':
    case 'success':
    case 'warning':
    case 'danger':
    case 'info':
    case 'dark':
      return theme.colors.background.transparent;
    case 'light':
      return theme.colors.text.primary;
    default:
      return theme.colors.text.primary;
  }
};

/**
 * Gets user profile padding based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Profile size
 * @returns {string} Padding value
 */
const getUserProfilePadding = (theme: ThemeTokens, size: ComponentSize): string => {
  switch (size) {
    case 'xs':
      return `${theme.spacing.md} ${theme.spacing.lg}`;
    case 'sm':
      return `${theme.spacing.lg} ${theme.spacing.xl}`;
    case 'md':
      return `${theme.spacing.xl} ${theme.spacing['2xl']}`;
    case 'lg':
      return `${theme.spacing['2xl']} ${theme.spacing['3xl']}`;
    case 'xl':
      return `${theme.spacing['3xl']} ${theme.spacing['4xl']}`;
    default:
      return `${theme.spacing.xl} ${theme.spacing['2xl']}`;
  }
};
