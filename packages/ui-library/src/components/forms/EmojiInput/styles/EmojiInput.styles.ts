/**
 * EmojiInput Component Styles
 * 
 * Emotion CSS styles for EmojiInput component with emoji picker support.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates emoji input wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createEmojiInputWrapperStyles = (theme: ThemeTokens): string => css`
  position: relative;
  
  .react-input-emoji--container {
    background: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    &:focus-within {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 ${theme.spacing.xs} solid ${theme.colors.brand[200]};
    }
  }
  
  .react-emoji-picker--wrapper {
    position: absolute;
    top: ${theme.spacing.xl};
    right: 0;
    height: ${theme.spacing.xl};
    width: ${theme.spacing.xl};
    overflow: hidden;
    z-index: 10;
    background: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.lg};
    box-shadow: ${theme.shadows.xl};
  }
  
  .react-input-emoji--button {
    color: ${theme.colors.text.secondary};
    right: 0;
    width: fit-content;
    display: flex;
    padding: ${theme.spacing.md};
    position: absolute;
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    z-index: 1;
    background: none;
    border: none;
    cursor: pointer;
    border-radius: ${theme.radius.md};
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
    }
    
    &:active {
      transform: scale(0.95);
    }
  }
  
  .react-input-emoji--input {
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.base};
    font-family: ${theme.typography.fontFamily.sans.join(',')};
    color: ${theme.colors.text.primary};
    background: transparent;
    border: none;
    outline: none;
    width: 100%;
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    .react-emoji-picker--wrapper {
      width: ${theme.spacing.xl};
      height: ${theme.spacing.xl};
    }
  }
`;

/**
 * @deprecated Use createEmojiInputWrapperStyles instead
 */
export const createEmojiInputWrapperStyles_legacy = createEmojiInputWrapperStyles;
