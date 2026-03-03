/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { NavbarSection, NavbarTooltipConfig } from '../interfaces/EnhancedNavbar.types';

/**
 * Creates base enhanced navbar styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Navbar configuration options
 * @returns {string} CSS class name
 */
export const createEnhancedNavbarStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'primary' | 'secondary' | 'transparent' | 'sticky';
    size?: 'sm' | 'md' | 'lg';
    height?: number;
    sticky?: boolean;
    transparent?: boolean;
    isScrolled?: boolean;
  } = {}
): string => css`
  /* Navbar base styles */
  position: ${options.sticky ? 'sticky' : 'relative'};
  top: ${options.sticky ? '0' : 'auto'};
  z-index: 1000;
  width: 100%;
  height: ${options.height || 64}px;
  background: ${getNavbarBackground(theme, options.variant, options.transparent, options.isScrolled)};
  border-bottom: ${getNavbarBorder(theme, options.variant, options.isScrolled)};
  backdrop-filter: ${options.transparent && !options.isScrolled ? 'blur(10px)' : 'none'};
  transition: all 0.3s ease;
  
  /* Size variations */
  ${options.size === 'sm' && css`
    height: 48px;
  `}
  
  ${options.size === 'lg' && css`
    height: 80px;
  `}
  
  /* Variant styles */
  ${options.variant === 'primary' && css`
    background: ${theme.colors.brand?.['500'] || '#3b82f6'};
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'secondary' && css`
    background: ${theme.colors.background.secondary || '#f8f9fa'};
    border-bottom: 1px solid ${theme.colors.border.primary};
  `}
  
  ${options.variant === 'transparent' && css`
    background: transparent;
    border-bottom: none;
    
    ${options.isScrolled && css`
      background: ${theme.colors.background.primary};
      border-bottom: 1px solid ${theme.colors.border.primary};
      backdrop-filter: blur(10px);
    `}
  `}
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    height: ${options.size === 'sm' ? '44px' : options.size === 'lg' ? '72px' : '56px'};
  }
`;

/**
 * Creates navbar container styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Container configuration options
 * @returns {string} CSS class name
 */
export const createNavbarContainerStyles = (
  theme: ThemeTokens,
  options: {
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full';
    centered?: boolean;
    padding?: boolean;
    layout?: 'default' | 'centered' | 'justified' | 'split';
  } = {}
): string => css`
  /* Container base styles */
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  max-width: ${getContainerMaxWidth(theme, options.maxWidth || 'xl')};
  margin: ${options.centered !== false ? '0 auto' : '0'};
  padding: ${options.padding !== false ? `0 ${theme.spacing.md}` : '0'};
  box-sizing: border-box;
  
  /* Layout variations */
  ${options.layout === 'centered' && css`
    justify-content: center;
  `}
  
  ${options.layout === 'justified' && css`
    justify-content: space-between;
  `}
  
  ${options.layout === 'split' && css`
    justify-content: space-between;
    
    .navbar-left,
    .navbar-right {
      display: flex;
      align-items: center;
      flex: 1;
    }
    
    .navbar-left {
      justify-content: flex-start;
    }
    
    .navbar-right {
      justify-content: flex-end;
    }
    
    .navbar-center {
      flex: 0 0 auto;
    }
  `}
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${options.padding !== false ? `0 ${theme.spacing.sm}` : '0'};
  }
