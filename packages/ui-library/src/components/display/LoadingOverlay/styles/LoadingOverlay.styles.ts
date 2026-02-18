/**
 * LoadingOverlay Component Styles
 * 
 * Emotion CSS styles for LoadingOverlay component with enterprise-grade
 * theming and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, keyframes } from '@emotion/react';
import { getColor, getSpacing, getRadius, getShadow, getBorderWidth, getTypography } from '../../../utils';

/**
 * Spin keyframes for spinner animation
 */
export const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Create overlay container styles
 */
export const createOverlayContainerStyles = (
    theme: any,
    visible: boolean,
    blur?: number,
    overlayColor?: string
) => css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${overlayColor || getColor(theme, 'overlay') || 'rgba(0, 0, 0, 0.5)'};
  backdrop-filter: ${blur ? `blur(${blur}px)` : 'none'};
  display: ${visible ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/**
 * Create loading content styles
 */
export const createLoadingContentStyles = (
    theme: any,
    radius?: string,
    backgroundColor?: string
) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${getSpacing(theme, 'md')};
  padding: ${getSpacing(theme, 'lg')};
  background-color: ${backgroundColor || getColor(theme, 'background.primary')};
  border-radius: ${getRadius(theme, radius || 'md')};
  box-shadow: ${getShadow(theme, 'lg')};
`;

/**
 * Create spinner styles
 */
export const createSpinnerStyles = (
    theme: any,
    size?: string,
    color?: string
) => css`
  width: ${getSpacing(theme, size || 'xl')};
  height: ${getSpacing(theme, size || 'xl')};
  border: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'background.secondary')};
  border-top: ${getBorderWidth(theme, 'sm')} solid ${color || getColor(theme, 'brand.500')};
  border-radius: ${getRadius(theme, 'full')};
  animation: ${spinKeyframes} 1s linear infinite;
`;

/**
 * Create message styles
 */
export const createMessageStyles = (
    theme: any,
    size?: string
) => {
    const fontSizeMap = {
        sm: getTypography(theme, 'fontSize.sm'),
        md: getTypography(theme, 'fontSize.base'),
        lg: getTypography(theme, 'fontSize.lg'),
        xl: getTypography(theme, 'fontSize.xl')
    };

    return css`
        color: ${getColor(theme, 'text.primary')};
        font-size: ${fontSizeMap[size as keyof typeof fontSizeMap] || fontSizeMap.md};
        font-weight: ${theme?.typography?.fontWeight?.medium || '500'};
        text-align: center;
        margin-top: ${getSpacing(theme, 'xs')};
    `;
};

/**
 * Create fade-in animation styles
 */
export const createFadeInStyles = () => css`
    animation: fadeIn 0.3s ease-in-out;
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
