/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates modal overlay styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isVisible - Whether modal overlay is visible
 * @param {string} backdropBlur - Backdrop blur intensity ('none', 'sm', 'md', 'lg')
 * @returns {string} CSS string for modal overlay styling
 */
export const createModalOverlayStyles = (theme: ThemeTokens, isVisible: boolean = false, backdropBlur: string = 'md'): string => css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${isVisible ? 'rgba(0, 0, 0, 0.5)' : 'transparent'};
  backdrop-filter: ${backdropBlur === 'none' ? 'none' : `blur(${backdropBlur === 'sm' ? '4px' : backdropBlur === 'md' ? '8px' : '16px'})`};
  z-index: 1000;
  display: flex;
  align-items: ${isVisible ? 'center' : 'flex-start'};
  justify-content: center;
  padding: ${theme.spacing.lg};
  opacity: ${isVisible ? 1 : 0};
  visibility: ${isVisible ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.md};
  }
`;

/**
 * Creates modal container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Modal size ('sm', 'md', 'lg', 'xl', 'full')
 * @param {boolean} centered - Whether modal should be centered vertically
 * @param {boolean} isVisible - Whether modal is visible
 * @returns {string} CSS string for modal container styling
 */
export const createModalContainerStyles = (theme: ThemeTokens, size: string = 'md', centered: boolean = true, isVisible: boolean = false): string => css`
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.xl};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  max-width: ${size === 'sm' ? '400px' : size === 'md' ? '600px' : size === 'lg' ? '800px' : size === 'xl' ? '1200px' : '95%'};
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transform: ${isVisible ? 'translateY(0) scale(1)' : 'translateY(-20px) scale(0.95)'};
  opacity: ${isVisible ? 1 : 0};
  transition: all 0.3s ease;
  
  ${!centered && css`
    margin-top: ${theme.spacing.xl};
  `}
  
  @media (max-width: ${theme.breakpoints.md}) {
    max-width: 95%;
    margin: ${theme.spacing.md};
    max-height: 85vh;
  }
`;

/**
 * Modal header styles
 */
export const modalHeaderStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  
  .modal-title {
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
    margin: 0;
  }
  
  .modal-close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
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
    
    &:focus {
      outline: none;
      background: ${theme.colors.background.secondary};
      box-shadow: 0 0 0 2px ${theme.colors.brand[500]}40;
    }
  }
`;

/**
 * Modal content styles
 */
export const modalContentStyles = (theme: ThemeTokens) => css`
  flex: 1;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${theme.colors.background.secondary};
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border.medium};
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: ${theme.colors.border.dark};
  }
`;

/**
 * Modal footer styles
 */
export const modalFooterStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Modal action button styles
 */
export const modalActionStyles = (theme: ThemeTokens, variant: string = 'primary', disabled: boolean = false) => css`
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  border: ${theme.border.sm} solid;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  
  ${variant === 'primary' && css`
    background: ${disabled ? theme.colors.text.tertiary : theme.colors.brand[500]};
    border-color: ${disabled ? theme.colors.text.tertiary : theme.colors.brand[500]};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
    }
  `}
  
  ${variant === 'secondary' && css`
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.medium};
    color: ${theme.colors.text.primary};
    
    &:hover:not([disabled]) {
      background: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.border.dark};
    }
  `}
  
  ${variant === 'danger' && css`
    background: ${disabled ? theme.colors.text.tertiary : theme.colors.semantic.error};
    border-color: ${disabled ? theme.colors.text.tertiary : theme.colors.semantic.error};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${theme.colors.semantic.error};
      border-color: ${theme.colors.semantic.error};
      opacity: 0.8;
    }
  `}
  
  ${variant === 'ghost' && css`
    background: transparent;
    border-color: transparent;
    color: ${theme.colors.text.secondary};
    
    &:hover:not([disabled]) {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  `}
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[500]}40;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
