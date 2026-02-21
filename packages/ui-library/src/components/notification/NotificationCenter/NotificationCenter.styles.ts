/** @jsxImportSource @emotion/css */

/**
 * NotificationCenter Styles - Enterprise styling with theme integration
 * 
 * Provides comprehensive styling for the NotificationCenter component with
 * theme-aware colors, spacing, and responsive design patterns.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Main container styles
 */
export const container = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  box-shadow: ${theme.shadows.md};
  overflow: hidden;
  width: 100%;
  max-width: 400px;
  max-height: 600px;
  font-family: ${theme.typography.fontFamily.sans[0]};
`;

/**
 * Loading state styles
 */
export const loading = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.base};
`;

/**
 * Spinner animation styles
 */
export const spinner = (theme: ThemeTokens) => css`
  width: 24px;
  height: 24px;
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-top: ${theme.border.sm} solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Error state styles
 */
export const error = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.base};
  text-align: center;
`;

/**
 * Retry button styles
 */
export const retryButton = (theme: ThemeTokens) => css`
  margin-top: ${theme.spacing.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Empty state styles
 */
export const emptyState = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.base};
  text-align: center;
`;

/**
 * Header styles
 */
export const header = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  background-color: ${theme.colors.background.secondary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Header left section styles
 */
export const headerLeft = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Header right section styles
 */
export const headerRight = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Title styles
 */
export const title = (theme: ThemeTokens) => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Badge styles
 */
export const badge = (theme: ThemeTokens) => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: 600;
  padding: 2px 6px;
  border-radius: ${theme.radius.round};
  min-width: 20px;
  text-align: center;
`;

/**
 * Button styles
 */
export const button = (theme: ThemeTokens) => css`
  background-color: transparent;
  color: ${theme.colors.text.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  &:hover {
    background-color: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.primary};
  }
`;

/**
 * Dropdown styles
 */
export const dropdown = (theme: ThemeTokens) => css`
  position: absolute;
  top: 100%;
  right: 0;
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  box-shadow: ${theme.shadows.md};
  padding: ${theme.spacing.sm};
  min-width: 200px;
  z-index: 1000;
`;

/**
 * Dropdown title styles
 */
export const dropdownTitle = (theme: ThemeTokens) => css`
  margin: 0 0 ${theme.spacing.sm} 0;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Dropdown button styles
 */
export const dropdownButton = (theme: ThemeTokens) => css`
  display: block;
  width: 100%;
  background-color: transparent;
  color: ${theme.colors.text.primary};
  border: none;
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  text-align: left;
  cursor: pointer;
  border-radius: ${theme.radius.sm};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  &:hover {
    background-color: ${theme.colors.background.tertiary};
  }
`;

/**
 * Filters container styles
 */
export const filters = (theme: ThemeTokens) => css`
  display: flex;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  background-color: ${theme.colors.background.secondary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Filter group styles
 */
export const filterGroup = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  flex: 1;
`;

/**
 * Filter label styles
 */
export const filterLabel = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.xs};
  font-weight: 600;
  color: ${theme.colors.text.secondary};
  text-transform: uppercase;
`;

/**
 * Select styles
 */
export const select = (theme: ThemeTokens) => css`
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
  }
`;

/**
 * Notifications list styles
 */
export const notificationsList = (theme: ThemeTokens) => css`
  flex: 1;
  overflow-y: auto;
  padding: ${theme.spacing.sm};
`;

/**
 * Notification item styles
 */
export const notificationItem = (theme: ThemeTokens) => css`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: pointer;
  &:hover {
    background-color: ${theme.colors.background.tertiary};
  }
  &:last-child {
    border-bottom: none;
  }
`;

/**
 * Notification content styles
 */
export const notificationContent = (theme: ThemeTokens) => css`
  flex: 1;
  margin-right: ${theme.spacing.sm};
`;

/**
 * Notification header styles
 */
export const notificationHeader = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  margin-bottom: ${theme.spacing.xs};
  gap: ${theme.spacing.sm};
`;

/**
 * Notification icon styles
 */
export const notificationIcon = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.base};
  flex-shrink: 0;
`;

/**
 * Notification title styles
 */
export const notificationTitle = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 600;
  color: ${theme.colors.text.primary};
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

/**
 * Notification time styles
 */
export const notificationTime = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
  flex-shrink: 0;
`;

/**
 * Notification message styles
 */
export const notificationMessage = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  line-height: 1.4;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Action button styles
 */
export const actionButton = (theme: ThemeTokens) => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.xs};
  cursor: pointer;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Delete button styles
 */
export const deleteButton = (theme: ThemeTokens) => css`
  background-color: ${theme.colors.semantic.error};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.xs};
  cursor: pointer;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  &:hover {
    background-color: ${theme.colors.semantic.error};
    opacity: 0.9;
  }
`;

/**
 * Notification actions styles
 */
export const notificationActions = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  flex-shrink: 0;
`;

/**
 * Export all styles as a single object for easy import
 */
export const styles = {
  container,
  loading,
  spinner,
  error,
  retryButton,
  emptyState,
  header,
  headerLeft,
  headerRight,
  title,
  badge,
  button,
  dropdown,
  dropdownTitle,
  dropdownButton,
  filters,
  filterGroup,
  filterLabel,
  select,
  notificationsList,
  notificationItem,
  notificationContent,
  notificationHeader,
  notificationIcon,
  notificationTitle,
  notificationTime,
  notificationMessage,
  actionButton,
  deleteButton,
  notificationActions,
};

/**
 * Default export for backward compatibility
 */
export default styles;
