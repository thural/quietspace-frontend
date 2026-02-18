/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { getSpacing, getColor, getBorderWidth, getRadius, getShadow, getTypography, getBreakpoint } from '../../../utils';

/**
 * Modal overlay styles
 */
export const modalOverlayStyles = (theme: any, isVisible: boolean = false, backdropBlur: string = 'md') => css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${isVisible ? getColor(theme, 'overlay.dark') : 'transparent'};
  backdrop-filter: ${backdropBlur === 'none' ? 'none' : `blur(${backdropBlur === 'sm' ? '4px' : backdropBlur === 'md' ? '8px' : '16px'})`};
  z-index: 1000;
  display: flex;
  align-items: ${isVisible ? 'center' : 'flex-start'};
  justify-content: center;
  padding: ${getSpacing(theme, 'lg')};
  opacity: ${isVisible ? 1 : 0};
  visibility: ${isVisible ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  
  @media (max-width: ${getBreakpoint(theme, 'md')}) {
    padding: ${getSpacing(theme, 'md')};
  }
`;

/**
 * Modal container styles
 */
export const modalContainerStyles = (theme: any, size: string = 'md', centered: boolean = true, isVisible: boolean = false) => css`
  background: ${getColor(theme, 'background.primary')};
  border-radius: ${getRadius(theme, 'lg')};
  box-shadow: ${getShadow(theme, 'xl')};
  border: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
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
    margin-top: ${getSpacing(theme, 'xl')};
  `}
  
  @media (max-width: ${getBreakpoint(theme, 'md')}) {
    max-width: 95%;
    margin: ${getSpacing(theme, 'md')};
    max-height: 85vh;
  }
`;

/**
 * Modal header styles
 */
export const modalHeaderStyles = (theme: any) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${getSpacing(theme, 'lg')} ${getSpacing(theme, 'xl')};
  border-bottom: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  
  .modal-title {
    font-size: ${getTypography(theme, 'fontSize.lg')};
    font-weight: ${getTypography(theme, 'fontWeight.semibold')};
    color: ${getColor(theme, 'text.primary')};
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
    color: ${getColor(theme, 'text.secondary')};
    cursor: pointer;
    border-radius: ${getRadius(theme, 'md')};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${getColor(theme, 'background.secondary')};
      color: ${getColor(theme, 'text.primary')};
    }
    
    &:focus {
      outline: none;
      background: ${getColor(theme, 'background.secondary')};
      box-shadow: 0 0 0 2px ${getColor(theme, 'primary.default')}40;
    }
  }
`;

/**
 * Modal content styles
 */
export const modalContentStyles = (theme: any) => css`
  flex: 1;
  padding: ${getSpacing(theme, 'lg')} ${getSpacing(theme, 'xl')};
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${getColor(theme, 'background.secondary')};
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${getColor(theme, 'border.medium')};
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: ${getColor(theme, 'border.dark')};
  }
`;

/**
 * Modal footer styles
 */
export const modalFooterStyles = (theme: any) => css`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${getSpacing(theme, 'md')};
  padding: ${getSpacing(theme, 'lg')} ${getSpacing(theme, 'xl')};
  border-top: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  
  @media (max-width: ${getBreakpoint(theme, 'sm')}) {
    flex-direction: column;
    gap: ${getSpacing(theme, 'sm')};
  }
`;

/**
 * Modal action button styles
 */
export const modalActionStyles = (theme: any, variant: string = 'primary', disabled: boolean = false) => css`
  padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'lg')};
  border-radius: ${getRadius(theme, 'md')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  border: ${getBorderWidth(theme, 'sm')} solid;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'xs')};
  
  ${variant === 'primary' && css`
    background: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'primary.default')};
    border-color: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'primary.default')};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'primary.dark')};
      border-color: ${getColor(theme, 'primary.dark')};
    }
  `}
  
  ${variant === 'secondary' && css`
    background: ${getColor(theme, 'background.secondary')};
    border-color: ${getColor(theme, 'border.medium')};
    color: ${getColor(theme, 'text.primary')};
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'background.tertiary')};
      border-color: ${getColor(theme, 'border.dark')};
    }
  `}
  
  ${variant === 'danger' && css`
    background: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'semantic.error')};
    border-color: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'semantic.error')};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'semantic.errorDark')};
      border-color: ${getColor(theme, 'semantic.errorDark')};
    }
  `}
  
  ${variant === 'ghost' && css`
    background: transparent;
    border-color: transparent;
    color: ${getColor(theme, 'text.secondary')};
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'background.secondary')};
      color: ${getColor(theme, 'text.primary')};
    }
  `}
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${getColor(theme, 'primary.default')}40;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
