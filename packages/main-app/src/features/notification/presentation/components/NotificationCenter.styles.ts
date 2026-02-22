/**
 * Notification Center Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from CSSProperties objects to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container styles for notification center
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.sm};
  overflow: hidden;
  max-width: 400px;
  max-height: 600px;
  display: flex;
  flex-direction: column;
`;

/**
 * Creates header section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates header left section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header left styling
 */
export const createHeaderLeftStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates header right section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header right styling
 */
export const createHeaderRightStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates badge styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for badge styling
 */
export const createBadgeStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.semantic.error};
  color: ${theme.colors.text.inverse};
  border-radius: ${theme.radius.lg};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
`;

/**
 * Creates button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button styling
 */
export const createButtonStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Creates dropdown styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for dropdown styling
 */
export const createDropdownStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: 60px;
  right: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  box-shadow: ${theme.shadows.md};
  padding: ${theme.spacing.md};
  z-index: 1000;
  min-width: 200px;
`;

/**
 * Creates dropdown title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for dropdown title styling
 */
export const createDropdownTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.md} 0;
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates dropdown button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for dropdown button styling
 */
export const createDropdownButtonStyles = (theme: ThemeTokens): string => css`
  display: block;
  width: 100%;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  margin: ${theme.spacing.sm} 0;
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  text-align: left;
  cursor: pointer;
  font-size: ${theme.typography.fontSize.sm};
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.background.tertiary};
  }
`;

/**
 * Creates filters section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for filters styling
 */
export const createFiltersStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  gap: ${theme.spacing.md};
  flex-wrap: wrap;
`;

/**
 * Creates filter group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for filter group styling
 */
export const createFilterGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  min-width: 120px;
`;

/**
 * Creates filter label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for filter label styling
 */
export const createFilterLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates select styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for select styling
 */
export const createSelectStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  background-color: ${theme.colors.background.primary};
`;

/**
 * Creates loading styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading styling
 */
export const createLoadingStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing['3xl']};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
`;

/**
 * Creates spinner styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for spinner styling
 */
export const createSpinnerStyles = (theme: ThemeTokens): string => css`
  width: 24px;
  height: 24px;
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-top: ${theme.border.sm} solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates error styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.semantic.error};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  margin: ${theme.spacing.md};
  color: ${theme.colors.text.primary};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * Creates retry button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for retry button styling
 */
export const createRetryButtonStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.semantic.error};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
`;

/**
 * Creates empty state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state styling
 */
export const createEmptyStateStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing['3xl']};
  text-align: center;
  color: ${theme.colors.text.tertiary};
  font-size: ${theme.typography.fontSize.lg};
`;

/**
 * Creates notifications list styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notifications list styling
 */
export const createNotificationsListStyles = (): string => css`
  flex: 1;
  overflow-y: auto;
`;

/**
 * Creates notification item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification item styling
 */
export const createNotificationItemStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${theme.spacing.md};
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates notification content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification content styling
 */
export const createNotificationContentStyles = (): string => css`
  flex: 1;
  min-width: 0;
`;

/**
 * Creates notification header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification header styling
 */
export const createNotificationHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates notification icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification icon styling
 */
export const createNotificationIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  width: 20px;
  text-align: center;
`;

/**
 * Creates notification title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification title styling
 */
export const createNotificationTitleStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  line-height: 1.3;
`;

/**
 * Creates notification time styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification time styling
 */
export const createNotificationTimeStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.tertiary};
  white-space: nowrap;
`;

/**
 * Creates notification message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification message styling
 */
export const createNotificationMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  line-height: 1.4;
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates notification actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification actions styling
 */
export const createNotificationActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates action button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for action button styling
 */
export const createActionButtonStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Creates delete button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for delete button styling
 */
export const createDeleteButtonStyles = (theme: ThemeTokens): string => css`
  background-color: transparent;
  color: ${theme.colors.semantic.error};
  border: none;
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    color: ${theme.colors.semantic.error};
  }
`;

// Legacy export for backward compatibility
/** @deprecated Use createContainerStyles instead */
export const styles = {
  container: 'legacy-container-style',
  header: 'legacy-header-style',
  headerLeft: 'legacy-header-left-style',
  headerRight: 'legacy-header-right-style',
  title: 'legacy-title-style',
  badge: 'legacy-badge-style',
  button: 'legacy-button-style',
  dropdown: 'legacy-dropdown-style',
  dropdownTitle: 'legacy-dropdown-title-style',
  dropdownButton: 'legacy-dropdown-button-style',
  filters: 'legacy-filters-style',
  filterGroup: 'legacy-filter-group-style',
  filterLabel: 'legacy-filter-label-style',
  select: 'legacy-select-style',
  loading: 'legacy-loading-style',
  spinner: 'legacy-spinner-style',
  error: 'legacy-error-style',
  retryButton: 'legacy-retry-button-style',
  emptyState: 'legacy-empty-state-style',
  notificationsList: 'legacy-notifications-list-style',
  notificationItem: 'legacy-notification-item-style',
  notificationContent: 'legacy-notification-content-style',
  notificationHeader: 'legacy-notification-header-style',
  notificationIcon: 'legacy-notification-icon-style',
  notificationTitle: 'legacy-notification-title-style',
  notificationTime: 'legacy-notification-time-style',
  notificationMessage: 'legacy-notification-message-style',
  notificationActions: 'legacy-notification-actions-style',
  actionButton: 'legacy-action-button-style',
  deleteButton: 'legacy-delete-button-style'
};
