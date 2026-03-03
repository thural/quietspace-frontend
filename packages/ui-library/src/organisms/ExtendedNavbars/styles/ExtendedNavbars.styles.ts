/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ExtendedNavbarType, 
  ExtendedNavbarVariant,
  ExtendedNavbarSize,
  ExtendedNavbarPosition 
} from '../interfaces/ExtendedNavbars.types';

/**
 * Creates extended navbar styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Extended navbar configuration options
 * @returns {string} CSS class name
 */
export const createExtendedNavbarStyles = (
  theme: ThemeTokens,
  options: {
    type?: ExtendedNavbarType;
    variant?: ExtendedNavbarVariant;
    size?: ExtendedNavbarSize;
    position?: ExtendedNavbarPosition;
    collapsed?: boolean;
    scrolled?: boolean;
    shadow?: boolean;
    border?: boolean;
  } = {}
): string => css`
  /* Extended navbar container */
  position: ${options.position || 'relative'};
  background: ${getNavbarBackground(theme, options.variant || 'primary', options.scrolled)};
  border: ${options.border ? `1px solid ${theme.colors.border.primary}` : 'none'};
  border-radius: ${theme.radius.md};
  padding: ${getNavbarPadding(options.type || 'top', options.size || 'md')};
  transition: all 0.3s ease;
  z-index: ${options.position === 'fixed' || options.position === 'sticky' ? 1000 : 1};
  
  /* Shadow */
  ${options.shadow && css`
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  `}
  
  /* Type variations */
  ${options.type === 'sidebar' && css`
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: ${options.collapsed ? '80px' : '280px'};
    height: 100vh;
    border-radius: 0;
    border-right: 1px solid ${theme.colors.border.primary};
    transform: ${options.collapsed ? 'translateX(0)' : 'translateX(0)'};
    overflow-y: auto;
    overflow-x: hidden;
  `}
  
  ${options.type === 'top' && css`
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    border-radius: 0;
  `}
  
  ${options.type === 'bottom' && css`
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    border-radius: 0;
    border-top: 1px solid ${theme.colors.border.primary};
  `}
  
  ${options.type === 'centered' && css`
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    border-radius: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  `}
  
  ${options.type === 'minimal' && css`
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    border-radius: 0;
    padding: ${theme.spacing.sm} ${theme.spacing.lg};
  `}
  
  ${options.type === 'sticky' && css`
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    border-radius: 0;
    backdrop-filter: ${options.scrolled ? 'blur(10px)' : 'none'};
  `}
  
  /* Variant styles */
  ${options.variant === 'dark' && css`
    background: ${theme.colors.background.inverse || '#1a1a1a'};
    color: ${theme.colors.text.inverse || '#ffffff'};
    border-color: ${theme.colors.border.inverse || '#333333'};
  `}
  
  ${options.variant === 'light' && css`
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.border.primary};
  `}
  
  ${options.variant === 'transparent' && css`
    background: transparent;
    color: ${theme.colors.text.primary};
    border: none;
    
    ${options.scrolled && css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.primary};
    `}
  `}
  
  ${options.variant === 'gradient' && css`
    background: linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#3b82f6'}, ${theme.colors.brand?.['600'] || '#2563eb'});
    color: ${theme.colors.text.inverse || '#ffffff'};
    border: none;
  `}
  
  /* Size variations */
  ${options.size === 'xs' && css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.sm};
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.lg} ${theme.spacing.xl};
    font-size: ${theme.typography.fontSize.lg};
  `}
  
  ${options.size === 'xl' && css`
    padding: ${theme.spacing.xl} ${theme.spacing['2xl']};
    font-size: ${theme.typography.fontSize.xl};
  `}
`;

/**
 * Creates navbar item styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Navbar item configuration options
 * @returns {string} CSS class name
 */
