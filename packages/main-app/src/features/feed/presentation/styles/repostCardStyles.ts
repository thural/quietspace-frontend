/**
 * Repost Card Component Styles - Enterprise Emotion CSS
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
 * Creates repost card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for repost card styling
 */
export const createRepostCardStyles = (theme: ThemeTokens): string => css`
  padding: 0;
  position: relative;
  align-items: center;
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  gap: ${theme.spacing.sm};
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: ${theme.spacing.xl};
    width: 2px;
    height: 100%;
    background-color: ${theme.colors.border.light};
  }
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates repost header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for repost header styling
 */
export const createRepostHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates repost icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for repost icon styling
 */
export const createRepostIconStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${theme.spacing.lg};
  height: ${theme.spacing.lg};
  border-radius: ${theme.radius.full};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.base};
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.primary};
    transform: scale(1.1);
  }
`;

/**
 * Creates username styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for username styling
 */
export const createUsernameStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    color: ${theme.colors.brand[500]};
    text-decoration: underline;
  }
`;

/**
 * Creates reply text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for reply text styling
 */
export const createReplyTextStyles = (theme: ThemeTokens): string => css`
  font-weight: ${theme.typography.fontWeight.light};
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.normal};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${theme.colors.background.primary};
    border-color: ${theme.colors.border.medium};
  }
`;

/**
 * Creates repost content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for repost content styling
 */
export const createRepostContentStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  margin: ${theme.spacing.sm};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates repost card container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for repost card container styling
 */
export const createRepostCardContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  padding-left: ${theme.spacing.xl};
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createRepostCardStyles instead */
export const RepostCard = 'legacy-repost-card-style';

/** @deprecated Use createRepostHeaderStyles instead */
export const RepostHeader = 'legacy-repost-header-style';

/** @deprecated Use createRepostIconStyles instead */
export const RepostIcon = 'legacy-repost-icon-style';

/** @deprecated Use createUsernameStyles instead */
export const Username = 'legacy-username-style';

/** @deprecated Use createReplyTextStyles instead */
export const ReplyText = 'legacy-reply-text-style';

/** @deprecated Use createRepostContentStyles instead */
export const RepostContent = 'legacy-repost-content-style';

/** @deprecated Use createRepostCardContainerStyles instead */
export const RepostCardContainer = 'legacy-repost-card-container-style';

export const RepostCardStyles = {
  repostCard: RepostCard,
  repostHeader: RepostHeader,
  repostIcon: RepostIcon,
  username: Username,
  replyText: ReplyText,
  repostContent: RepostContent,
  container: RepostCardContainer,
};

export default RepostCardStyles;
