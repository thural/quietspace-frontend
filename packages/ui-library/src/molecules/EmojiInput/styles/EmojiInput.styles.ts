

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates EmojiInput wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Input variant style
 * @param {string} size - Input size variant
 * @param {boolean} disabled - Whether the input is disabled
 * @returns {string} CSS string for styling
 */
export const createEmojiInputStyles = (
  theme: ThemeTokens,
  variant: string = 'default',
  size: string = 'md',
  disabled: boolean = false
): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: 100%;
  position: relative;
  opacity: ${disabled ? 0.6 : 1};
  pointer-events: ${disabled ? 'none' : 'auto'};
  
  /* Size-based adjustments */
  ${(() => {
    switch (size) {
      case 'sm':
        return css`
          font-size: ${theme.typography.fontSize.sm};
          padding: ${theme.spacing.sm};
        `;
      case 'lg':
        return css`
          font-size: ${theme.typography.fontSize.lg};
          padding: ${theme.spacing.lg};
        `;
      case 'xl':
        return css`
          font-size: ${theme.typography.fontSize.xl};
          padding: ${theme.spacing.xl};
        `;
      default:
        return css`
          font-size: ${theme.typography.fontSize.base};
          padding: ${theme.spacing.md};
        `;
    }
  })()};
  
  /* Variant-based styling */
  ${(() => {
    switch (variant) {
      case 'outlined':
        return css`
          border: 2px solid ${theme.colors.neutral[300]};
          border-radius: ${theme.radius.md};
          background: transparent;
        `;
      case 'filled':
        return css`
          border: none;
          border-radius: ${theme.radius.md};
          background: ${theme.colors.neutral[100]};
        `;
      default:
        return css`
          border: 1px solid ${theme.colors.neutral[300]};
          border-radius: ${theme.radius.md};
          background: ${theme.colors.background.primary};
        `;
    }
  })()};
  
  /* Focus state */
  &:focus-within {
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  /* Disabled state */
  ${disabled ? css`
    cursor: not-allowed;
    background-color: ${theme.colors.neutral[100]};
    border-color: ${theme.colors.neutral[200]};
  ` : ''}
`;

/**
 * Creates responsive styles for EmojiInput
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  /* Mobile responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.xs};
    
    .emoji-input-wrapper {
      flex-direction: column;
      align-items: stretch;
    }
  }
  
  /* Tablet responsive design */
  @media (min-width: ${theme.breakpoints.md}) and (max-width: ${theme.breakpoints.lg}) {
    .emoji-picker {
      max-width: 300px;
    }
  }
  
  /* Desktop responsive design */
  @media (min-width: ${theme.breakpoints.xl}) {
    .emoji-picker {
      max-width: 400px;
      grid-template-columns: repeat(auto-fill, minmax(50px, 1fr));
    }
  }
`;

/**
 * Creates emoji picker styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for emoji picker styling
 */
export const createEmojiPickerStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.neutral[200]};
  border-radius: ${theme.radius.md};
  box-shadow: ${theme.shadows.lg};
  z-index: 1000;
  padding: ${theme.spacing.md};
  max-height: 200px;
  overflow-y: auto;
  
  /* Emoji grid */
  .emoji-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
    gap: ${theme.spacing.sm};
  }
  
  /* Emoji button */
  .emoji-button {
    background: none;
    border: none;
    padding: ${theme.spacing.sm};
    cursor: pointer;
    font-size: ${theme.typography.fontSize.lg};
    border-radius: ${theme.radius.sm};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
    
    &:hover {
      background-color: ${theme.colors.neutral[100]};
      transform: scale(1.1);
    }
    
    &:active {
      transform: scale(0.95);
    }
  }
`;

/**
 * Creates emoji button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} disabled - Whether the button is disabled
 * @returns {string} CSS string for emoji button styling
 */
export const createEmojiButtonStyles = (theme: ThemeTokens, disabled: boolean = false): string => css`
  background: none;
  border: none;
  padding: ${theme.spacing.sm};
  cursor: pointer;
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.lg};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  border-radius: ${theme.radius.sm};
  
  &:hover {
    color: ${theme.colors.brand[500]};
    background-color: ${theme.colors.neutral[50]};
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  ${disabled ? css`
    opacity: 0.5;
    cursor: not-allowed;
    color: ${theme.colors.text.tertiary};
  ` : ''}
  
  /* Focus state for accessibility */
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * @deprecated Use createEmojiInputStyles instead
 */
export const createEmojiInputWrapperStyles = createEmojiInputStyles;
