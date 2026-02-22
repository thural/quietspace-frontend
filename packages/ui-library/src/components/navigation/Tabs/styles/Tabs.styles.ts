/**
 * Tabs Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Tabs component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base container styles for the tabs component
 * @returns {string} CSS string for styling
 */
export const createTabsContainerStyles = (): string => css`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

/**
 * @deprecated Use createTabsContainerStyles instead
 */
export const tabsContainerStyles = createTabsContainerStyles;

/**
 * Creates styles for the tabs list container
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'center' | 'start' | 'end'} justify - Justification of tabs
 * @param {boolean} grow - Whether tabs should grow to fill space
 * @returns {string} CSS string for styling
 */
export const createTabsListStyles = (
  theme: ThemeTokens,
  justify: 'center' | 'start' | 'end' = 'start',
  grow: boolean = false
): string => css`
  display: flex;
  justify-content: ${justify === 'center' ? 'center' :
    justify === 'end' ? 'flex-end' : 'flex-start'};
  ${grow && 'flex: 1;'}
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * @deprecated Use createTabsListStyles instead
 */
export const tabsListStyles = createTabsListStyles;

/**
 * Creates styles for individual tab buttons
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether the tab is active
 * @param {string} color - Color variant for the tab
 * @returns {string} CSS string for styling
 */
export const createTabButtonStyles = (
  theme: ThemeTokens,
  active: boolean = false,
  color: string = 'brand.500'
): string => css`
  background: none;
  border: none;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  cursor: pointer;
  font-size: ${theme.typography.fontSize.base};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${active ?
    theme.colors.brand[500] :
    theme.colors.text.secondary};
  border-bottom: ${theme.border.sm} solid ${active ?
    theme.colors.brand[500] :
    'transparent'};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  position: relative;
  white-space: nowrap;
  user-select: none;

  &:hover:not(:disabled) {
    color: ${theme.colors.brand[500]};
    background-color: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
    color: ${theme.colors.text.secondary};
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: ${theme.border.sm};
    background: ${theme.colors.brand[500]};
    transform: ${active ? 'scaleX(1)' : 'scaleX(0)'};
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }
`;

/**
 * @deprecated Use createTabButtonStyles instead
 */
export const tabButtonStyles = createTabButtonStyles;

/**
 * Creates styles for tab panel content
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether the panel is active
 * @returns {string} CSS string for styling
 */
export const createTabPanelStyles = (
  theme: ThemeTokens,
  active: boolean = false
): string => css`
  display: ${active ? 'block' : 'none'};
  width: 100%;
  opacity: ${active ? '1' : '0'};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  ${active && css`
    animation: ${tabPanelFadeIn} ${theme.animation.duration.fast}ms ${theme.animation.easing.ease};
  `}
`;

/**
 * @deprecated Use createTabPanelStyles instead
 */
export const tabPanelStyles = createTabPanelStyles;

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
 * Creates responsive styles for mobile devices
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTabsResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${createTabsListStyles(theme, 'start', false)} {
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }
    
    ${createTabButtonStyles(theme, false)} {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      min-width: fit-content;
    }
  }
`;

/**
 * @deprecated Use createTabsResponsiveStyles instead
 */
export const tabsResponsiveStyles = createTabsResponsiveStyles;

/**
 * Creates styles for tab indicator (animated underline)
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Color variant for the indicator
 * @param {number} left - Left position of the indicator
 * @param {number} width - Width of the indicator
 * @returns {string} CSS string for styling
 */
export const createTabIndicatorStyles = (
  theme: ThemeTokens,
  color: string = 'brand.500',
  left: number = 0,
  width: number = 0
): string => css`
  position: absolute;
  bottom: 0;
  left: ${left}px;
  width: ${width}px;
  height: ${theme.border.sm};
  background: ${theme.colors.brand[500]};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  pointer-events: none;
`;

/**
 * @deprecated Use createTabIndicatorStyles instead
 */
export const tabIndicatorStyles = createTabIndicatorStyles;

/**
 * Creates styles for vertical tabs layout
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTabsVerticalStyles = (theme: ThemeTokens): string => css`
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
    border-right: ${theme.border.sm} solid transparent;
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
 * @deprecated Use createTabsVerticalStyles instead
 */
export const tabsVerticalStyles = createTabsVerticalStyles;

/**
 * Creates styles for compact tabs variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTabsCompactStyles = (theme: ThemeTokens): string => css`
  ${createTabButtonStyles(theme, false)} {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
  
  ${createTabsListStyles(theme, 'start', false)} {
    margin-bottom: ${theme.spacing.sm};
  }
`;

/**
 * @deprecated Use createTabsCompactStyles instead
 */
export const tabsCompactStyles = createTabsCompactStyles;

/**
 * Creates styles for pills tabs variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Color variant for the pills
 * @returns {string} CSS string for styling
 */
export const createTabsPillsStyles = (theme: ThemeTokens, color: string = 'brand.500'): string => css`
  ${createTabsListStyles(theme, 'start', false)} {
    border-bottom: none;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xs};
    background-color: ${theme.colors.background.tertiary};
    border-radius: ${theme.radius.lg};
  }
  
  ${createTabButtonStyles(theme, false, color)} {
    border-bottom: none;
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    
    &.active {
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      
      &:hover {
        background-color: ${theme.colors.brand[500]};
        opacity: 0.9;
      }
    }
    
    &:hover:not(.active) {
      background-color: transparent;
    }
  }
`;

/**
 * @deprecated Use createTabsPillsStyles instead
 */
export const tabsPillsStyles = createTabsPillsStyles;
