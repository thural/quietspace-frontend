/**
 * MessageCard Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for MessageCard component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

/**
 * Creates main message card container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOwn - Whether message is from current user
 * @param {boolean} isDeleting - Whether message is being deleted
 * @returns {string} CSS string for container styling
 */
export const createMessageCardContainerStyles = (theme: ThemeTokens, isOwn: boolean = false, isDeleting: boolean = false): string => css`
  display: flex;
  flex-direction: column;
  margin-bottom: ${getSpacing(theme, 'md')};
  max-width: 70%;
  align-self: ${isOwn ? 'flex-end' : 'flex-start'};
  opacity: ${isDeleting ? 0.5 : 1};
  transition: all ${theme.animation?.duration?.fast || '0.2s'} ease;
  
  &:hover {
    transform: translateY(-1px);
  }
`;

/**
 * Creates message wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOwn - Whether message is from current user
 * @returns {string} CSS string for wrapper styling
 */
export const createMessageWrapperStyles = (theme: ThemeTokens, isOwn: boolean = false): string => css`
  background-color: ${isOwn ? getColor(theme, 'primary') : getColor(theme, 'background.secondary')};
  color: ${isOwn ? getColor(theme, 'text.inverse') : getColor(theme, 'text.primary')};
  padding: ${getSpacing(theme, 'md')};
  border-radius: ${getRadius(theme, 'lg')};
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  position: relative;
`;

/**
 * Creates sender information styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sender styling
 */
export const createMessageSenderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'sm')};
  margin-bottom: ${getSpacing(theme, 'sm')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  color: ${getColor(theme, 'text.secondary')};
`;

/**
 * Creates sender avatar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar styling
 */
export const createSenderAvatarStyles = (theme: ThemeTokens): string => css`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
`;

/**
 * Creates sender name styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for name styling
 */
export const createSenderNameStyles = (theme: ThemeTokens): string => css`
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
`;

/**
 * Creates message content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createMessageContentStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'sm')};
`;

/**
 * Creates message text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for text styling
 */
export const createMessageTextStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  line-height: 1.4;
  word-wrap: break-word;
  font-size: ${getTypography(theme, 'fontSize.md')};
`;

/**
 * Creates message metadata styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOwn - Whether message is from current user
 * @returns {string} CSS string for metadata styling
 */
export const createMessageMetadataStyles = (theme: ThemeTokens, isOwn: boolean = false): string => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'sm')};
  font-size: ${getTypography(theme, 'fontSize.sm')};
  color: ${isOwn ? getColor(theme, 'text.inverse') : getColor(theme, 'text.tertiary')};
  opacity: 0.8;
`;

/**
 * Creates message timestamp styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timestamp styling
 */
export const createMessageTimestampStyles = (theme: ThemeTokens): string => css`
  font-size: ${getTypography(theme, 'fontSize.sm')};
`;

/**
 * Creates message status styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for status styling
 */
export const createMessageStatusStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  font-size: 12px;
`;

/**
 * Creates delete button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for delete button styling
 */
export const createDeleteButtonStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: ${getColor(theme, 'error.primary')};
  color: white;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 10px;
  transition: all ${theme.animation?.duration?.fast || '0.2s'} ease;
  
  &:hover {
    background-color: ${getColor(theme, 'error.primary')};
    transform: scale(1.1);
  }
`;

/**
 * Creates compact variant styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for compact styling
 */
export const createCompactVariantStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'sm')};
  
  .message-wrapper {
    padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
  }
`;

/**
 * Creates detailed variant styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for detailed styling
 */
export const createDetailedVariantStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'lg')};
  
  .message-wrapper {
    padding: ${getSpacing(theme, 'lg')};
  }
`;

/**
 * Creates responsive styles for mobile devices
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createMessageCardResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints?.md || '768px'}) {
    max-width: 85%;
    margin-bottom: ${getSpacing(theme, 'sm')};
    
    .message-wrapper {
      padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
    }
  }
`;

// ============================================================================
// LEGACY EXPORTS - @deprecated for backward compatibility only
// ============================================================================

/**
 * @deprecated Use createMessageCardContainerStyles instead
 */
export const messageCardContainerStyles = createMessageCardContainerStyles;

/**
 * @deprecated Use createMessageWrapperStyles instead
 */
export const messageWrapperStyles = createMessageWrapperStyles;

/**
 * @deprecated Use createMessageSenderStyles instead
 */
export const messageSenderStyles = createMessageSenderStyles;

/**
 * @deprecated Use createSenderAvatarStyles instead
 */
export const senderAvatarStyles = createSenderAvatarStyles;

/**
 * @deprecated Use createSenderNameStyles instead
 */
export const senderNameStyles = createSenderNameStyles;

/**
 * @deprecated Use createMessageContentStyles instead
 */
export const messageContentStyles = createMessageContentStyles;

/**
 * @deprecated Use createMessageTextStyles instead
 */
export const messageTextStyles = createMessageTextStyles;

/**
 * @deprecated Use createMessageMetadataStyles instead
 */
export const messageMetadataStyles = createMessageMetadataStyles;

/**
 * @deprecated Use createMessageTimestampStyles instead
 */
export const messageTimestampStyles = createMessageTimestampStyles;

/**
 * @deprecated Use createMessageStatusStyles instead
 */
export const messageStatusStyles = createMessageStatusStyles;

/**
 * @deprecated Use createDeleteButtonStyles instead
 */
export const deleteButtonStyles = createDeleteButtonStyles;
