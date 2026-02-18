/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { getSpacing, getColor, getBorderWidth, getRadius, getShadow, getTypography, getBreakpoint } from '../../../utils';

/**
 * Header container styles
 */
export const headerContainerStyles = (theme: any, variant: string = 'default', sticky: boolean = false, shadow: boolean = true, height: number = 64) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: ${height}px;
  padding: 0 ${getSpacing(theme, 'lg')};
  background: ${variant === 'transparent' ? 'transparent' : getColor(theme, 'background.primary')};
  border-bottom: ${variant === 'transparent' ? 'none' : getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  box-shadow: ${shadow && variant !== 'transparent' ? getShadow(theme, 'sm') : 'none'};
  position: ${sticky ? 'sticky' : 'relative'};
  top: ${sticky ? 0 : 'auto'};
  z-index: ${sticky ? 1000 : 'auto'};
  transition: all 0.2s ease;

  @media (max-width: ${getBreakpoint(theme, 'md')}) {
    padding: 0 ${getSpacing(theme, 'md')};
    height: ${height - 8}px;
  }
`;

/**
 * Header logo section styles
 */
export const logoSectionStyles = (theme: any) => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'sm')};
  flex-shrink: 0;
  
  .logo {
    font-size: ${getTypography(theme, 'fontSize.xl')};
    font-weight: ${getTypography(theme, 'fontWeight.bold')};
    color: ${getColor(theme, 'text.primary')};
    text-decoration: none;
    
    &:hover {
      color: ${getColor(theme, 'primary.default')};
    }
  }
`;

/**
 * Header navigation styles
 */
export const navigationStyles = (theme: any) => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'md')};
  flex: 1;
  
  @media (max-width: ${getBreakpoint(theme, 'lg')}) {
    display: none;
  }
`;

/**
 * Navigation item styles
 */
export const navItemStyles = (theme: any, active: boolean = false, disabled: boolean = false) => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'xs')};
  padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
  border-radius: ${getRadius(theme, 'md')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  color: ${active ? getColor(theme, 'primary.default') : getColor(theme, 'text.primary')};
  background: ${active ? getColor(theme, 'primary.default') + '10' : 'transparent'};
  text-decoration: none;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  position: relative;
  
  &:hover:not([disabled]) {
    background: ${active ? getColor(theme, 'primary.default') + '15' : getColor(theme, 'background.secondary')};
    color: ${active ? getColor(theme, 'primary.dark') : getColor(theme, 'text.primary')};
  }
  
  &:active:not([disabled]) {
    transform: translateY(1px);
  }
  
  &[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/**
 * Header actions section styles
 */
export const actionsSectionStyles = (theme: any) => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'md')};
  flex-shrink: 0;
`;

/**
 * Search container styles
 */
export const searchContainerStyles = (theme: any, isOpen: boolean = false) => css`
  position: relative;
  display: flex;
  align-items: center;
  
  .search-input {
    width: ${isOpen ? '240px' : '0'};
    padding: ${isOpen ? getSpacing(theme, 'sm') : '0'};
    border: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.medium')};
    border-radius: ${getRadius(theme, 'lg')};
    background: ${getColor(theme, 'background.primary')};
    font-size: ${getTypography(theme, 'fontSize.sm')};
    color: ${getColor(theme, 'text.primary')};
    opacity: ${isOpen ? 1 : 0};
    transition: all 0.3s ease;
    
    &::placeholder {
      color: ${getColor(theme, 'text.tertiary')};
    }
    
    &:focus {
      outline: none;
      border-color: ${getColor(theme, 'primary.default')};
      box-shadow: 0 0 0 3px ${getColor(theme, 'primary.default')}20;
    }
  }
  
  .search-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: none;
    background: transparent;
    color: ${getColor(theme, 'text.secondary')};
    cursor: pointer;
    border-radius: ${getRadius(theme, 'md')};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${getColor(theme, 'background.secondary')};
      color: ${getColor(theme, 'text.primary')};
    }
  }
`;

/**
 * User menu styles
 */
export const userMenuStyles = (theme: any) => css`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'sm')};
  padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
  border-radius: ${getRadius(theme, 'lg')};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${getColor(theme, 'background.secondary')};
  }
  
  .user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: ${getColor(theme, 'primary.default')};
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${getTypography(theme, 'fontSize.sm')};
    font-weight: ${getTypography(theme, 'fontWeight.medium')};
  }
  
  .user-info {
    display: none;
    
    @media (min-width: ${getBreakpoint(theme, 'lg')}) {
      display: block;
    }
    
    .user-name {
      font-size: ${getTypography(theme, 'fontSize.sm')};
      font-weight: ${getTypography(theme, 'fontWeight.medium')};
      color: ${getColor(theme, 'text.primary')};
      line-height: 1.2;
    }
    
    .user-email {
      font-size: ${getTypography(theme, 'fontSize.xs')};
      color: ${getColor(theme, 'text.secondary')};
      line-height: 1.2;
    }
  }
`;

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = (theme: any) => css`
  display: none;
  
  @media (max-width: ${getBreakpoint(theme, 'lg')}) {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: none;
    background: transparent;
    color: ${getColor(theme, 'text.primary')};
    cursor: pointer;
    border-radius: ${getRadius(theme, 'md')};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${getColor(theme, 'background.secondary')};
    }
  }
`;

/**
 * Badge styles
 */
export const badgeStyles = (theme: any) => css`
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: ${getColor(theme, 'semantic.error')};
  color: white;
  font-size: 10px;
  font-weight: ${getTypography(theme, 'fontWeight.bold')};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
`;
