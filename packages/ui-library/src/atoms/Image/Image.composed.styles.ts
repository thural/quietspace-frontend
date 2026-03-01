/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { ImageFit } from './Image.composed';

/**
 * Creates styles for image container
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Component size
 * @param {boolean} hasError - Whether image has error
 * @param {boolean} isLoading - Whether image is loading
 * @returns {string} CSS string for container styling
 */
export const createComposedImageContainerStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  hasError: boolean = false,
  isLoading: boolean = false
): string => css`
  position: relative;
  display: inline-block;
  overflow: hidden;
  border-radius: ${theme.radius?.md || '8px'};
  transition: 'all 0.2s ease';
  opacity: ${hasError ? 0.7 : 1};
  border: 1px solid ${hasError ? theme.colors?.semantic?.error || '#dc3545' : theme.colors?.border?.light || '#e0e0e0'};
`;

/**
 * Creates styles for image element
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} radius - Border radius
 * @param {ImageFit} fit - Object fit property
 * @returns {string} CSS string for image styling
 */
export const createComposedImageStyles = (
  theme: ThemeTokens,
  radius: string | number = 'md',
  fit: ImageFit = 'cover'
): string => css`
  width: 100%;
  height: 100%;
  object-fit: ${fit};
  border-radius: ${typeof radius === 'number' ? `${radius}px` : radius};
  transition: 'transform 0.2s ease';

  &:hover {
    transform: scale(1.02);
  }
`;

/**
 * Creates styles for loading overlay
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading overlay styling
 */
export const createComposedImageLoadingOverlayStyles = (
  theme: ThemeTokens
): string => css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${theme.colors?.neutral?.[100] || 'rgba(255, 255, 255, 0.8)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors?.text?.secondary || '#666'};
`;

/**
 * Creates styles for error overlay
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error overlay styling
 */
export const createComposedImageErrorOverlayStyles = (
  theme: ThemeTokens
): string => css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${theme.colors?.semantic?.error || '#dc3545'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors?.background?.primary || '#ffffff'};
  font-size: ${theme.typography?.fontSize?.sm || '14px'};
`;

/**
 * Creates styles for placeholder
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} width - Placeholder width
 * @param {string | number} height - Placeholder height
 * @param {string | number} radius - Border radius
 * @returns {string} CSS string for placeholder styling
 */
export const createComposedImagePlaceholderStyles = (
  theme: ThemeTokens,
  width: string | number = '100%',
  height: string | number = '200px',
  radius: string | number = 'md'
): string => css`
  width: ${typeof width === 'number' ? `${width}px` : width};
  height: ${typeof height === 'number' ? `${height}px` : height};
  background-color: ${theme.colors?.background?.secondary || '#f5f5f5'};
  border: 1px dashed ${theme.colors?.border?.light || '#e0e0e0'};
  border-radius: ${typeof radius === 'number' ? `${radius}px` : radius};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors?.text?.secondary || '#666'};
  font-size: ${theme.typography?.fontSize?.sm || '14px'};
`;
