/**
 * NotificationCenter Styles - Enterprise styling with theme integration
 * 
 * Provides comprehensive styling for the NotificationCenter component with
 * theme-aware colors, spacing, and responsive design patterns.
 */

import { getSpacing, getColor, getTypography, getRadius, getBorderWidth, getTransition } from '../../utils';

/**
 * Main container styles
 */
export const container = {
  display: 'flex',
  flexDirection: 'column' as const,
  backgroundColor: (props: any) => getColor(props.theme, 'background.primary'),
  border: (props: any) => `${getBorderWidth(props.theme, 'sm')} solid ${getColor(props.theme, 'border.primary')}`,
  borderRadius: (props: any) => getRadius(props.theme, 'md'),
  boxShadow: (props: any) => `0 4px 12px ${getColor(props.theme, 'shadow.medium')}`,
  overflow: 'hidden',
  width: '100%',
  maxWidth: '400px',
  maxHeight: '600px',
  fontFamily: (props: any) => getTypography(props.theme, 'fontFamily.primary'),
};

/**
 * Loading state styles
 */
export const loading = {
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  justifyContent: 'center',
  padding: (props: any) => getSpacing(props.theme, 'xl'),
  color: (props: any) => getColor(props.theme, 'text.secondary'),
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.md'),
};

/**
 * Spinner animation styles
 */
export const spinner = {
  width: '24px',
  height: '24px',
  border: (props: any) => `${getBorderWidth(props.theme, 'md')} solid ${getColor(props.theme, 'border.primary')}`,
  borderTop: (props: any) => `${getBorderWidth(props.theme, 'md')} solid ${getColor(props.theme, 'brand.500')}`,
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  marginBottom: (props: any) => getSpacing(props.theme, 'sm'),
};

/**
 * Error state styles
 */
export const error = {
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  justifyContent: 'center',
  padding: (props: any) => getSpacing(props.theme, 'xl'),
  color: (props: any) => getColor(props.theme, 'error.main'),
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.md'),
  textAlign: 'center' as const,
};

/**
 * Retry button styles
 */
export const retryButton = {
  marginTop: (props: any) => getSpacing(props.theme, 'md'),
  padding: `${(props: any) => getSpacing(props.theme, 'sm')} ${(props: any) => getSpacing(props.theme, 'md')}`,
  backgroundColor: (props: any) => getColor(props.theme, 'brand.500'),
  color: (props: any) => getColor(props.theme, 'text.inverse'),
  border: 'none',
  borderRadius: (props: any) => getRadius(props.theme, 'sm'),
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.sm'),
  cursor: 'pointer',
  transition: (props: any) => getTransition(props.theme, 'fast'),
  '&:hover': {
    backgroundColor: (props: any) => getColor(props.theme, 'brand.600'),
  },
};

/**
 * Empty state styles
 */
export const emptyState = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: (props: any) => getSpacing(props.theme, 'xl'),
  color: (props: any) => getColor(props.theme, 'text.secondary'),
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.md'),
  textAlign: 'center' as const,
};

/**
 * Header styles
 */
export const header = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: `${(props: any) => getSpacing(props.theme, 'md')} ${(props: any) => getSpacing(props.theme, 'lg')}`,
  backgroundColor: (props: any) => getColor(props.theme, 'background.secondary'),
  borderBottom: (props: any) => `${getBorderWidth(props.theme, 'sm')} solid ${getColor(props.theme, 'border.primary')}`,
};

/**
 * Header left section styles
 */
export const headerLeft = {
  display: 'flex',
  alignItems: 'center',
  gap: (props: any) => getSpacing(props.theme, 'sm'),
};

/**
 * Header right section styles
 */
export const headerRight = {
  display: 'flex',
  alignItems: 'center',
  gap: (props: any) => getSpacing(props.theme, 'sm'),
};

/**
 * Title styles
 */
export const title = {
  margin: 0,
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.lg'),
  fontWeight: '600',
  color: (props: any) => getColor(props.theme, 'text.primary'),
};

/**
 * Badge styles
 */
