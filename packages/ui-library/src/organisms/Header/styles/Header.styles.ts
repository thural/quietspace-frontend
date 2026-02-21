/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates header container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Header variant
 * @param {boolean} sticky - Whether header is sticky
 * @param {boolean} shadow - Whether to show shadow
 * @param {number} height - Header height
 * @returns {string} CSS string for styling
 */
export const headerContainerStyles = (theme: ThemeTokens, variant: string = 'default', sticky: boolean = false, shadow: boolean = true, height: number = 64): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: ${height}px;
  padding: 0 ${theme.spacing.lg};
  background: ${variant === 'transparent' ? 'transparent' : theme.colors.background.primary};
  border-bottom: ${variant === 'transparent' ? 'none' : theme.border.sm} solid ${theme.colors.border.light};
  box-shadow: ${shadow && variant !== 'transparent' ? theme.shadows.sm : 'none'};
  position: ${sticky ? 'sticky' : 'relative'};
  top: ${sticky ? 0 : 'auto'};
  z-index: ${sticky ? 1000 : 'auto'};
  transition: all 0.2s ease;

  @media (max-width: ${theme.breakpoints.md}) {
    padding: 0 ${theme.spacing.md};
    height: ${height - 8}px;
  }
`;

/**
 * Creates header logo section styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const logoSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  flex-shrink: 0;
  
  .logo {
    font-size: ${theme.typography.fontSize.xl};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
    text-decoration: none;
    
    &:hover {
      color: ${theme.colors.brand[500]};
    }
  }
`;

/**
 * Creates header navigation styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const navigationStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  flex: 1;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

/**
 * Creates navigation item styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether item is active
 * @param {boolean} disabled - Whether item is disabled
 * @returns {string} CSS string for styling
 */
export const navItemStyles = (theme: ThemeTokens, active: boolean = false, disabled: boolean = false): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${active ? theme.colors.brand[500] : theme.colors.text.primary};
  background: ${active ? theme.colors.brand[500] + '10' : 'transparent'};
  text-decoration: none;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  position: relative;
  
  &:hover:not([disabled]) {
    background: ${active ? theme.colors.brand[500] + '15' : theme.colors.background.secondary};
    color: ${active ? theme.colors.brand[600] : theme.colors.text.primary};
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
 * Creates header actions section styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const actionsSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  flex-shrink: 0;
`;

/**
 * Creates search container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOpen - Whether search is open
 * @returns {string} CSS string for styling
 */
export const searchContainerStyles = (theme: ThemeTokens, isOpen: boolean = false): string => css`
  position: relative;
  display: flex;
  align-items: center;
  
  .search-input {
    width: ${isOpen ? '240px' : '0'};
    padding: ${isOpen ? theme.spacing.sm : '0'};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.background.primary};
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.primary};
    opacity: ${isOpen ? 1 : 0};
    transition: all 0.3s ease;
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[500]}20;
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
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    border-radius: ${theme.radius.md};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  }
`;

/**
 * Creates user menu styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const userMenuStyles = (theme: ThemeTokens): string => css`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.lg};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${theme.colors.background.secondary};
  }
  
  .user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: ${theme.colors.brand[500]};
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
  }
  
  .user-info {
    display: none;
    
    @media (min-width: ${theme.breakpoints.lg}) {
      display: block;
    }
    
    .user-name {
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      line-height: 1.2;
    }
    
    .user-email {
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      line-height: 1.2;
    }
  }
`;

/**
 * Creates mobile menu styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const mobileMenuStyles = (theme: ThemeTokens): string => css`
  display: none;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: none;
    background: transparent;
    color: ${theme.colors.text.primary};
    cursor: pointer;
    border-radius: ${theme.radius.md};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.secondary};
    }
  }
`;

/**
 * Creates badge styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const badgeStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: ${theme.colors.semantic.error};
  color: white;
  font-size: 10px;
  font-weight: ${theme.typography.fontWeight.bold};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
`;