export const createNavbarItemStyles = (
  theme: ThemeTokens,
  options: {
    active?: boolean;
    disabled?: boolean;
    variant?: ExtendedNavbarVariant;
    type?: ExtendedNavbarType;
  } = {}
): string => css`
  /* Navbar item */
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: none;
  background: transparent;
  color: ${getNavbarItemColor(theme, options.variant || 'primary', options.active || false)};
  cursor: ${options.disabled ? 'not-allowed' : 'pointer'};
  text-decoration: none;
  border-radius: ${theme.radius.md};
  transition: all 0.2s ease;
  position: relative;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  
  /* Active state */
  ${options.active && css`
    background: ${theme.colors.brand?.['500'] || '#3b82f6'};
    color: ${theme.colors.text.inverse || '#ffffff'};
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: ${theme.colors.brand?.['500'] || '#3b82f6'};
    }
  `}
  
  /* Hover state */
  &:hover:not(:disabled) {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.brand?.['500'] || '#3b82f6'};
  }
  
  ${options.active && css`
    &:hover:not(:disabled) {
      background: ${theme.colors.brand?.['600'] || '#2563eb'};
      color: ${theme.colors.text.inverse || '#ffffff'};
    }
  `}
  
  /* Disabled state */
  ${options.disabled && css`
    opacity: 0.5;
    cursor: not-allowed;
  `}
  
  /* Type variations */
  ${options.type === 'sidebar' && css`
    width: 100%;
    justify-content: flex-start;
    padding: ${theme.spacing.md};
    margin: ${theme.spacing.xs} 0;
    
    ${options.active && css`
      background: ${theme.colors.brand?.['500'] || '#3b82f6'};
      color: ${theme.colors.text.inverse || '#ffffff'};
      
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 3px;
        background: ${theme.colors.brand?.['500'] || '#3b82f6'};
      }
    `}
  `}
  
  ${options.type === 'bottom' && css`
    flex-direction: column;
    padding: ${theme.spacing.xs};
    font-size: ${theme.typography.fontSize.xs};
    gap: ${theme.spacing.xs};
    
    ${options.active && css`
      background: ${theme.colors.brand?.['500'] || '#3b82f6'};
      color: ${theme.colors.text.inverse || '#ffffff'};
    `}
  `}
`;

/**
 * Creates navbar logo styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Navbar logo configuration options
 * @returns {string} CSS class name
 */
export const createNavbarLogoStyles = (
  theme: ThemeTokens,
  options: {
    type?: ExtendedNavbarType;
    collapsed?: boolean;
  } = {}
): string => css`
  /* Navbar logo */
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  text-decoration: none;
  transition: all 0.2s ease;
  
  /* Type variations */
  ${options.type === 'sidebar' && css`
    padding: ${theme.spacing.md};
    margin-bottom: ${theme.spacing.md};
    border-bottom: 1px solid ${theme.colors.border.primary};
    
    ${options.collapsed && css`
      justify-content: center;
      padding: ${theme.spacing.md};
    `}
  `}
  
  ${options.type === 'centered' && css`
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  `}
  
  /* Logo image */
  .logo-image {
    height: 32px;
    width: auto;
    object-fit: contain;
  }
  
  /* Logo text */
  .logo-text {
    ${options.type === 'sidebar' && options.collapsed && css`
      display: none;
    `}
  }
`;

/**
 * Creates navbar search styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Navbar search configuration options
 * @returns {string} CSS class name
 */