export const badge = {
  backgroundColor: (props: any) => getColor(props.theme, 'brand.500'),
  color: (props: any) => getColor(props.theme, 'text.inverse'),
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.xs'),
  fontWeight: '600',
  padding: `2px 6px`,
  borderRadius: (props: any) => getRadius(props.theme, 'round'),
  minWidth: '20px',
  textAlign: 'center' as const,
};

/**
 * Button styles
 */
export const button = {
  backgroundColor: 'transparent',
  color: (props: any) => getColor(props.theme, 'text.secondary'),
  border: (props: any) => `${getBorderWidth(props.theme, 'sm')} solid ${getColor(props.theme, 'border.primary')}`,
  borderRadius: (props: any) => getRadius(props.theme, 'sm'),
  padding: `${(props: any) => getSpacing(props.theme, 'xs')} ${(props: any) => getSpacing(props.theme, 'sm')}`,
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.sm'),
  cursor: 'pointer',
  transition: (props: any) => getTransition(props.theme, 'fast'),
  '&:hover': {
    backgroundColor: (props: any) => getColor(props.theme, 'background.tertiary'),
    color: (props: any) => getColor(props.theme, 'text.primary'),
  },
};

/**
 * Dropdown styles
 */
export const dropdown = {
  position: 'absolute' as const,
  top: '100%',
  right: '0',
  backgroundColor: (props: any) => getColor(props.theme, 'background.primary'),
  border: (props: any) => `${getBorderWidth(props.theme, 'sm')} solid ${getColor(props.theme, 'border.primary')}`,
  borderRadius: (props: any) => getRadius(props.theme, 'md'),
  boxShadow: (props: any) => `0 4px 12px ${getColor(props.theme, 'shadow.medium')}`,
  padding: (props: any) => getSpacing(props.theme, 'sm'),
  minWidth: '200px',
  zIndex: 1000,
};

/**
 * Dropdown title styles
 */
export const dropdownTitle = {
  margin: `0 0 ${(props: any) => getSpacing(props.theme, 'sm')} 0`,
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.sm'),
  fontWeight: '600',
  color: (props: any) => getColor(props.theme, 'text.primary'),
};

/**
 * Dropdown button styles
 */
export const dropdownButton = {
  display: 'block',
  width: '100%',
  backgroundColor: 'transparent',
  color: (props: any) => getColor(props.theme, 'text.primary'),
  border: 'none',
  padding: `${(props: any) => getSpacing(props.theme, 'xs')} ${(props: any) => getSpacing(props.theme, 'sm')}`,
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.sm'),
  textAlign: 'left' as const,
  cursor: 'pointer',
  borderRadius: (props: any) => getRadius(props.theme, 'sm'),
  transition: (props: any) => getTransition(props.theme, 'fast'),
  '&:hover': {
    backgroundColor: (props: any) => getColor(props.theme, 'background.tertiary'),
  },
};

/**
 * Filters container styles
 */
export const filters = {
  display: 'flex',
  gap: (props: any) => getSpacing(props.theme, 'md'),
  padding: `${(props: any) => getSpacing(props.theme, 'md')} ${(props: any) => getSpacing(props.theme, 'lg')}`,
  backgroundColor: (props: any) => getColor(props.theme, 'background.secondary'),
  borderBottom: (props: any) => `${getBorderWidth(props.theme, 'sm')} solid ${getColor(props.theme, 'border.primary')}`,
};

/**
 * Filter group styles
 */
export const filterGroup = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: (props: any) => getSpacing(props.theme, 'xs'),
  flex: 1,
};

/**
 * Filter label styles
 */
export const filterLabel = {
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.xs'),
  fontWeight: '600',
  color: (props: any) => getColor(props.theme, 'text.secondary'),
  textTransform: 'uppercase' as const,
};

/**
 * Select styles
 */
