/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Creates base search results styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Search results variant
 * @param {ComponentSize} size - Search results size
 * @returns {string} CSS string for search results styling
 */
export const createSearchResultsStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'default',
  size: ComponentSize = 'md'
): string => css`
  background-color: ${getSearchResultsBackgroundColor(theme, variant)};
  color: ${getSearchResultsTextColor(theme, variant)};
  padding: ${getSearchResultsPadding(theme, size)};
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
 * Creates result item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for result item styling
 */
export const createResultItemStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.neutral[200]};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  display: flex;
  gap: ${theme.spacing.lg};
  
  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }
`;

/**
 * Creates filter styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for filter styling
 */
export const createFilterStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.neutral[100]};
  border: 1px solid ${theme.colors.neutral[200]};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  
  &:hover {
    background-color: ${theme.colors.neutral[200]};
  }
`;

/**
 * Creates pagination styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pagination styling
 */
export const createPaginationStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.neutral[100]};
  color: ${theme.colors.text.primary};
  border: 1px solid ${theme.colors.neutral[200]};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  
  &:hover {
    background-color: ${theme.colors.neutral[200]};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/**
 * Creates responsive styles for search results
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.md};
    
    .search-header {
      flex-direction: column;
      gap: ${theme.spacing.sm};
    }
    
    .search-result {
      flex-direction: column;
      gap: ${theme.spacing.md};
    }
    
    .search-result img {
      height: 150px;
    }
    
    .search-pagination {
      flex-wrap: wrap;
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
    
    .search-header {
      flex-direction: column;
      text-align: center;
    }
    
    .search-result {
      flex-direction: column;
      gap: ${theme.spacing.sm};
    }
    
    .search-result img {
      height: 120px;
    }
    
    .search-pagination {
      flex-direction: column;
      gap: ${theme.spacing.sm};
    }
  }
`;

/**
 * Gets search results background color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Search results variant
 * @returns {string} Background color value
 */
const getSearchResultsBackgroundColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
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
 * Gets search results text color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Search results variant
 * @returns {string} Text color value
 */
const getSearchResultsTextColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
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
 * Gets search results padding based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Search results size
 * @returns {string} Padding value
 */
const getSearchResultsPadding = (theme: ThemeTokens, size: ComponentSize): string => {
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
