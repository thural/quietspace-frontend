/**
 * Security Status Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for SecurityStatus component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { getSpacing, getColor, getRadius, getTypography, getTransition } from '../../../../utils';

/**
 * Main SecurityStatus container styles
 */
export const securityStatusContainerStyles = (theme: any, variant: string = 'default') => css`
  padding: ${getSpacing(theme, 'md')};
  background-color: ${getColor(theme, 'background.primary')};
  border-radius: ${getRadius(theme, 'lg')};
  border: 1px solid ${getColor(theme, 'border.light')};
  transition: all ${getTransition(theme, 'fast')};
`;

/**
 * Status badge styles
 */
export const statusBadgeStyles = (theme: any, status: string, isActive: boolean = false) => css`
  display: inline-flex;
  align-items: center;
  padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
  background: ${status === 'secure' ? getColor(theme, 'semantic.success') :
    status === 'warning' ? getColor(theme, 'semantic.warning') :
      status === 'expired' ? getColor(theme, 'semantic.danger') :
        getColor(theme, 'semantic.secondary')};
  color: white;
  border-radius: ${getRadius(theme, 'full')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  opacity: ${isActive ? 1 : 0.7};
  transition: all ${getTransition(theme, 'fast')};
`;

/**
 * Status text styles
 */
export const statusTextStyles = (theme: any) => css`
  color: ${getColor(theme, 'text.primary')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  margin: 0;
`;

/**
 * Expiry timer styles
 */
export const expiryTimerStyles = (theme: any, isExpiringSoon: boolean = false) => css`
  color: ${isExpiringSoon ? getColor(theme, 'semantic.warning') : getColor(theme, 'text.secondary')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  margin-left: ${getSpacing(theme, 'sm')};
`;

/**
 * Security icon styles
 */
export const securityIconStyles = (theme: any) => css`
  width: 16px;
  height: 16px;
  margin-right: ${getSpacing(theme, 'xs')};
  color: ${getColor(theme, 'text.secondary')};
`;
