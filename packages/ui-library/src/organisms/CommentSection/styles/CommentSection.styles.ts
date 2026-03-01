/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Creates base comment section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Comment section variant
 * @param {ComponentSize} size - Comment section size
 * @returns {string} CSS string for comment section styling
 */
export const createCommentSectionStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'default',
  size: ComponentSize = 'md'
): string => css`
  background-color: ${getCommentSectionBackgroundColor(theme, variant)};
  color: ${getCommentSectionTextColor(theme, variant)};
  padding: ${getCommentSectionPadding(theme, size)};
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
 * Creates comment item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment styling
 */
export const createCommentStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.neutral[200]};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  
  &:hover {
    box-shadow: ${theme.shadows.md};
  }
`;

/**
 * Creates reply styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for reply styling
 */
export const createReplyStyles = (theme: ThemeTokens): string => css`
  border-left: 3px solid ${theme.colors.brand[500]};
  background-color: ${theme.colors.neutral[50]};
  padding: ${theme.spacing.lg};
  margin-top: ${theme.spacing.md};
`;

/**
 * Creates comment form styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form styling
 */
export const createCommentFormStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.neutral[50]};
  border: 1px solid ${theme.colors.neutral[200]};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
`;

/**
 * Creates load more styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for load more styling
 */
export const createLoadMoreStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.background.transparent};
  border: 1px solid ${theme.colors.brand[500]};
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border-radius: ${theme.radius.md};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  
  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

/**
 * Creates responsive styles for comment section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.md};
    
    .comment-author {
      flex-direction: column;
      align-items: flex-start;
      gap: ${theme.spacing.sm};
    }
    
    .comment-content {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .comment-actions {
      flex-direction: column;
      gap: ${theme.spacing.xs};
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
    
    .comment-author img {
      width: 32px;
      height: 32px;
    }
    
    .comment-content {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .comment-actions {
      flex-direction: column;
      align-items: stretch;
    }
  }
`;

/**
 * Gets comment section background color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Comment section variant
 * @returns {string} Background color value
 */
const getCommentSectionBackgroundColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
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
 * Gets comment section text color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Comment section variant
 * @returns {string} Text color value
 */
const getCommentSectionTextColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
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
 * Gets comment section padding based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Comment section size
 * @returns {string} Padding value
 */
const getCommentSectionPadding = (theme: ThemeTokens, size: ComponentSize): string => {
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
