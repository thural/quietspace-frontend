/**
 * ListMenu Styles
 * 
 * Enterprise Emotion CSS styles for ListMenu component
 * following theme system patterns and responsive design.
 */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';
import { IMenuListStyleProps } from '../interfaces';

/**
 * Generates styles for menu container
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const menuContainerStyles = (theme: ThemeTokens) => css`
  position: relative;
  display: inline-block;
`;

/**
 * Generates styles for menu icon/trigger
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const menuIconStyles = (theme: ThemeTokens) => css`
  cursor: pointer;
  margin: 0;
  padding: ${theme.spacing.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.background.tertiary};
  }
`;

/**
 * Generates styles for menu content container
 * 
 * @param theme - Enhanced theme object
 * @param styleProps - Style properties for customization
 * @returns CSS object for styled component
 */
export const menuContentStyles = (theme: ThemeTokens, styleProps?: IMenuListStyleProps) => css`
  position: ${styleProps?.position || 'absolute'};
  width: ${styleProps?.width || '200px'};
  font-size: ${styleProps?.fontSize || 'inherit'};
  font-weight: ${styleProps?.fontWeight || 'inherit'};
  border-radius: ${styleProps?.radius || theme.radius.md};
  background: ${theme.colors.background.primary};
  border: ${theme.border.hairline} solid ${theme.colors.border.medium};
  box-shadow: ${theme.shadows.md};
  z-index: 1000;
  display: ${styleProps?.display || 'none'};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    width: ${styleProps?.width || '180px'};
    font-size: ${theme.typography.fontSize.sm};
  }
`;
