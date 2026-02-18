/**
 * Tabs Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for the Tabs component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for the tabs component
 */
export const tabsContainerStyles = () => css`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

/**
 * Styles for the tabs list container
 */
export const tabsListStyles = (
  theme: ThemeTokens,
  justify: 'center' | 'start' | 'end' = 'start',
  grow: boolean = false
) => css`
  display: flex;
  justify-content: ${justify === 'center' ? 'center' :
    justify === 'end' ? 'flex-end' : 'flex-start'};
  ${grow && 'flex: 1;'}
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Styles for individual tab buttons
 */
export const tabButtonStyles = (
  theme: ThemeTokens,
  active: boolean = false,
  color: string = 'brand.500'
) => css`
  background: none;
  border: none;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  cursor: pointer;
  font-size: ${theme.typography.fontSize.base};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${active ?
    (theme.colors as any)[color.split('.')[0]][color.split('.')[1]] :
    theme.colors.text.secondary};
  border-bottom: ${theme.border.md} solid ${active ?
    (theme.colors as any)[color.split('.')[0]][color.split('.')[1]] :
    'transparent'};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  position: relative;
  white-space: nowrap;
  user-select: none;

  &:hover:not(:disabled) {
    color: ${(theme.colors as any)[color.split('.')[0]][color.split('.')[1]]};
    background-color: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[200]};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
    color: ${theme.colors.text.tertiary};
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: ${theme.border.md};
    background: ${(theme.colors as any)[color.split('.')[0]][color.split('.')[1]]};
    transform: ${active ? 'scaleX(1)' : 'scaleX(0)'};
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }
`;

/**
 * Styles for tab panel content
 */
export const tabPanelStyles = (
  theme: ThemeTokens,
  active: boolean = false
) => css`
  display: ${active ? 'block' : 'none'};
  width: 100%;
  opacity: ${active ? '1' : '0'};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  ${active && css`
    animation: ${tabPanelFadeIn} ${theme.animation.duration.fast}ms ${theme.animation.easing.ease};
  `}
`;

/**
 * Keyframe animation for tab panel fade-in effect
 */
const tabPanelFadeIn = css`
  @keyframes tabPanelFadeIn {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

/**
 * Responsive styles for mobile devices
 */
export const tabsResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${tabsListStyles(theme, 'start', false)} {
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }
    
    ${tabButtonStyles(theme, false)} {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      min-width: fit-content;
    }
  }
`;

/**
 * Styles for tab indicator (animated underline)
 */
export const tabIndicatorStyles = (
  theme: ThemeTokens,
  color: string = 'brand.500',
  left: number = 0,
  width: number = 0
) => css`
  position: absolute;
  bottom: 0;
  left: ${left}px;
  width: ${width}px;
  height: ${theme.border.md};
  background: ${(theme.colors as any)[color.split('.')[0]][color.split('.')[1]]};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease}, ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  pointer-events: none;
`;

/**
 * Styles for vertical tabs layout
 */
export const tabsVerticalStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: row;
  height: 100%;
  
  .tabs-list-vertical {
    flex-direction: column;
    border-bottom: none;
    border-right: ${theme.border.sm} solid ${theme.colors.border.light};
    margin-bottom: 0;
    margin-right: ${theme.spacing.md};
    min-width: 200px;
  }
  
  .tab-button-vertical {
    border-bottom: none;
    border-right: ${theme.border.md} solid transparent;
    justify-content: flex-start;
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    
    &.active {
      border-right-color: ${theme.colors.brand[500]};
    }
  }
  
  .tabs-panels-vertical {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
`;

/**
 * Styles for compact tabs variant
 */
export const tabsCompactStyles = (theme: ThemeTokens) => css`
  ${tabButtonStyles(theme, false)} {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
  
  ${tabsListStyles(theme, 'start', false)} {
    margin-bottom: ${theme.spacing.sm};
  }
`;

/**
 * Styles for pills tabs variant
 */
export const tabsPillsStyles = (theme: ThemeTokens, color: string = 'brand.500') => css`
  ${tabsListStyles(theme, 'start', false)} {
    border-bottom: none;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xs};
    background-color: ${theme.colors.background.tertiary};
    border-radius: ${theme.radius.lg};
  }
  
  ${tabButtonStyles(theme, false, color)} {
    border-bottom: none;
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    
    &.active {
      background-color: ${(theme.colors as any)[color.split('.')[0]][color.split('.')[1]]};
      color: ${theme.colors.text.inverse};
      
      &:hover {
        background-color: ${(theme.colors as any)[color.split('.')[0]][color.split('.')[1]]};
        opacity: 0.9;
      }
    }
    
    &:hover:not(.active) {
      background-color: transparent;
    }
  }
`;