export const createNavbarSearchStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ExtendedNavbarVariant;
  } = {}
): string => css`
  /* Navbar search */
  position: relative;
  display: flex;
  align-items: center;
  
  .search-input {
    padding: ${theme.spacing.sm} ${theme.spacing.md} ${theme.spacing.sm} 2.5rem;
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.full};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    font-size: ${theme.typography.fontSize.sm};
    width: 200px;
    transition: all 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      width: 250px;
    }
    
    &::placeholder {
      color: ${theme.colors.text.secondary};
    }
  }
  
  .search-icon {
    position: absolute;
    left: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Creates navbar user menu styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Navbar user menu configuration options
 * @returns {string} CSS class name
 */
export const createNavbarUserMenuStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ExtendedNavbarVariant;
  } = {}
): string => css`
  /* Navbar user menu */
  position: relative;
  
  .user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid ${theme.colors.border.primary};
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    }
  }
  
  .user-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    background: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    min-width: 200px;
    padding: ${theme.spacing.sm};
    margin-top: ${theme.spacing.xs};
    z-index: 1000;
    
    .user-info {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm};
      border-bottom: 1px solid ${theme.colors.border.primary};
      margin-bottom: ${theme.spacing.sm};
      
      .user-name {
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
      }
      
      .user-role {
        font-size: ${theme.typography.fontSize.xs};
        color: ${theme.colors.text.secondary};
      }
    }
    
    .dropdown-item {
      display: block;
      width: 100%;
      padding: ${theme.spacing.sm};
      border: none;
      background: transparent;
      color: ${theme.colors.text.primary};
      text-align: left;
      cursor: pointer;
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.secondary};
      }
    }
  }
`;

/* Utility functions */
const getNavbarBackground = (theme: ThemeTokens, variant: ExtendedNavbarVariant, scrolled: boolean): string => {
  const backgroundMap: Record<ExtendedNavbarVariant, string> = {
    primary: theme.colors.brand?.['500'] || '#3b82f6',
    secondary: theme.colors.background.secondary,
    dark: theme.colors.background.inverse || '#1a1a1a',
    light: theme.colors.background.primary,
    transparent: scrolled ? theme.colors.background.primary : 'transparent',
    gradient: `linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#3b82f6'}, ${theme.colors.brand?.['600'] || '#2563eb'})`
  };
  return backgroundMap[variant] || backgroundMap.primary;
};

const getNavbarItemColor = (theme: ThemeTokens, variant: ExtendedNavbarVariant, active: boolean): string => {
  if (active) {
    return theme.colors.text.inverse || '#ffffff';
  }
  
  const colorMap: Record<ExtendedNavbarVariant, string> = {
    primary: theme.colors.text.inverse || '#ffffff',
    secondary: theme.colors.text.primary,
    dark: theme.colors.text.inverse || '#ffffff',
    light: theme.colors.text.primary,
    transparent: theme.colors.text.primary,
    gradient: theme.colors.text.inverse || '#ffffff'
  };
  return colorMap[variant] || colorMap.primary;
};

const getNavbarPadding = (type: ExtendedNavbarType, size: ExtendedNavbarSize): string => {
  const paddingMap: Record<ExtendedNavbarType, Record<ExtendedNavbarSize, string>> = {
    sidebar: {
      xs: '0.5rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem',
      xl: '2.5rem'
    },
    top: {
      xs: '0.5rem 1rem',
      sm: '0.75rem 1.5rem',
      md: '1rem 2rem',
      lg: '1.5rem 2.5rem',
      xl: '2rem 3rem'
    },
    bottom: {
      xs: '0.5rem 1rem',
      sm: '0.75rem 1.5rem',
      md: '1rem 2rem',
      lg: '1.5rem 2.5rem',
      xl: '2rem 3rem'
    },
    mega: {
      xs: '0.5rem 1rem',
      sm: '0.75rem 1.5rem',
      md: '1rem 2rem',
      lg: '1.5rem 2.5rem',
      xl: '2rem 3rem'
    },
    centered: {
      xs: '0.5rem 1rem',
      sm: '0.75rem 1.5rem',
      md: '1rem 2rem',
      lg: '1.5rem 2.5rem',
      xl: '2rem 3rem'
    },
    minimal: {
      xs: '0.5rem 1rem',
      sm: '0.75rem 1.5rem',
      md: '1rem 2rem',
      lg: '1.5rem 2.5rem',
      xl: '2rem 3rem'
    },
    sticky: {
      xs: '0.5rem 1rem',
      sm: '0.75rem 1.5rem',
      md: '1rem 2rem',
      lg: '1.5rem 2.5rem',
      xl: '2rem 3rem'
    }
  };
  return paddingMap[type]?.[size] || paddingMap.top.md;
};
