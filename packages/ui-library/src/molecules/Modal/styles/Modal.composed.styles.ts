/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';

/**
 * Creates styles for modal container
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Modal size
 * @param {string} position - Modal position
 * @param {number} zIndex - Modal z-index
 * @returns {string} CSS string for modal container styling
 */
export const createComposedModalContainerStyles = (
  theme: ThemeTokens,
  size: string = 'md',
  position: string = 'center',
  zIndex: number = 1000
): string => css`
  position: fixed;
  top: ${position === 'top' ? '0' : position === 'center' ? '50%' : position === 'bottom' ? '100%' : '50%'};
  left: ${position === 'left' ? '0' : position === 'center' ? '50%' : position === 'right' ? '100%' : '50%'};
  transform: ${position === 'center' ? 'translate(-50%, -50%)' : position === 'top' ? 'translateX(-50%)' : position === 'bottom' ? 'translateX(-50%)' : position === 'left' ? 'translateY(-50%)' : position === 'right' ? 'translateY(-50%)' : 'none'};
  z-index: ${zIndex};
  background-color: ${theme.colors?.background?.primary || '#ffffff'};
  border-radius: ${theme.radius?.lg || '12px'};
  box-shadow: ${theme.shadows?.xl || '0 20px 25px -5px rgba(0, 0, 0, 0.1)'};
  max-width: ${size === 'xs' ? '320px' : size === 'sm' ? '480px' : size === 'md' ? '640px' : size === 'lg' ? '960px' : size === 'xl' ? '1280px' : size === 'full' ? '95vw' : '640px'};
  width: ${size === 'full' ? '95vw' : '90%'};
  max-height: 90vh;
  overflow-y: auto;
`;

/**
 * Creates styles for modal overlay
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} backdropBlur - Whether to show backdrop blur
 * @returns {string} CSS string for overlay styling
 */
export const createComposedModalOverlayStyles = (
  theme: ThemeTokens,
  backdropBlur: boolean | string = false
): string => css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${theme.colors?.neutral?.[900] || 'rgba(0, 0, 0, 0.5)'};
  z-index: 999;
  ${backdropBlur && css`
    backdrop-filter: ${backdropBlur === 'sm' ? 'blur(4px)' : backdropBlur === 'md' ? 'blur(8px)' : backdropBlur === 'lg' ? 'blur(16px)' : 'blur(8px)'};
  `}
`;

/**
 * Creates styles for modal dialog
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for dialog styling
 */
export const createComposedModalDialogStyles = (
  theme: ThemeTokens
): string => css`
  position: relative;
  background-color: ${theme.colors?.background?.primary || '#ffffff'};
  border-radius: ${theme.radius?.lg || '12px'};
  overflow: hidden;
  outline: none;
`;

/**
 * Creates styles for modal actions
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createComposedModalActionsStyles = (
  theme: ThemeTokens
): string => css`
  display: flex;
  gap: ${theme.spacing?.sm || '8px'};
  justify-content: flex-end;
`;

/**
 * Creates styles for modal animation states
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} animationState - Current animation state
 * @param {string} animationDuration - Animation duration
 * @returns {string} CSS string for animation styling
 */
export const createComposedModalAnimationStyles = (
  theme: ThemeTokens,
  animationState: string = 'exited',
  animationDuration: string = '300ms'
): string => css`
  ${animationState === 'entering' && css`
    opacity: 0;
    transform: scale(0.95);
    transition: opacity ${animationDuration} ease-out, transform ${animationDuration} ease-out;
  `}
  
  ${animationState === 'entered' && css`
    opacity: 1;
    transform: scale(1);
    transition: opacity ${animationDuration} ease-out, transform ${animationDuration} ease-out;
  `}
  
  ${animationState === 'exiting' && css`
    opacity: 0;
    transform: scale(0.95);
    transition: opacity ${animationDuration} ease-in, transform ${animationDuration} ease-in;
  `}
  
  ${animationState === 'exited' && css`
    opacity: 0;
    transform: scale(0.95);
    transition: opacity ${animationDuration} ease-in, transform ${animationDuration} ease-in;
  `}
`;

/**
 * Creates styles for modal responsive behavior
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createComposedModalResponsiveStyles = (
  theme: ThemeTokens
): string => css`
  @media (max-width: ${theme.breakpoints?.sm || '640px'}) {
    max-width: 95vw;
    margin: ${theme.spacing?.sm || '8px'};
  }
  
  @media (max-width: ${theme.breakpoints?.xs || '480px'}) {
    max-width: 98vw;
    margin: ${theme.spacing?.xs || '4px'};
  }
`;