`;

/**
 * Creates navbar section styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {NavbarSection} section - Section type
 * @param {Object} options - Section configuration options
 * @returns {string} CSS class name
 */
export const createNavbarSectionStyles = (
  theme: ThemeTokens,
  section: NavbarSection,
  options: {
    layout?: 'horizontal' | 'vertical' | 'dropdown';
    spacing?: 'none' | 'sm' | 'md' | 'lg';
    variant?: 'default' | 'pills' | 'tabs' | 'underline';
  } = {}
): string => css`
  /* Section base styles */
  display: flex;
  align-items: center;
  gap: ${getSectionSpacing(theme, options.spacing || 'md')};
  
  /* Section-specific styles */
  ${section === 'brand' && css`
    flex-shrink: 0;
    font-weight: ${theme.typography.fontWeight.semibold};
    font-size: ${theme.typography.fontSize.lg};
    color: inherit;
    text-decoration: none;
    
    &:hover {
      opacity: 0.8;
    }
  `}
  
  ${section === 'navigation' && css`
    flex: 1;
    
    ${options.layout === 'vertical' && css`
      flex-direction: column;
      align-items: flex-start;
      gap: ${theme.spacing.sm};
    `}
    
    ${options.layout === 'dropdown' && css`
      position: relative;
    `}
    
    ${options.variant === 'pills' && css`
      .nav-item {
        padding: ${theme.spacing.xs} ${theme.spacing.md};
        border-radius: ${theme.radius.full};
        background: transparent;
        color: inherit;
        text-decoration: none;
        transition: all 0.2s ease;
        
        &:hover {
          background: ${theme.colors.background.secondary};
        }
        
        &.active {
          background: ${theme.colors.brand?.['500'] || '#3b82f6'};
          color: ${theme.colors.text.inverse || '#ffffff'};
        }
      }
    `}
    
    ${options.variant === 'tabs' && css`
      border-bottom: 1px solid ${theme.colors.border.primary};
      
      .nav-item {
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        border-bottom: 2px solid transparent;
        color: inherit;
        text-decoration: none;
        transition: all 0.2s ease;
        
        &:hover {
          border-bottom-color: ${theme.colors.border.secondary};
        }
        
        &.active {
          border-bottom-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
          color: ${theme.colors.brand?.['500'] || '#3b82f6'};
        }
      }
    `}
    
    ${options.variant === 'underline' && css`
      .nav-item {
        position: relative;
        color: inherit;
        text-decoration: none;
        padding: ${theme.spacing.sm} 0;
        
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: ${theme.colors.brand?.['500'] || '#3b82f6'};
          transition: width 0.3s ease;
        }
        
        &:hover::after {
          width: 100%;
        }
        
        &.active::after {
          width: 100%;
        }
      }
    `}
  `}
  
  ${section === 'search' && css`
    flex: 0 1 auto;
    max-width: 400px;
    
    &.full-width {
      flex: 1;
      max-width: none;
    }
  `}
  
  ${section === 'actions' && css`
    flex-shrink: 0;
    gap: ${theme.spacing.sm};
  `}
  
  ${section === 'user' && css`
    flex-shrink: 0;
    position: relative;
  `}
  
  ${section === 'notifications' && css`
    flex-shrink: 0;
    position: relative;
  `}
`;

/**
 * Creates navbar search styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Search configuration options
 * @returns {string} CSS class name
 */
export const createNavbarSearchStyles = (
  theme: ThemeTokens,
  options: {
    width?: 'sm' | 'md' | 'lg' | 'full';
    active?: boolean;
    loading?: boolean;
  } = {}
): string => css`
  /* Search container */
  position: relative;
  width: ${getSearchWidth(options.width || 'md')};
  
  /* Search input */
  .search-input {
    width: 100%;
    height: 36px;
    padding: ${theme.spacing.xs} ${theme.spacing.md} ${theme.spacing.xs} ${theme.spacing.lg};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.full};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    font-size: ${theme.typography.fontSize.sm};
    transition: all 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    
    ${options.active && css`
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    `}
  }
  
  /* Search icon */
  .search-icon {
    position: absolute;
    left: ${theme.spacing.sm};
    top: 50%;
    transform: translateY(-50%);
    color: ${theme.colors.text.secondary};
    pointer-events: none;
  }
  
  /* Loading spinner */
  .search-loading {
    position: absolute;
    right: ${theme.spacing.sm};
    top: 50%;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    border: 2px solid transparent;
    border-top: 2px solid ${theme.colors.brand?.['500'] || '#3b82f6'};
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: translateY(-50%) rotate(0deg); }
    100% { transform: translateY(-50%) rotate(360deg); }
  }
  
  /* Search suggestions dropdown */
  .search-suggestions {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 1000;
    margin-top: ${theme.spacing.xs};
    background: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    max-height: 300px;
    overflow-y: auto;
  }
  
  .suggestion-item {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    cursor: pointer;
    transition: background-color 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.secondary};
    }
    
    &.selected {
      background: ${theme.colors.background.secondary};
    }
    
    .suggestion-icon {
      flex-shrink: 0;
      color: ${theme.colors.text.secondary};
    }
    
    .suggestion-content {
      flex: 1;
      min-width: 0;
      
      .suggestion-text {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.primary};
        margin: 0;
      }
      
      .suggestion-description {
        font-size: ${theme.typography.fontSize.xs};
        color: ${theme.colors.text.secondary};
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
  }
