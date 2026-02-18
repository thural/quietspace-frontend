/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { getSpacing, getColor, getBorderWidth, getRadius, getShadow, getTypography, getBreakpoint } from '../../../utils';

/**
 * Page layout container styles
 */
export const pageLayoutContainerStyles = (theme: any, variant: string = 'default', fullscreen: boolean = false) => css`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: ${getColor(theme, 'background.primary')};
  color: ${getColor(theme, 'text.primary')};
  
  ${fullscreen && css`
    height: 100vh;
    overflow: hidden;
  `}
  
  ${variant === 'centered' && css`
    align-items: center;
    justify-content: center;
    padding: ${getSpacing(theme, 'xl')};
  `}
  
  ${variant === 'fluid' && css`
    width: 100%;
    max-width: none;
  `}
`;

/**
 * Header container styles
 */
export const headerContainerStyles = (theme: any, variant: string = 'default') => css`
  flex-shrink: 0;
  z-index: 100;
  
  ${variant === 'default' && css`
    border-bottom: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
    background: ${getColor(theme, 'background.primary')};
    box-shadow: ${getShadow(theme, 'sm')};
  `}
  
  ${variant === 'sidebar' && css`
    position: sticky;
    top: 0;
    background: ${getColor(theme, 'background.primary')};
    border-bottom: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
    z-index: 100;
  `}
`;

/**
 * Main content area styles
 */
export const mainContentContainerStyles = (theme: any, variant: string = 'default', hasSidebar: boolean = false, sidebarWidth: string = '280px') => css`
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
        padding: ${getSpacing(theme, 'lg')};
      }
      
      .sidebar-content {
        width: ${sidebarWidth};
        flex-shrink: 0;
        border-right: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
        background: ${getColor(theme, 'background.secondary')};
        overflow-y: auto;
      }
    `}
  `}
  
  ${variant === 'centered' && css`
    justify-content: center;
    align-items: center;
    padding: ${getSpacing(theme, 'xl')};
  `}
  
  ${variant === 'fluid' && css`
    width: 100%;
  `}
`;

/**
 * Content area styles
 */
export const contentAreaStyles = (theme: any, padding: string = 'lg') => css`
  flex: 1;
  padding: ${getSpacing(theme, padding)};
  overflow-y: auto;
  
  @media (max-width: ${getBreakpoint(theme, 'md')}) {
    padding: ${getSpacing(theme, 'md')};
  }
`;

/**
 * Sidebar container styles
 */
export const sidebarContainerStyles = (theme: any, position: string = 'left', width: string = '280px', isCollapsed: boolean = false) => css`
  width: ${isCollapsed ? '60px' : width};
  flex-shrink: 0;
  background: ${getColor(theme, 'background.secondary')};
  border-${position === 'left' ? 'right' : 'left'}: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  transition: width 0.3s ease;
  overflow: hidden;
  
  @media (max-width: ${getBreakpoint(theme, 'lg')}) {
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
export const footerContainerStyles = (theme: any, variant: string = 'default') => css`
  flex-shrink: 0;
  border-top: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  background: ${getColor(theme, 'background.secondary')};
  padding: ${getSpacing(theme, 'md')} ${getSpacing(theme, 'xl')};
  
  ${variant === 'sidebar' && css`
    position: sticky;
    bottom: 0;
    background: ${getColor(theme, 'background.primary')};
    z-index: 100;
  `}
`;

/**
 * Mobile overlay styles
 */
export const mobileOverlayStyles = (theme: any, isVisible: boolean = false) => css`
  display: none;
  
  @media (max-width: ${getBreakpoint(theme, 'lg')}) {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${getColor(theme, 'overlay.dark')};
    z-index: 999;
    opacity: ${isVisible ? 1 : 0};
    visibility: ${isVisible ? 'visible' : 'hidden'};
    transition: all 0.3s ease;
  }
`;
