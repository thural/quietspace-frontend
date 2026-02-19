/**
 * Custom Button Component Styles - Enterprise Emotion CSS
 */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const createCustomButtonStyles = (theme: ThemeTokens) => css`
  color: ${theme.colors.text.inverse};
  margin-left: auto;
  width: fit-content;
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  padding: 6px 12px;
  font-size: ${theme.typography.fontSize.base};
  margin-top: ${theme.spacing.md};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.brand[500]};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.brand[600]};
    border-color: ${theme.colors.brand[600]};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

// Consolidated export for backward compatibility
export const CustomButtonStyles = {
  wrapper: createCustomButtonStyles,
};

export default CustomButtonStyles;
