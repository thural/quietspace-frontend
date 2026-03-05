/**
 * Chat Skeleton Styles
 * 
 * Enterprise-grade styling for the ChatSkeleton molecule with
 * theme integration and variant support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ChatSkeletonVariant } from '../interfaces';

/**
 * Create chat skeleton styles
 */
export const createChatSkeletonStyles = (
  theme: ThemeTokens,
  variant: ChatSkeletonVariant = 'card'
) => ({
  container: css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing?.sm || '8px'};
    padding: ${theme.spacing?.md || '16px'};
  `,

  item: css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing?.sm || '8px'};
    padding: ${theme.spacing?.md || '16px'};
    border-radius: ${theme.radius?.md || '8px'};
    background: ${theme.colors?.background?.secondary || '#f8fafc'};
    transition: all 0.2s ease-in-out;
    cursor: pointer;
    
    &:hover {
      background: ${theme.colors?.background?.tertiary || '#f1f5f9'};
    }
  `,

  avatar: css`
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: ${theme.radius?.full || '50%'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
    position: relative;
  `,

  avatarSmall: css`
    width: 32px;
    height: 32px;
  `,

  avatarLarge: css`
    width: 48px;
    height: 48px;
  `,

  onlineStatus: css`
    position: absolute;
    bottom: 0;
    right: 0;
    width: 12px;
    height: 12px;
    border-radius: ${theme.radius?.full || '50%'};
    background: ${theme.colors?.success || '#10b981'};
    border: 2px solid ${theme.colors?.background?.secondary || '#f8fafc'};
  `,

  content: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing?.xs || '4px'};
    min-width: 0;
  `,

  header: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: ${theme.spacing?.sm || '8px'};
  `,

  name: css`
    width: 120px;
    height: 16px;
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

  lastMessage: css`
    width: 80%;
    height: 14px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,

  unreadBadge: css`
    position: absolute;
    top: -4px;
    right: -4px;
    width: 20px;
    height: 20px;
    border-radius: ${theme.radius?.full || '50%'};
    background: ${theme.colors?.brand?.['500'] || '#3b82f6'};
    border: 2px solid ${theme.colors?.background?.secondary || '#f8fafc'};
  `,

  variants: {
    card: css`
      .chat-skeleton-item {
        padding: ${theme.spacing?.md || '16px'};
        border: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
      }
      
      .chat-skeleton-avatar {
        width: 40px;
        height: 40px;
      }
      
      .chat-skeleton-name {
        width: 120px;
        height: 16px;
      }
      
      .chat-skeleton-last-message {
        width: 80%;
        height: 14px;
      }
    `,

    sidebar: css`
      .chat-skeleton-item {
        padding: ${theme.spacing?.sm || '8px'};
        gap: ${theme.spacing?.sm || '8px'};
        border: none;
        border-bottom: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
        border-radius: 0;
      }
      
      .chat-skeleton-avatar {
        width: 32px;
        height: 32px;
      }
      
      .chat-skeleton-name {
        width: 100px;
        height: 14px;
      }
      
      .chat-skeleton-last-message {
        width: 70%;
        height: 12px;
      }
      
      .chat-skeleton-timestamp {
        display: none;
      }
    `,

    message: css`
      .chat-skeleton-container {
        gap: ${theme.spacing?.md || '16px'};
      }
      
      .chat-skeleton-item {
        padding: ${theme.spacing?.lg || '24px'};
        flex-direction: column;
        align-items: flex-start;
        gap: ${theme.spacing?.md || '16px'};
      }
      
      .chat-skeleton-avatar {
        width: 48px;
        height: 48px;
      }
      
      .chat-skeleton-name {
        width: 140px;
        height: 18px;
      }
      
      .chat-skeleton-last-message {
        width: 90%;
        height: 16px;
      }
      
      .chat-skeleton-unread-badge {
        display: none;
      }
    `
  }
});

/**
 * Get skeleton animation styles
 */
export const getChatSkeletonAnimationStyles = () => css`
  @keyframes chat-skeleton-pulse {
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
  
  animation: chat-skeleton-pulse 1.5s ease-in-out infinite;
`;
