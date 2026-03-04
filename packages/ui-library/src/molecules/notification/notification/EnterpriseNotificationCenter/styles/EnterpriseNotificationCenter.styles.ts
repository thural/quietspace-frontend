/**
 * EnterpriseNotificationCenter Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for EnterpriseNotificationCenter component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

/**
 * Creates main notification center container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createEnterpriseNotificationCenterContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(theme, 'md')};
  max-width: 600px;
  margin: 0 auto;
  padding: ${getSpacing(theme, 'lg')};
  background-color: ${getColor(theme, 'background.primary')};
  border-radius: ${getRadius(theme, 'lg')};
  border: 1px solid ${getColor(theme, 'border.primary')};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all ${theme.animation?.duration?.fast || '0.2s'} ease;
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: ${theme.breakpoints?.md || '768px'}) {
    max-width: 100%;
    padding: ${getSpacing(theme, 'md')};
  }
`;

/**
 * Creates notification header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createNotificationHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: ${getSpacing(theme, 'md')};
  border-bottom: 1px solid ${getColor(theme, 'border.primary')};
`;

/**
 * Creates notification header title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header title styling
 */
export const createNotificationHeaderTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${getTypography(theme, 'fontSize.lg')};
  font-weight: ${getTypography(theme, 'fontWeight.semibold')};
  color: ${getColor(theme, 'text.primary')};
  margin: 0;
