/**
 * User List Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates user list container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user list container styling
 */
export const createUserListContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates user list item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user list item styling
 */
export const createUserListItemStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.background.tertiary};
  }
  
  &:last-child {
    border-bottom: none;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs};
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates user list result container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user list result container styling
 */
export const createUserListResultContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: 100%;
  overflow-y: auto;
  
  // Custom scrollbar styling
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
 * Creates user list avatar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Avatar size
 * @returns {string} CSS string for user list avatar styling
 */
export const createUserListAvatarStyles = (theme: ThemeTokens, size: string = '40px'): string => css`
  width: ${size};
  height: ${size};
  border-radius: 50%;
  background: ${theme.colors.background.tertiary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  flex-shrink: 0;
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    width: ${size === '40px' ? '32px' : size};
    height: ${size === '40px' ? '32px' : size};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Creates user list info styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user list info styling
 */
export const createUserListInfoStyles = (_theme: ThemeTokens): string => css`
  flex: 1;
  min-width: 0;
`;

/**
 * Creates user list username styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user list username styling
 */
export const createUserListUsernameStyles = (theme: ThemeTokens): string => css`
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
  
  // Truncate long usernames
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

/**
 * Creates user list bio styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user list bio styling
 */
export const createUserListBioStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  
  // Truncate long bios
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.xs};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createUserListContainerStyles instead */
export const UserListContainer = 'legacy-user-list-container-style';

/** @deprecated Use createUserListItemStyles instead */
export const UserListItem = 'legacy-user-list-item-style';

/** @deprecated Use createUserListResultContainerStyles instead */
export const UserListResultContainer = 'legacy-user-list-result-container-style';

/** @deprecated Use createUserListAvatarStyles instead */
export const UserListAvatar = 'legacy-user-list-avatar-style';

/** @deprecated Use createUserListInfoStyles instead */
export const UserListInfo = 'legacy-user-list-info-style';

/** @deprecated Use createUserListUsernameStyles instead */
export const UserListUsername = 'legacy-user-list-username-style';

/** @deprecated Use createUserListBioStyles instead */
export const UserListBio = 'legacy-user-list-bio-style';
