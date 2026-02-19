/**
 * MessageCard Component Styles - Enterprise Emotion CSS
 */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const createMessageCardContainerStyles = (theme: ThemeTokens, isOwn?: boolean, isDeleting?: boolean) => css`
  max-width: ${theme.spacing['3xl']};
  position: relative;
  display: flex;
  cursor: pointer;
  flex-flow: column nowrap;
  justify-content: center;
  box-shadow: ${theme.shadows.md};
  border-radius: ${theme.radius.md};
  background-color: ${isOwn ? theme.colors.brand[500] : theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  padding: ${theme.spacing.md};
  margin: ${theme.spacing.sm} 0;
  color: ${isOwn ? theme.colors.text.inverse : theme.colors.text.primary};
  transition: all 0.2s ease;
  opacity: ${isDeleting ? 0.5 : 1};

  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.sm};
  }

  &.own {
    align-self: flex-end;
    margin-left: auto;
  }

  &.other {
    align-self: flex-start;
    margin-right: auto;
  }

  &.deleting {
    animation: fadeOut 0.3s ease-out forwards;
  }

  @keyframes fadeOut {
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }

  .message-wrapper {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
  }

  .delete-button {
    position: absolute;
    width: 100%;
    right: 2.5rem;
    cursor: pointer;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    margin-bottom: ${theme.spacing.xs};
    background: none;
    border: none;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;

    &:hover {
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.brand[600]};
    }
  }
`;

export const createMessageSenderStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.xs};

  .sender-avatar {
    width: ${theme.spacing.sm};
    height: ${theme.spacing.sm};
    border-radius: ${theme.radius.full};
    object-fit: cover;
  }

  .sender-name {
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.secondary};
  }
`;

export const createMessageContentStyles = (theme: ThemeTokens) => css`
  .message-text {
    margin: 0;
    padding: 0;
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.normal};
    line-height: ${theme.typography.lineHeight.normal};
    word-wrap: break-word;

    p {
      margin: 0;
      padding: 0;
    }
  }
`;

export const createMessageMetadataStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.xs};

  .message-timestamp {
    font-size: ${theme.typography.fontSize.xs};
    color: ${theme.colors.text.secondary};
    opacity: 0.8;
  }

  .message-status {
    font-size: ${theme.typography.fontSize.xs};
    color: ${theme.colors.text.secondary};
    opacity: 0.8;
  }
`;

export const MessageCardStyles = {
  container: createMessageCardContainerStyles,
  sender: createMessageSenderStyles,
  content: createMessageContentStyles,
  metadata: createMessageMetadataStyles,
};

export default MessageCardStyles;