`;

/**
 * Creates notification badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} showBadge - Whether badge is shown
 * @returns {string} CSS string for badge styling
 */
export const createNotificationBadgeStyles = (theme: ThemeTokens, showBadge: boolean = false): string => css`
  display: ${showBadge ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  background-color: ${getColor(theme, 'error.primary')};
  color: ${getColor(theme, 'text.inverse')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
  border-radius: ${getRadius(theme, 'full')};
  min-width: 20px;
`;

/**
 * Creates notification list container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for list styling
 */
export const createNotificationListStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(theme, 'sm')};
  max-height: 400px;
  overflow-y: auto;
  padding-right: ${getSpacing(theme, 'sm')};
  
  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${getColor(theme, 'background.secondary')};
    border-radius: ${getRadius(theme, 'full')};
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${getColor(theme, 'border.primary')};
    border-radius: ${getRadius(theme, 'full')};
    
    &:hover {
      background: ${getColor(theme, 'border.secondary')};
    }
  }
`;

/**
 * Creates individual notification item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isRead - Whether notification is read
 * @param {string} type - Notification type
 * @returns {string} CSS string for item styling
 */
export const createNotificationItemStyles = (theme: ThemeTokens, isRead: boolean = false, type: string = 'info'): string => css`
  display: flex;
  gap: ${getSpacing(theme, 'md')};
  padding: ${getSpacing(theme, 'md')};
  background-color: ${isRead ? getColor(theme, 'background.secondary') : getColor(theme, 'background.primary')};
  border-radius: ${getRadius(theme, 'md')};
  border: 1px solid ${getColor(theme, 'border.primary')};
  cursor: pointer;
  transition: all ${theme.animation?.duration?.fast || '0.2s'} ease;
  opacity: ${isRead ? 0.7 : 1};
  
  &:hover {
    background-color: ${getColor(theme, 'background.secondary')};
    transform: translateX(2px);
  }
  
  ${type === 'error' && css`
    border-left: 4px solid ${getColor(theme, 'error.primary')};
  `}
  
  ${type === 'success' && css`
    border-left: 4px solid ${getColor(theme, 'success.primary')};
  `}
  
  ${type === 'warning' && css`
    border-left: 4px solid ${getColor(theme, 'warning.primary')};
  `}
`;

/**
 * Creates notification content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createNotificationContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(theme, 'xs')};
`;

/**
 * Creates notification title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createNotificationTitleStyles = (theme: ThemeTokens): string => css`
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  color: ${getColor(theme, 'text.primary')};
  margin: 0;
  line-height: 1.2;
`;

/**
 * Creates notification message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for message styling
 */
export const createNotificationMessageStyles = (theme: ThemeTokens): string => css`
  color: ${getColor(theme, 'text.secondary')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  line-height: 1.4;
  margin: 0;
`;

/**
 * Creates notification metadata styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metadata styling
 */
export const createNotificationMetadataStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'sm')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  color: ${getColor(theme, 'text.tertiary')};
`;

/**
 * Creates notification timestamp styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timestamp styling
 */
export const createNotificationTimestampStyles = (theme: ThemeTokens): string => css`
  margin-left: auto;
`;

/**
 * Creates notification avatar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar styling
 */
export const createNotificationAvatarStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`;

/**
 * Creates notification avatar placeholder styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar placeholder styling
 */
export const createNotificationAvatarPlaceholderStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${getColor(theme, 'primary')};
  color: ${getColor(theme, 'text.inverse')};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  flex-shrink: 0;
`;

/**
 * Creates notification actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createNotificationActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${getSpacing(theme, 'sm')};
  margin-top: ${getSpacing(theme, 'xs')};
`;

/**
 * Creates notification action button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isPrimary - Whether button is primary
 * @returns {string} CSS string for action button styling
 */
export const createNotificationActionStyles = (theme: ThemeTokens, isPrimary: boolean = false): string => css`
  padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
  border: 1px solid ${isPrimary ? getColor(theme, 'primary') : getColor(theme, 'border.primary')};
  border-radius: ${getRadius(theme, 'md')};
  background-color: ${isPrimary ? getColor(theme, 'primary') : 'transparent'};
  color: ${isPrimary ? getColor(theme, 'text.inverse') : getColor(theme, 'text.primary')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  cursor: pointer;
  transition: all ${theme.animation?.duration?.fast || '0.2s'} ease;
  
  &:hover {
    background-color: ${isPrimary ? getColor(theme, 'primary') : getColor(theme, 'background.secondary')};
    color: ${isPrimary ? getColor(theme, 'text.inverse') : getColor(theme, 'text.primary')};
  }
`;

/**
 * Creates empty state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state styling
 */
export const createEmptyStateStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${getSpacing(theme, 'xl')};
  color: ${getColor(theme, 'text.tertiary')};
  text-align: center;
`;

/**
 * Creates empty state icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state icon styling
 */
export const createEmptyStateIconStyles = (theme: ThemeTokens): string => css`
  font-size: 3rem;
  margin-bottom: ${getSpacing(theme, 'md')};
  opacity: 0.5;
`;

/**
 * Creates empty state text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state text styling
 */
export const createEmptyStateTextStyles = (theme: ThemeTokens): string => css`
  font-size: ${getTypography(theme, 'fontSize.md')};
  color: ${getColor(theme, 'text.secondary')};
`;

/**
 * Creates loading state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading state styling
 */
export const createLoadingStateStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${getSpacing(theme, 'xl')};
  color: ${getColor(theme, 'text.tertiary')};
`;

/**
 * Creates loading spinner styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading spinner styling
 */
export const createLoadingSpinnerStyles = (theme: ThemeTokens): string => css`
  width: 24px;
  height: 24px;
  border: 2px solid ${getColor(theme, 'border.primary')};
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: (360deg); }
  }
`;

/**
 * Creates responsive styles for mobile devices
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createEnterpriseNotificationCenterResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints?.md || '768px'}) {
    padding: ${getSpacing(theme, 'md')};
    
    .notification-header {
      flex-direction: column;
      gap: ${getSpacing(theme, 'sm')};
      align-items: flex-start;
    }
    
    .notification-item {
      padding: ${getSpacing(theme, 'sm')};
    }
    
    .notification-avatar,
    .notification-avatar-placeholder {
      width: 32px;
      height: 32px;
    }
  }
`;

// ============================================================================
// LEGACY EXPORTS - @deprecated for backward compatibility only
// ============================================================================

/**
 * @deprecated Use createEnterpriseNotificationCenterContainerStyles instead
 */
export const enterpriseNotificationCenterContainerStyles = createEnterpriseNotificationCenterContainerStyles;

/**
 * @deprecated Use createNotificationHeaderStyles instead
 */
export const notificationHeaderStyles = createNotificationHeaderStyles;

/**
 * @deprecated Use createNotificationHeaderTitleStyles instead
 */
export const notificationHeaderTitleStyles = createNotificationHeaderTitleStyles;

/**
 * @deprecated Use createNotificationBadgeStyles instead
 */
export const notificationBadgeStyles = createNotificationBadgeStyles;

/**
 * @deprecated Use createNotificationListStyles instead
 */
export const notificationListStyles = createNotificationListStyles;

/**
 * @deprecated Use createNotificationItemStyles instead
 */
export const notificationItemStyles = createNotificationItemStyles;

/**
 * @deprecated Use createNotificationContentStyles instead
 */
export const notificationContentStyles = createNotificationContentStyles;

/**
 * @deprecated Use createNotificationMessageStyles instead
 */
export const notificationMessageStyles = createNotificationMessageStyles;

/**
 * @deprecated Use createNotificationMetadataStyles instead
 */
export const notificationMetadataStyles = createNotificationMetadataStyles;

/**
 * @deprecated Use createNotificationTimestampStyles instead
 */
export const notificationTimestampStyles = createNotificationTimestampStyles;

/**
 * @deprecated Use createNotificationAvatarStyles instead
 */
export const notificationAvatarStyles = createNotificationAvatarStyles;

/**
 * @deprecated Use createNotificationAvatarPlaceholderStyles instead
 */
export const notificationAvatarPlaceholderStyles = createNotificationAvatarPlaceholderStyles;

/**
 * @deprecated Use createNotificationActionsStyles instead
 */
export const notificationActionsStyles = createNotificationActionsStyles;

/**
 * @deprecated Use createNotificationActionStyles instead
 */
export const notificationActionStyles = createNotificationActionStyles;

/**
 * @deprecated Use createEmptyStateStyles instead
 */
export const emptyStateStyles = createEmptyStateStyles;

/**
 * @deprecated Use createEmptyStateIconStyles instead
 */
export const emptyStateIconStyles = createEmptyStateIconStyles;

/**
 * @deprecated Use createEmptyStateTextStyles instead
 */
export const emptyStateTextStyles = createEmptyStateTextStyles;

/**
 * @deprecated Use createLoadingStateStyles instead
 */
export const loadingStateStyles = createLoadingStateStyles;

/**
 * @deprecated Use createLoadingSpinnerStyles instead
 */
export const loadingSpinnerStyles = createLoadingSpinnerStyles;

/**
 * @deprecated Use createEnterpriseNotificationCenterResponsiveStyles instead
 */
export const enterpriseNotificationCenterResponsiveStyles = createEnterpriseNotificationCenterResponsiveStyles;