`;

/**
 * Creates navbar tooltip styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {NavbarTooltipConfig} config - Tooltip configuration
 * @returns {string} CSS class name
 */
export const createNavbarTooltipStyles = (
  theme: ThemeTokens,
  config: NavbarTooltipConfig = {}
): string => css`
  /* Tooltip base styles */
  position: absolute;
  z-index: 1001;
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background: ${config.theme === 'dark' ? '#1f2937' : theme.colors.background.primary};
  color: ${config.theme === 'dark' ? '#f9fafb' : theme.colors.text.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  white-space: nowrap;
  max-width: ${config.maxWidth || '200px'};
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
  
  /* Tooltip arrow */
  ${config.arrow !== false && css`
    &::before {
      content: '';
      position: absolute;
      width: 0;
      height: 0;
      border: 4px solid transparent;
    }
    
    &[data-position="top"] {
      bottom: 100%;
      margin-bottom: 4px;
      
      &::before {
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border-top-color: ${config.theme === 'dark' ? '#1f2937' : theme.colors.background.primary};
      }
    }
    
    &[data-position="bottom"] {
      top: 100%;
      margin-top: 4px;
      
      &::before {
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        border-bottom-color: ${config.theme === 'dark' ? '#1f2937' : theme.colors.background.primary};
      }
    }
    
    &[data-position="left"] {
      right: 100%;
      margin-right: 4px;
      
      &::before {
        top: 50%;
        left: 100%;
        transform: translateY(-50%);
        border-left-color: ${config.theme === 'dark' ? '#1f2937' : theme.colors.background.primary};
      }
    }
    
    &[data-position="right"] {
      left: 100%;
      margin-left: 4px;
      
      &::before {
        top: 50%;
        right: 100%;
        transform: translateY(-50%);
        border-right-color: ${config.theme === 'dark' ? '#1f2937' : theme.colors.background.primary};
      }
    }
  `}
  
  /* Tooltip visible state */
  &.visible {
    opacity: 1;
    visibility: visible;
  }
`;

/**
 * Creates mobile menu styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Mobile menu configuration options
 * @returns {string} CSS class name
 */
export const createMobileMenuStyles = (
  theme: ThemeTokens,
  options: {
    open?: boolean;
    layout?: 'vertical' | 'horizontal' | 'collapsible';
  } = {}
): string => css`
  /* Mobile menu button */
  .mobile-menu-button {
    display: none;
    background: none;
    border: none;
    color: inherit;
    font-size: ${theme.typography.fontSize.lg};
    cursor: pointer;
    padding: ${theme.spacing.sm};
    border-radius: ${theme.radius.md};
    transition: background-color 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.secondary};
    }
    
    @media (max-width: ${theme.breakpoints.sm}) {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  
  /* Mobile menu panel */
  .mobile-menu-panel {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 999;
    background: ${theme.colors.background.primary};
    overflow-y: auto;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    
    ${options.open && css`
      transform: translateX(0);
    `}
    
    @media (max-width: ${theme.breakpoints.sm}) {
      display: block;
    }
  }
  
  /* Mobile menu overlay */
  .mobile-menu-overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 998;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    
    ${options.open && css`
      opacity: 1;
      visibility: visible;
    `}
    
    @media (max-width: ${theme.breakpoints.sm}) {
      display: block;
    }
  }
`;

/* Utility functions */
const getNavbarBackground = (
  theme: ThemeTokens,
  variant?: string,
  transparent?: boolean,
  isScrolled?: boolean
): string => {
  if (transparent && !isScrolled) return 'transparent';
  if (variant === 'primary') return theme.colors.brand?.['500'] || '#3b82f6';
  if (variant === 'secondary') return theme.colors.background.secondary || '#f8f9fa';
  return theme.colors.background.primary;
};

const getNavbarBorder = (
  theme: ThemeTokens,
  variant?: string,
  isScrolled?: boolean
): string => {
  if (variant === 'transparent' && !isScrolled) return 'none';
  return `1px solid ${theme.colors.border.primary}`;
};

const getContainerMaxWidth = (theme: ThemeTokens, maxWidth: string): string => {
  const widthMap: Record<string, string> = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    xxl: '1536px',
    full: '100%'
  };
  
  return widthMap[maxWidth] || widthMap.xl;
};

const getSectionSpacing = (theme: ThemeTokens, spacing: string): string => {
  const spacingMap: Record<string, string> = {
    none: '0',
    sm: theme.spacing.sm || '8px',
    md: theme.spacing.md || '16px',
    lg: theme.spacing.lg || '24px'
  };
  
  return spacingMap[spacing] || spacingMap.md;
};

const getSearchWidth = (width: string): string => {
  const widthMap: Record<string, string> = {
    sm: '200px',
    md: '300px',
    lg: '400px',
    full: '100%'
  };
  
  return widthMap[width] || widthMap.md;
};
