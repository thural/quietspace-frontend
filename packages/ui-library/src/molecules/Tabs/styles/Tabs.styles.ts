/**
 * Tabs Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Tabs component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Tabs component variants
 */
type TabsVariant = 'default' | 'pills' | 'compact' | 'vertical';

type TabsAlignment = 'start' | 'center' | 'end';

type TabColor = 'brand.500' | 'semantic.primary' | 'semantic.secondary' | 'semantic.success' | 'semantic.warning' | 'semantic.error';

/**
 * Creates base container styles for tabs component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTabsContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

/**
 * @deprecated Use createTabsContainerStyles instead
 */
export const tabsContainerStyles = createTabsContainerStyles;

/**
 * Creates styles for tabs list container using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TabsAlignment} justify - Tab alignment within container
 * @param {boolean} grow - Whether tabs should grow to fill available space
 * @returns {string} CSS string for styling
 */
export const createTabsListStyles = (
  theme: ThemeTokens,
  justify: TabsAlignment = 'start',
  grow: boolean = false
): string => css`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: ${justify === 'center' ? 'center' : justify === 'end' ? 'flex-end' : 'flex-start'};
  border-bottom: ${theme.border.hairline} solid ${theme.colors.border.light};
  flex-grow: ${grow ? '1' : '0'};
  position: relative;
`;

/**
 * @deprecated Use createTabsListStyles instead
 */
export const tabsListStyles = createTabsListStyles;

/**
 * Creates styles for individual tab buttons using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether tab is currently active
 * @param {TabColor} color - Color theme for the tab
 * @param {boolean} disabled - Whether tab is disabled
 * @param {TabsVariant} variant - Tab variant style
 * @returns {string} CSS string for styling
 */
export const createTabButtonStyles = (
  theme: ThemeTokens,
  active: boolean = false,
  color: TabColor = 'brand.500',
  disabled: boolean = false,
  variant: TabsVariant = 'default'
): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background: none;
  border: none;
  border-bottom: ${variant === 'pills' ? 'none' : theme.border.hairline} solid ${active ? (() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })() : 'transparent'};
  color: ${active ? (() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })() : theme.colors.text.secondary};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${active ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.medium};
  white-space: nowrap;
  position: relative;
  opacity: ${disabled ? '0.6' : '1'};

  &:hover:not(:disabled) {
    color: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
    background-color: ${variant === 'pills' ? theme.colors.background.tertiary : 'transparent'};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[200]};
  }
`;

/**
 * @deprecated Use createTabButtonStyles instead
 */
export const tabButtonStyles = createTabButtonStyles;

/**
 * Creates styles for tab panel content using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether panel is currently active
 * @returns {string} CSS string for styling
 */
export const createTabPanelStyles = (
  theme: ThemeTokens,
  active: boolean = false
): string => css`
  padding: ${theme.spacing.lg};
  display: ${active ? 'block' : 'none'};
  animation: ${active ? 'tabPanelFadeIn 0.3s ease' : 'none'};
`;

/**
 * @deprecated Use createTabPanelStyles instead
 */
export const tabPanelStyles = createTabPanelStyles;

/**
 * Creates keyframe animation for tab panel fade-in effect using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for animation
 */
export const createTabPanelFadeIn = (theme: ThemeTokens): string => css`
  @keyframes tabPanelFadeIn {
    from {
      opacity: 0;
      transform: translateY(${theme.spacing.xs});
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

/**
 * @deprecated Use createTabPanelFadeIn instead
 */
export const tabPanelFadeIn = createTabPanelFadeIn;

/**
 * Creates responsive styles for mobile devices
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TabsVariant} variant - Tab variant for responsive styling
 * @returns {string} CSS string for responsive styling
 */
export const createTabsResponsiveStyles = (theme: ThemeTokens, variant: TabsVariant = 'default'): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .tabs-list {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }
    
    .tab-button {
      flex-shrink: 0;
      white-space: nowrap;
    }
  }
`;

/**
 * @deprecated Use createTabsResponsiveStyles instead
 */
export const tabsResponsiveStyles = createTabsResponsiveStyles;

/**
 * Creates styles for tab indicator (animated underline) using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TabColor} color - Color theme for the indicator
 * @param {number} left - Left position of the indicator
 * @param {number} width - Width of the indicator
 * @returns {string} CSS string for styling
 */
export const createTabIndicatorStyles = (
  theme: ThemeTokens,
  color: TabColor = 'brand.500',
  left: number = 0,
  width: number = 0
): string => css`
  position: absolute;
  bottom: 0;
  left: ${left}px;
  width: ${width}px;
  height: ${theme.border.md};
  background: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease}, ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  pointer-events: none;
`;

/**
 * @deprecated Use createTabIndicatorStyles instead
 */
export const tabIndicatorStyles = createTabIndicatorStyles;

/**
 * Creates styles for vertical tabs layout using theme tokens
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
    border-right: ${theme.border.hairline} solid ${theme.colors.border.light};
    min-width: 200px;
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
 * Creates styles for compact tabs variant using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTabsCompactStyles = (theme: ThemeTokens): string => css`
  .tab-button {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
  
  .tabs-list {
    margin-bottom: ${theme.spacing.sm};
  }
`;

/**
 * @deprecated Use createTabsCompactStyles instead
 */
export const tabsCompactStyles = createTabsCompactStyles;

/**
 * Creates styles for pills tabs variant using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TabColor} color - Color theme for the pills
 * @returns {string} CSS string for styling
 */
export const createTabsPillsStyles = (
  theme: ThemeTokens,
  color: TabColor = 'brand.500'
): string => css`
  .tabs-list {
    border-bottom: none;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xs};
    background-color: ${theme.colors.background.tertiary};
    border-radius: ${theme.radius.lg};
  }
  
  .tab-button {
    border-bottom: none;
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    
    &.active {
      background-color: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
      color: ${theme.colors.text.inverse};
      
      &:hover {
        background-color: ${(() => {
    const [category, shade] = color.split('.');
    return (theme.colors as any)[category]?.[shade] || theme.colors.brand[500];
  })()};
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
