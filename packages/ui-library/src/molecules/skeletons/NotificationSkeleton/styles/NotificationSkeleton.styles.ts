/**
 * Notification Skeleton Styles
 * 
 * Enterprise-grade styling for the NotificationSkeleton molecule with
 * theme integration and variant support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { NotificationSkeletonVariant } from '../interfaces';

/**
 * Create notification skeleton styles
 */
export const createNotificationSkeletonStyles = (
  theme: ThemeTokens,
  variant: NotificationSkeletonVariant = 'default'
) => ({
  container: css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing?.md || '16px'};
    padding: ${theme.spacing?.lg || '24px'};
  `,
  
  item: css`
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing?.sm || '8px'};
    padding: ${theme.spacing?.md || '16px'};
    border-radius: ${theme.radius?.md || '8px'};
    background: ${theme.colors?.background?.secondary || '#f8fafc'};
    transition: all 0.2s ease-in-out;
  `,
  
  avatar: css`
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: ${theme.radius?.full || '50%'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  content: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing?.xs || '4px'};
    min-width: 0;
  `,
  
  title: css`
    width: 60%;
    height: 16px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  message: css`
    width: 80%;
    height: 14px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  timestamp: css`
    width: 60px;
    height: 12px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
    opacity: 0.7;
  `,
  
  actions: css`
    display: flex;
    gap: ${theme.spacing?.xs || '4px'};
    margin-top: ${theme.spacing?.xs || '4px'};
  `,
  
  actionButton: css`
    width: 32px;
    height: 24px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  variants: {
    default: css`
      /* Default variant styles */
    `,
    
    compact: css`
      .notification-skeleton-item {
        padding: ${theme.spacing?.sm || '8px'};
        gap: ${theme.spacing?.xs || '4px'};
      }
      
      .notification-skeleton-avatar {
        width: 32px;
        height: 32px;
      }
      
      .notification-skeleton-title {
        width: 50%;
        height: 14px;
      }
      
      .notification-skeleton-message {
        width: 70%;
        height: 12px;
      }
    `,
    
    detailed: css`
      .notification-skeleton-item {
        padding: ${theme.spacing?.lg || '24px'};
        gap: ${theme.spacing?.md || '16px'};
      }
      
      .notification-skeleton-avatar {
        width: 48px;
        height: 48px;
      }
      
      .notification-skeleton-title {
        width: 70%;
        height: 18px;
      }
      
      .notification-skeleton-message {
        width: 90%;
        height: 16px;
      }
      
      .notification-skeleton-timestamp {
        width: 80px;
        height: 14px;
      }
    `
  }
});

/**
 * Get skeleton animation styles
 */
export const getSkeletonAnimationStyles = () => css`
  @keyframes skeleton-pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
    100% {
      opacity: 1;
    }
  }
  
  animation: skeleton-pulse 1.5s ease-in-out infinite;
`;
