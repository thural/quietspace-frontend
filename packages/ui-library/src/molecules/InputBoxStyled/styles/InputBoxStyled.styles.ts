/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * InputBoxStyled variants
 */
type InputBoxVariant = 'default' | 'compact' | 'spaced' | 'inline';

type InputBoxSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Creates InputBoxStyled wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {InputBoxVariant} variant - Input box variant style
 * @param {InputBoxSize} size - Input box size variant
 * @param {boolean} disabled - Whether the input box is disabled
 * @param {boolean} error - Whether the input box is in error state
 * @returns {string} CSS string for styling
 */
export const createInputBoxWrapperStyles = (
  theme: ThemeTokens,
  variant: InputBoxVariant = 'default',
  size: InputBoxSize = 'md',
  disabled: boolean = false,
  error: boolean = false
): string => css`
  display: ${(() => {
    switch (variant) {
      case 'inline':
        return 'inline-flex';
      default:
        return 'flex';
    }
  })()};
  flex-direction: ${(() => {
    switch (variant) {
      case 'inline':
        return 'row';
      default:
        return 'column';
    }
  })()};
  align-items: ${variant === 'inline' ? 'center' : 'stretch'};
  gap: ${(() => {
    switch (variant) {
      case 'compact':
        return theme.spacing.xs;
      case 'spaced':
        return theme.spacing.lg;
      case 'inline':
        return theme.spacing.sm;
      default:
        return theme.spacing.sm;
    }
  })()};
  width: 100%;
  position: relative;
  opacity: ${disabled ? 0.6 : 1};
  pointer-events: ${disabled ? 'none' : 'auto'};
  
  /* Error state styling */
  ${error ? css`
    &::before {
      content: '';
      position: absolute;
      top: -2px;
      left: -2px;
      right: -2px;
      bottom: -2px;
      border: 1px solid ${theme.colors.semantic.error};
      border-radius: ${theme.radius.md};
      pointer-events: none;
      z-index: 1;
    }
  ` : ''}
  
  /* Size-based adjustments */
  ${(() => {
    switch (size) {
      case 'sm':
        return css`
          font-size: ${theme.typography.fontSize.sm};
        `;
      case 'lg':
        return css`
          font-size: ${theme.typography.fontSize.lg};
        `;
      case 'xl':
        return css`
          font-size: ${theme.typography.fontSize.xl};
        `;
      default:
        return css`
          font-size: ${theme.typography.fontSize.base};
        `;
    }
  })()};
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    ${variant === 'inline' ? css`
      flex-direction: column;
      align-items: stretch;
    ` : ''}
    
    gap: ${(() => {
    switch (variant) {
      case 'compact':
        return theme.spacing.xs;
      case 'spaced':
        return theme.spacing.md;
      case 'inline':
        return theme.spacing.xs;
      default:
        return theme.spacing.xs;
    }
  })()};
  }
`;

/**
 * Creates InputBoxStyled label styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {InputBoxVariant} variant - Input box variant style
 * @param {InputBoxSize} size - Input box size variant
 * @param {boolean} required - Whether the field is required
 * @param {boolean} disabled - Whether the label is disabled
 * @returns {string} CSS string for styling
 */
export const createInputBoxLabelStyles = (
  theme: ThemeTokens,
  variant: InputBoxVariant = 'default',
  size: InputBoxSize = 'md',
  required: boolean = false,
  disabled: boolean = false
): string => css`
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${disabled ? theme.colors.text.tertiary : theme.colors.text.secondary};
  font-size: ${(() => {
    switch (size) {
      case 'sm':
        return theme.typography.fontSize.sm;
      case 'lg':
        return theme.typography.fontSize.lg;
      case 'xl':
        return theme.typography.fontSize.xl;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
  margin-bottom: ${variant === 'inline' ? '0' : theme.spacing.xs};
  margin-right: ${variant === 'inline' ? theme.spacing.sm : '0'};
  display: ${variant === 'inline' ? 'inline-block' : 'block'};
  
  /* Required indicator */
  ${required ? css`
    &::after {
      content: ' *';
      color: ${theme.colors.semantic.error};
      font-weight: ${theme.typography.fontWeight.bold};
    }
  ` : ''}
  
  /* Disabled state */
  ${disabled ? css`
    cursor: not-allowed;
  ` : ''}
`;

/**
 * Creates InputBoxStyled helper text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} error - Whether to show error styling
 * @param {InputBoxSize} size - Input box size variant
 * @returns {string} CSS string for styling
 */
export const createInputBoxHelperStyles = (
  theme: ThemeTokens,
  error: boolean = false,
  size: InputBoxSize = 'md'
): string => css`
  font-size: ${(() => {
    switch (size) {
      case 'sm':
        return theme.typography.fontSize.xs;
      case 'lg':
        return theme.typography.fontSize.sm;
      case 'xl':
        return theme.typography.fontSize.base;
      default:
        return theme.typography.fontSize.sm;
    }
  })()};
  color: ${error ? theme.colors.semantic.error : theme.colors.text.tertiary};
  margin-top: theme.spacing.xs;
  line-height: 1.4;
  
  /* Error state emphasis */
  ${error ? css`
    font-weight: ${theme.typography.fontWeight.medium};
  ` : ''}
`;

/**
 * @deprecated Use createInputBoxWrapperStyles instead
 */
export const InputBoxWrapper = createInputBoxWrapperStyles;

/**
 * @deprecated Use createInputBoxLabelStyles instead
 */
export const InputBoxLabel = createInputBoxLabelStyles;

/**
 * @deprecated Use createInputBoxHelperStyles instead
 */
export const InputBoxHelper = createInputBoxHelperStyles;
