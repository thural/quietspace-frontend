/**
 * MessageCard Component Styles - Enterprise Emotion CSS
 * 
 * Enterprise-grade message card styling using Emotion CSS with
 * theme integration, responsive design, and comprehensive variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * MessageCard component variants
 */
type MessageCardVariant = 'sent' | 'received' | 'system' | 'error';

/**
 * MessageCard component sizes
 */
type MessageCardSize = 'sm' | 'md' | 'lg';

/**
 * MessageCard interaction states
 */
interface MessageCardInteractionProps {
  isOwn?: boolean;
  isDeleting?: boolean;
  isRead?: boolean;
  hasError?: boolean;
}

// Helper functions
const getBackgroundColor = (theme: ThemeTokens, variant: MessageCardVariant): string => {
  switch (variant) {
    case 'sent': return theme.colors.background.secondary;
    case 'system': return theme.colors.background.tertiary;
    case 'error': return theme.colors.semantic.error + '20';
    default: return theme.colors.background.primary;
  }
};

const getBorderColor = (theme: ThemeTokens, variant: MessageCardVariant): string => {
  switch (variant) {
    case 'error': return theme.colors.semantic.error;
    case 'system': return theme.colors.border.light;
    default: return theme.colors.border.medium;
  }
};

/**
 * Creates message card container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MessageCardVariant} variant - Style variant for message card
 * @param {MessageCardSize} size - Size variant for message card
 * @param {MessageCardInteractionProps} interactions - Interaction states
 * @returns {string} CSS string for styling
 */
export const createMessageCardContainerStyles = (
  theme: ThemeTokens,
  variant: MessageCardVariant = 'received',
  size: MessageCardSize = 'md',
  interactions: MessageCardInteractionProps = {}
): string => css`
  max-width: ${(() => {
    switch (size) {
      case 'sm': return theme.spacing.xl;
      case 'lg': return theme.spacing['4xl'];
      default: return theme.spacing['3xl'];
    }
  })()};
  position: relative;
  display: flex;
  cursor: pointer;
  flex-flow: column nowrap;
  justify-content: center;
  box-shadow: ${theme.shadows.md};
  border-radius: ${theme.radius.md};
  background-color: ${getBackgroundColor(theme, variant)};
  border: ${theme.border.sm} solid ${getBorderColor(theme, variant)};
  padding: ${theme.spacing.md};
  margin: ${theme.spacing.sm} 0;
  color: ${interactions.isOwn ? theme.colors.text.inverse : theme.colors.text.primary};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  opacity: ${interactions.isDeleting ? '0.5' : '1'};

  ${!interactions.isRead ? css`
    font-weight: ${theme.typography.fontWeight.semibold};
  ` : ''
  }

  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.lg};
  }

  ${interactions.isDeleting ? css`
    animation: fadeOut 0.3s ease-out forwards;
  ` : ''
  }

  ${interactions.isOwn ? css`
    align-self: flex-end;
    margin-left: auto;
  ` : css`
    align-self: flex-start;
    margin-right: auto;
  `}

  @keyframes fadeOut {
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }
`;

/**
 * Creates message sender styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MessageCardSize} size - Size variant for sender
 * @returns {string} CSS string for styling
 */
export const createMessageSenderStyles = (
  theme: ThemeTokens,
  size: MessageCardSize = 'md'
): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.xs};

  .sender-avatar {
    width: ${(() => {
    switch (size) {
      case 'sm': return theme.spacing.sm;
      case 'lg': return theme.spacing.lg;
      default: return theme.spacing.md;
    }
  })()};
    height: ${(() => {
    switch (size) {
      case 'sm': return theme.spacing.sm;
      case 'lg': return theme.spacing.lg;
      default: return theme.spacing.md;
    }
  })()};
    border-radius: ${theme.radius.full};
    object-fit: cover;
    border: ${theme.border.xs} solid ${theme.colors.border.light};
  }

  .sender-name {
    font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.base;
      default: return theme.typography.fontSize.sm;
    }
  })()};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * Creates message content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MessageCardSize} size - Size variant for content
 * @returns {string} CSS string for styling
 */
export const createMessageContentStyles = (
  theme: ThemeTokens,
  size: MessageCardSize = 'md'
): string => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};

  .message-text {
    margin: 0;
    padding: 0;
    font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.sm;
      case 'lg': return theme.typography.fontSize.lg;
      default: return theme.typography.fontSize.base;
    }
  })()};
    font-weight: ${theme.typography.fontWeight.normal};
    line-height: ${theme.typography.lineHeight.normal};
    word-wrap: break-word;

    p {
      margin: 0;
      padding: 0;
    }
  }
`;

/**
 * Creates message metadata styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MessageCardSize} size - Size variant for metadata
 * @returns {string} CSS string for styling
 */
export const createMessageMetadataStyles = (
  theme: ThemeTokens,
  size: MessageCardSize = 'md'
): string => css`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.xs};

  .message-timestamp {
    font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.sm;
      default: return theme.typography.fontSize.xs;
    }
  })()};
    color: ${theme.colors.text.secondary};
    opacity: 0.8;
  }

  .message-status {
    font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.sm;
      default: return theme.typography.fontSize.xs;
    }
  })()};
    color: ${theme.colors.text.secondary};
    opacity: 0.8;
  }
`;

/**
 * Creates delete button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMessageDeleteButtonStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  width: 100%;
  right: ${theme.spacing.sm};
  cursor: pointer;
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.normal};
  margin-bottom: ${theme.spacing.xs};
  background: none;
  border: none;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.brand[600]};
  }
`;

/**
 * Creates comprehensive message card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} props - Message card properties
 * @returns {string} CSS string for styling
 */
export const createMessageCardStyles = (
  theme: ThemeTokens,
  props: {
    variant?: MessageCardVariant;
    size?: MessageCardSize;
    isOwn?: boolean;
    isDeleting?: boolean;
    isRead?: boolean;
    hasError?: boolean;
  } = {}
): string => {
  const {
    variant = 'received',
    size = 'md',
    isOwn = false,
    isDeleting = false,
    isRead = true,
    hasError = false
  } = props;

  return css`
    ${createMessageCardContainerStyles(theme, variant, size, { isOwn, isDeleting, isRead, hasError })}
    ${createMessageSenderStyles(theme, size)}
    ${createMessageContentStyles(theme, size)}
    ${createMessageMetadataStyles(theme, size)}
    ${!isOwn ? createMessageDeleteButtonStyles(theme) : ''}
    ${isOwn ? `
      margin-left: ${theme.spacing.md};
      border-bottom-left-radius: 0;
    ` : `
      margin-right: ${theme.spacing.md};
      border-bottom-right-radius: 0;
    `}

    ${hasError ? `
      border-color: ${theme.colors.semantic.error};
    ` : ''}
  `;
};

// Legacy exports for backward compatibility
/**
 * @deprecated Use createMessageCardContainerStyles instead
 */
export const MessageCardStyles = {
  container: createMessageCardContainerStyles,
  sender: createMessageSenderStyles,
  content: createMessageContentStyles,
  metadata: createMessageMetadataStyles,
};

export default MessageCardStyles;
