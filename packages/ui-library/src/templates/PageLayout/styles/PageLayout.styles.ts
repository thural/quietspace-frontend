/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates page layout container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Layout variant ('default', 'centered', 'fluid')
 * @param {boolean} fullscreen - Whether layout should be fullscreen
 * @returns {string} CSS string for page layout container styling
 */
export const createPageLayoutContainerStyles = (theme: ThemeTokens, variant: string = 'default', fullscreen: boolean = false): string => css`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  
  ${fullscreen && css`
    height: 100vh;
    overflow: hidden;
  `}
  
  ${variant === 'centered' && css`
    align-items: center;
    justify-content: center;
    padding: ${theme.spacing.xl};
  `}
  
  ${variant === 'fluid' && css`
    width: 100%;
    max-width: none;
  `}
`;

/**
 * Creates header container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Header variant ('default', 'sidebar')
 * @returns {string} CSS string for header container styling
 */
export const createHeaderContainerStyles = (theme: ThemeTokens, variant: string = 'default'): string => css`
  flex-shrink: 0;
  z-index: 100;
  
  ${variant === 'default' && css`
    border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
    background: ${theme.colors.background.primary};
    box-shadow: ${theme.shadows.sm};
  `}
  
  ${variant === 'sidebar' && css`
    position: sticky;
    top: 0;
    background: ${theme.colors.background.primary};
    border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
    z-index: 100;
  `}
`;

/**
 * Main content area styles
 */
export const mainContentContainerStyles = (theme: ThemeTokens, variant: string = 'default', hasSidebar: boolean = false, sidebarWidth: string = '280px') => css`
  flex: 1;
  display: flex;
  overflow: hidden;
  
  ${variant === 'default' && css`
    flex-direction: column;
  `}
  
  ${variant === 'sidebar' && css`
    flex-direction: row;
    
    ${hasSidebar && css`
      .main-content {
        flex: 1;
        overflow-y: auto;
        padding: ${theme.spacing.lg};
      }
      
      .sidebar-content {
        width: ${sidebarWidth};
        flex-shrink: 0;
        border-right: ${theme.border.sm} solid ${theme.colors.border.light};
        background: ${theme.colors.background.secondary};
        overflow-y: auto;
      }
    `}
  `}
  
  ${variant === 'centered' && css`
    justify-content: center;
    align-items: center;
    padding: ${theme.spacing.xl};
  `}
  
  ${variant === 'fluid' && css`
    width: 100%;
  `}
`;

/**
 * Content area styles
 */
export const contentAreaStyles = (theme: ThemeTokens, padding: string = 'lg') => css`
  flex: 1;
  padding: ${theme.spacing[padding as keyof typeof theme.spacing]};
  overflow-y: auto;
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.md};
  }
`;

/**
 * Sidebar container styles
 */
export const sidebarContainerStyles = (theme: ThemeTokens, position: string = 'left', width: string = '280px', isCollapsed: boolean = false) => css`
  width: ${isCollapsed ? '60px' : width};
  flex-shrink: 0;
  background: ${theme.colors.background.secondary};
  border-${position === 'left' ? 'right' : 'left'}: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: width 0.3s ease;
  overflow: hidden;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    position: fixed;
    top: 0;
    ${position}: 0;
    height: 100vh;
    z-index: 1000;
    transform: ${isCollapsed ? 'translateX(-100%)' : 'translateX(0)'};
    
    ${position === 'right' && css`
      transform: ${isCollapsed ? 'translateX(100%)' : 'translateX(0)'};
    `}
  }
`;

/**
 * Footer container styles
 */
export const footerContainerStyles = (theme: ThemeTokens, variant: string = 'default') => css`
  flex-shrink: 0;
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  background: ${theme.colors.background.secondary};
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  
  ${variant === 'sidebar' && css`
    position: sticky;
    bottom: 0;
    background: ${theme.colors.background.primary};
    z-index: 100;
  `}
`;

/**
 * Mobile overlay styles
 */
export const mobileOverlayStyles = (theme: ThemeTokens, isVisible: boolean = false) => css`
  display: none;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 'rgba(0, 0, 0, 0.5)';
    z-index: 999;
    opacity: ${isVisible ? 1 : 0};
    visibility: ${isVisible ? 'visible' : 'hidden'};
    transition: all 0.3s ease;
  }
`;
