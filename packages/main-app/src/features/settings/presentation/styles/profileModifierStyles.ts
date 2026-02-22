/**
 * Profile Modifier Component Styles - Enterprise Emotion CSS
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
 * Creates list item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for list item styling
 */
export const createListItemStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm} ${theme.spacing.md};
  }
`;

/**
 * Creates list item content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for list item content styling
 */
export const createListItemContentStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  flex: 1;
`;

/**
 * Creates list item text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for list item text styling
 */
export const createListItemTextStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates list item title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for list item title styling
 */
export const createListItemTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.md};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin: 0;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Creates list item description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for list item description styling
 */
export const createListItemDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin: 0;
  line-height: 1.4;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.xs};
  }
`;

/**
 * Creates list item action styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for list item action styling
 */
export const createListItemActionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates action button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant ('primary' | 'secondary' | 'danger')
 * @returns {string} CSS string for action button styling
 */
export const createActionButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'danger' = 'primary'): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  border: ${theme.border.sm} solid ${variant === 'danger' ? '#dc2626' : theme.colors.border};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  background-color: ${variant === 'primary' ? theme.colors.brand[500] : variant === 'danger' ? '#dc2626' : theme.colors.background.primary};
  color: ${variant === 'primary' || variant === 'danger' ? theme.colors.text.inverse : theme.colors.text.primary};
  
  &:hover {
    background-color: ${variant === 'primary' ? theme.colors.brand[600] : variant === 'danger' ? '#b91c1c' : theme.colors.background.secondary};
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  }
`;

/**
 * Creates profile photo container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for profile photo container styling
 */
export const createProfilePhotoContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border};
  overflow: hidden;
  position: relative;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    width: 60px;
    height: 60px;
  }
`;

/**
 * Creates profile photo styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for profile photo styling
 */
export const createProfilePhotoStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
`;

/**
 * Creates profile photo placeholder styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for profile photo placeholder styling
 */
export const createProfilePhotoPlaceholderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: ${theme.typography.fontSize.xl};
  color: ${theme.colors.text.secondary};
  background-color: ${theme.colors.background.tertiary};
`;

/**
 * Creates upload button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for upload button styling
 */
export const createUploadButtonStyles = (theme: ThemeTokens): string => css`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.brand[600]};
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  input[type="file"] {
    display: none;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createListItemStyles instead */
export const ListItem = 'legacy-list-item-style';

/** @deprecated Use createListItemContentStyles instead */
export const ListItemContent = 'legacy-list-item-content-style';

/** @deprecated Use createListItemTextStyles instead */
export const ListItemText = 'legacy-list-item-text-style';

/** @deprecated Use createListItemTitleStyles instead */
export const ListItemTitle = 'legacy-list-item-title-style';

/** @deprecated Use createListItemDescriptionStyles instead */
export const ListItemDescription = 'legacy-list-item-description-style';

/** @deprecated Use createListItemActionStyles instead */
export const ListItemAction = 'legacy-list-item-action-style';

/** @deprecated Use createActionButtonStyles instead */
export const ActionButton = 'legacy-action-button-style';

/** @deprecated Use createProfilePhotoContainerStyles instead */
export const ProfilePhotoContainer = 'legacy-profile-photo-container-style';

/** @deprecated Use createProfilePhotoStyles instead */
export const ProfilePhoto = 'legacy-profile-photo-style';

/** @deprecated Use createProfilePhotoPlaceholderStyles instead */
export const ProfilePhotoPlaceholder = 'legacy-profile-photo-placeholder-style';

/** @deprecated Use createUploadButtonStyles instead */
export const UploadButton = 'legacy-upload-button-style';

export const ProfileModifierStyles = {
  listItem: ListItem,
  listItemContent: ListItemContent,
  listItemText: ListItemText,
  listItemTitle: ListItemTitle,
  listItemDescription: ListItemDescription,
  listItemAction: ListItemAction,
  actionButton: ActionButton,
  profilePhotoContainer: ProfilePhotoContainer,
  profilePhoto: ProfilePhoto,
  profilePhotoPlaceholder: ProfilePhotoPlaceholder,
  uploadButton: UploadButton,
};

export default ProfileModifierStyles;