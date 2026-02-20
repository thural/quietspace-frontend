/**
 * NotificationItem Component Styles
 * 
 * Enterprise Emotion CSS styles for the NotificationItem component with
 * comprehensive theme integration and responsive design.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates notification item container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Notification item configuration options
 * @param {'default' | 'compact' | 'detailed'} options.variant - Notification variant
 * @param {boolean} options.unread - Whether notification is unread
 * @returns {string} CSS string for notification item container styling
 */
export const createNotificationItemContainerStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'compact' | 'detailed';
    unread?: boolean;
  } = {}
): string => {
  const { variant = 'default', unread = false } = options;

  const variantStyles = {
    default: css`
      padding: ${theme.spacing.md};
      border: ${theme.border.sm} solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.sm || '4px'};
      background-color: ${theme.colors.background.primary};
      margin-bottom: ${theme.spacing.sm};
      cursor: pointer;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      &:hover {
        background-color: ${theme.colors.background.secondary};
        border-color: ${theme.colors.border.dark};
        box-shadow: ${theme.shadows.sm};
      }
    `,
    compact: css`
      padding: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
    `,
    detailed: css`
      padding: ${theme.spacing.lg};
      border-radius: ${theme.radius.lg};
    `
  };

  return css`
    display: flex;
    align-items: flex-start;
    ${variantStyles[variant]}
    
    ${unread && css`
      background-color: ${theme.colors.brand?.[50] || '#f0f7ff'};
      border-color: ${theme.colors.brand?.[500] || '#3b82f6'};
      border-left: ${theme.border.md} solid ${theme.colors.brand?.[500] || '#3b82f6'};
    `}
    
    .notification-icon {
      flex-shrink: 0;
      width: ${theme.spacing.xl};
      height: ${theme.spacing.xl};
      margin-right: ${theme.spacing.md};
      border-radius: ${theme.radius.full};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.semibold};
      
      &.info { background-color: #dbeafe; color: #1e40af; }
      &.success { background-color: #d1fae5; color: #065f46; }
      &.warning { background-color: #fef3c7; color: #92400e; }
      &.error { background-color: #fee2e2; color: #dc2626; }
      &.follow { background-color: #dbeafe; color: #1e40af; }
      &.mention { background-color: #fef3c7; color: #92400e; }
      &.comment { background-color: #dbeafe; color: #1e40af; }
      &.like { background-color: #fee2e2; color: #dc2626; }
    }
    
    .notification-content {
      flex: 1;
      min-width: 0;
    }
    
    .notification - header {
              display: flex;
              justify - content: space - between;
              align - items: flex - start;
              margin - bottom: ${theme.spacing.xs};
            }
    
    .notification - title {
              font - weight: ${theme.typography.fontWeight.semibold};
              color: ${theme.colors.text.primary};
              margin: 0;
            }
    
    .notification - timestamp {
              font - size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
              white - space: nowrap;
              margin - left: ${theme.spacing.xs};
            }
    
    .notification - message {
              color: ${theme.colors.text.secondary};
              font - size: ${theme.typography.fontSize.base};
              line - height: 1.4;
              margin - bottom: ${theme.spacing.xs};
            }
    
    .notification - author {
              display: flex;
              align - items: center;
              margin - bottom: ${theme.spacing.xs};
      
      .author - avatar {
                width: ${theme.spacing.lg};
                height: ${theme.spacing.lg};
                border - radius: ${theme.radius.full};
                margin - right: ${theme.spacing.xs};
              }
      
      .author - name {
                font - weight: ${theme.typography.fontWeight.medium};
                color: ${theme.colors.text.primary};
                font - size: ${theme.typography.fontSize.base};
              }
            }
    
    .notification - actions {
              display: flex;
              gap: ${theme.spacing.xs};
              margin - top: ${theme.spacing.sm};
      
      .action - button {
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                border: ${theme.border.sm} solid ${theme.colors.border.medium};
                border - radius: ${theme.radius.sm};
                background - color: ${theme.colors.background.primary};
                color: ${theme.colors.text.primary};
                font - size: ${theme.typography.fontSize.sm};
                cursor: pointer;
                transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        
        &:hover {
                  background - color: ${theme.colors.background.secondary};
                  border - color: ${theme.colors.border.dark};
                }
        
        &.primary {
                  background - color: ${theme.colors.brand?.[500] || '#3b82f6'};
                  color: ${theme.colors.text.inverse};
                  border - color: ${theme.colors.brand?.[500] || '#3b82f6'};
          
          &:hover {
                    background - color: ${theme.colors.brand?.[600] || '#2563eb'};
                  }
                }
        
        &.danger {
                  background - color: ${theme.colors.error?.[500] || '#ef4444'};
                  color: ${theme.colors.text.inverse};
                  border - color: ${theme.colors.error?.[500] || '#ef4444'};
          
          &:hover {
                    background - color: ${theme.colors.error?.[600] || '#dc2626'};
                  }
                }
              }
            }
    
    .notification - metadata {
              margin - top: ${theme.spacing.xs};
              padding - top: ${theme.spacing.xs};
              border - top: ${theme.border.sm} solid ${theme.colors.border.light};
              font - size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
            }
            `;
};

// Legacy exports for backward compatibility
/** @deprecated Use createNotificationItemContainerStyles instead */
export const notificationItemContainerStyles = createNotificationItemContainerStyles;
