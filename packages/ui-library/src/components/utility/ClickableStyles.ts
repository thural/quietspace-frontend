/**
 * Clickable Component Styles - Enterprise Emotion CSS
 */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

// Enterprise Emotion CSS for clickable elements
export const createClickabeContainerStyles = (theme: ThemeTokens, props?: {
  fontSize?: string;
  fontWeight?: string;
  padding?: string;
  height?: string;
}) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: ${props?.fontSize || 'inherit'};
  font-weight: ${props?.fontWeight || 'inherit'};
  padding: ${props?.padding || theme.spacing.sm};
  height: ${props?.height || `calc(${theme.spacing.md} * 2)`};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.background.tertiary};
    border-radius: ${theme.radius.sm};
    box-sizing: border-box;
  }
  
  &:active {
    background: ${theme.colors.background.secondary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  & a, a:hover, a:focus, a:active {
    color: inherit;
    text-decoration: none;
  }
  
  & p {
    margin: 0;
    padding: 0;
    line-height: 0;
    align-self: center;
  }
`;

export default createClickabeContainerStyles;
