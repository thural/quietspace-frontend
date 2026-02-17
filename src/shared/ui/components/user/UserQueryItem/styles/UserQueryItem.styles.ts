/**
 * User Query Item Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for the UserQueryItem component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import {
  getSpacing,
  getThemeColor,
  getRadius,
  getShadow,
  getTransition
} from '../../../../styles/utils';

/**
 * Main UserQueryItem container styles
 */
export const userQueryItemContainerStyles = () => css`
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(undefined, 1)};
  padding: ${getSpacing(undefined, 1.5)};
  background-color: ${getThemeColor(undefined, 'background.primary')};
  border-radius: ${getRadius(undefined, 'md')};
  border: 1px solid ${getThemeColor(undefined, 'border.light')};
  transition: all ${getTransition(undefined, 'fast')};
  cursor: pointer;
  position: relative;

  &:hover {
    border-color: ${getThemeColor(undefined, 'border.medium')};
    box-shadow: ${getShadow(undefined, 'sm')};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

/**
 * User avatar container styles
 */
export const avatarContainerStyles = () => css`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: ${getSpacing(undefined, 1)};
`;

/**
 * User details container styles
 */
export const detailsContainerStyles = () => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(undefined, 0.5)};
`;

/**
 * Loading state styles
 */
export const loadingStyles = () => css`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${getSpacing(undefined, 2)};
  color: ${getThemeColor(undefined, 'text.secondary')};
  font-style: italic;
`;

/**
 * Disabled state styles (for own profile)
 */
export const disabledStyles = () => css`
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;

  &:hover {
    transform: none;
    box-shadow: none;
    border-color: ${getThemeColor(undefined, 'border.light')};
  }
`;

/**
 * Responsive styles for mobile devices
 */
export const responsiveStyles = () => css`
  @media (max-width: 768px) {
    padding: ${getSpacing(undefined, 1)};
    gap: ${getSpacing(undefined, 0.75)};
  }
`;
