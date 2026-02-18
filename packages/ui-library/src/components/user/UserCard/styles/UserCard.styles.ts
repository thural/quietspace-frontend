/**
 * UserCard Component Styles
 * 
 * Emotion CSS styles for UserCard component following atomic design principles.
 * Separated styling logic from component logic for better maintainability.
 */

import { css } from '@emotion/react';
import { getSpacing, getColor, getRadius, getShadow, getTypography } from '../../../../utils';

/**
 * Card container styles
 */
export const cardContainerStyles = (theme: any, variant: string = 'default', isHovered: boolean = false, isFocused: boolean = false) => css`
  display: flex;
  align-items: center;
  padding: ${getSpacing(theme, 'md')};
  background: ${getColor(theme, 'background.primary')};
  border: 1px solid ${getColor(theme, 'border.default')};
  border-radius: ${getRadius(theme, 'md')};
  box-shadow: ${getShadow(theme, 'sm')};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: ${getShadow(theme, 'md')};
    transform: translateY(-2px);
  }
  
  &:focus {
    outline: 2px solid ${getColor(theme, 'brand.500')};
    outline-offset: 2px;
  }
`;

/**
 * Avatar container styles
 */
export const avatarContainerStyles = (theme: any) => css`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  margin-right: ${getSpacing(theme, 'md')};
  background: ${getColor(theme, 'background.secondary')};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${getTypography(theme, 'fontWeight.semibold')};
  color: ${getColor(theme, 'text.primary')};
`;

/**
 * Avatar placeholder styles
 */
export const avatarPlaceholderStyles = (theme: any) => css`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  margin-right: ${getSpacing(theme, 'md')};
  background: ${getColor(theme, 'background.secondary')};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${getTypography(theme, 'fontWeight.semibold')};
  color: ${getColor(theme, 'text.primary')};
`;

/**
 * User info container styles
 */
export const userInfoContainerStyles = (theme: any) => css`
  flex: 1;
  min-width: 0;
`;

/**
 * User name styles
 */
export const userNameStyles = (theme: any) => css`
  font-size: ${getTypography(theme, 'fontSize.md')};
  font-weight: ${getTypography(theme, 'fontWeight.semibold')};
  color: ${getColor(theme, 'text.primary')};
  margin: 0 0 ${getSpacing(theme, 'xs')} 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/**
 * User subtitle styles
 */
export const userSubtitleStyles = (theme: any) => css`
  font-size: ${getTypography(theme, 'fontSize.sm')};
  color: ${getColor(theme, 'text.secondary')};
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/**
 * Status indicator styles
 */
export const statusIndicatorStyles = (theme: any, status?: string) => {
  const statusColor = status === 'online'
    ? getColor(theme, 'semantic.success')
    : status === 'offline'
      ? getColor(theme, 'semantic.secondary')
      : status === 'away'
        ? getColor(theme, 'semantic.warning')
        : status === 'busy'
          ? getColor(theme, 'semantic.danger')
          : getColor(theme, 'semantic.secondary');

  return css`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${statusColor};
    margin-left: ${getSpacing(theme, 'sm')};
    flex-shrink: 0;
  `;
};