export const select = {
  backgroundColor: (props: any) => getColor(props.theme, 'background.primary'),
  color: (props: any) => getColor(props.theme, 'text.primary'),
  border: (props: any) => `${getBorderWidth(props.theme, 'sm')} solid ${getColor(props.theme, 'border.primary')}`,
  borderRadius: (props: any) => getRadius(props.theme, 'sm'),
  padding: `${(props: any) => getSpacing(props.theme, 'xs')} ${(props: any) => getSpacing(props.theme, 'sm')}`,
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.sm'),
  cursor: 'pointer',
  transition: (props: any) => getTransition(props.theme, 'fast'),
  '&:focus': {
    outline: 'none',
    borderColor: (props: any) => getColor(props.theme, 'brand.500'),
    boxShadow: (props: any) => `0 0 0 2px ${getColor(props.theme, 'brand.100')}`,
  },
};

/**
 * Notifications list styles
 */
export const notificationsList = {
  flex: 1,
  overflowY: 'auto' as const,
  padding: (props: any) => getSpacing(props.theme, 'sm'),
};

/**
 * Notification item styles
 */
export const notificationItem = {
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  padding: (props: any) => getSpacing(props.theme, 'md'),
  backgroundColor: (props: any) => getColor(props.theme, 'background.primary'),
  borderBottom: (props: any) => `${getBorderWidth(props.theme, 'sm')} solid ${getColor(props.theme, 'border.primary')}`,
  transition: (props: any) => getTransition(props.theme, 'fast'),
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: (props: any) => getColor(props.theme, 'background.tertiary'),
  },
  '&:last-child': {
    borderBottom: 'none',
  },
};

/**
 * Notification content styles
 */
export const notificationContent = {
  flex: 1,
  marginRight: (props: any) => getSpacing(props.theme, 'sm'),
};

/**
 * Notification header styles
 */
export const notificationHeader = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: (props: any) => getSpacing(props.theme, 'xs'),
  gap: (props: any) => getSpacing(props.theme, 'sm'),
};

/**
 * Notification icon styles
 */
export const notificationIcon = {
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.md'),
  flexShrink: 0,
};

/**
 * Notification title styles
 */
export const notificationTitle = {
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.sm'),
  fontWeight: '600',
  color: (props: any) => getColor(props.theme, 'text.primary'),
  flex: 1,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap' as const,
};

/**
 * Notification time styles
 */
export const notificationTime = {
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.xs'),
  color: (props: any) => getColor(props.theme, 'text.secondary'),
  flexShrink: 0,
};

/**
 * Notification message styles
 */
export const notificationMessage = {
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.sm'),
  color: (props: any) => getColor(props.theme, 'text.secondary'),
  lineHeight: '1.4',
  marginBottom: (props: any) => getSpacing(props.theme, 'xs'),
};

/**
 * Action button styles
 */
export const actionButton = {
  backgroundColor: (props: any) => getColor(props.theme, 'brand.500'),
  color: (props: any) => getColor(props.theme, 'text.inverse'),
  border: 'none',
  borderRadius: (props: any) => getRadius(props.theme, 'sm'),
  padding: `${(props: any) => getSpacing(props.theme, 'xs')} ${(props: any) => getSpacing(props.theme, 'sm')}`,
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.xs'),
  cursor: 'pointer',
  transition: (props: any) => getTransition(props.theme, 'fast'),
  '&:hover': {
    backgroundColor: (props: any) => getColor(props.theme, 'brand.600'),
  },
};

/**
 * Delete button styles
 */
export const deleteButton = {
  backgroundColor: (props: any) => getColor(props.theme, 'error.main'),
  color: (props: any) => getColor(props.theme, 'text.inverse'),
  border: 'none',
  borderRadius: (props: any) => getRadius(props.theme, 'sm'),
  padding: `${(props: any) => getSpacing(props.theme, 'xs')} ${(props: any) => getSpacing(props.theme, 'sm')}`,
  fontSize: (props: any) => getTypography(props.theme, 'fontSize.xs'),
  cursor: 'pointer',
  transition: (props: any) => getTransition(props.theme, 'fast'),
  '&:hover': {
    backgroundColor: (props: any) => getColor(props.theme, 'error.dark'),
  },
};

/**
 * Notification actions styles
 */
export const notificationActions = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: (props: any) => getSpacing(props.theme, 'xs'),
  flexShrink: 0,
};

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
