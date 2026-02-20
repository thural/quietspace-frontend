/**
 * PostCard Component Styles - Enterprise Emotion CSS
 * 
 * Enterprise-grade post card styling using Emotion CSS with
 * theme integration, responsive design, and comprehensive variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * PostCard component variants
 */
type PostCardVariant = 'default' | 'featured' | 'compact' | 'detailed';

/**
 * PostCard component sizes
 */
type PostCardSize = 'sm' | 'md' | 'lg';

/**
 * PostCard interaction states
 */
interface PostCardInteractionProps {
  clickable?: boolean;
  hovered?: boolean;
  liked?: boolean;
  bookmarked?: boolean;
}

/**
 * Creates base post card container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {PostCardVariant} variant - Style variant for the post card
 * @param {PostCardSize} size - Size variant for the post card
 * @param {PostCardInteractionProps} interactions - Interaction states
 * @returns {string} CSS string for styling
 */
export const createPostCardContainerStyles = (
  theme: ThemeTokens,
  variant: PostCardVariant = 'default',
  size: PostCardSize = 'md',
  interactions: PostCardInteractionProps = {}
): string => css`
  padding: 0;
  position: relative;
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: ${interactions.clickable ? 'pointer' : 'default'};
  box-shadow: ${(() => {
    switch (variant) {
      case 'featured': return theme.shadows.md;
      case 'compact': return theme.shadows.sm;
      default: return theme.shadows.sm;
    }
  })()};

  ${interactions.hovered ? css`
    transform: translateY(-2px);
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.md};
  ` : ''}

  ${(() => {
    switch (size) {
      case 'sm':
        return css`
          padding: ${theme.spacing.sm};
          margin: ${theme.spacing.sm} 0;
        `;
      case 'lg':
        return css`
          padding: ${theme.spacing.lg};
          margin: ${theme.spacing.lg} 0;
        `;
      default:
        return css`
          padding: ${theme.spacing.md};
          margin: ${theme.spacing.md} 0;
        `;
    }
  })()}

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.sm};
    margin: ${theme.spacing.sm} 0;
  }
`;

/**
 * Creates post card badge styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} type - Badge type (new, trending, pinned, etc.)
 * @returns {string} CSS string for styling
 */
export const createPostCardBadgeStyles = (
  theme: ThemeTokens,
  type: string = 'new'
): string => css`
  position: absolute;
  left: ${theme.spacing.sm};
  bottom: ${theme.spacing.lg};
  min-width: ${theme.spacing.sm};
  height: ${theme.spacing.sm};
  border-radius: ${theme.radius.full};
  background-color: ${(() => {
    switch (type) {
      case 'trending': return theme.colors.semantic.warning;
      case 'pinned': return theme.colors.semantic.info;
      case 'featured': return theme.colors.semantic.success;
      default: return theme.colors.brand[500];
    }
  })()};
  color: ${theme.colors.text.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  box-shadow: ${theme.shadows.sm};
  z-index: 10;

  .badge-content {
    background-color: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    border-radius: ${theme.radius.sm};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: ${theme.spacing.xl};
  }
`;

/**
 * Creates post card header styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} compact - Whether to use compact layout
 * @returns {string} CSS string for styling
 */
export const createPostCardHeaderStyles = (
  theme: ThemeTokens,
  compact: boolean = false
): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${compact ? theme.spacing.xs : theme.spacing.sm};
  padding: 0 ${compact ? theme.spacing.sm : theme.spacing.md};

  .author-info {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .author-avatar {
    width: ${compact ? theme.spacing.md : theme.spacing.lg};
    height: ${compact ? theme.spacing.md : theme.spacing.lg};
    border-radius: ${theme.radius.full};
    object-fit: cover;
    border: ${theme.border.xs} solid ${theme.colors.border.light};
  }

  .author-name {
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
    font-size: ${compact ? theme.typography.fontSize.sm : theme.typography.fontSize.base};
  }

  .post-timestamp {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * Creates post card title styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} clickable - Whether title is clickable
 * @returns {string} CSS string for styling
 */
export const createPostCardTitleStyles = (
  theme: ThemeTokens,
  clickable: boolean = false
): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: ${theme.typography.lineHeight.tight};
  cursor: ${clickable ? 'pointer' : 'default'};
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  ${clickable ? css`
    &:hover {
      color: ${theme.colors.brand[500]};
    }
  ` : ''}
`;

/**
 * Creates post card content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasMedia - Whether content includes media
 * @returns {string} CSS string for styling
 */
export const createPostCardContentStyles = (
  theme: ThemeTokens,
  hasMedia: boolean = false
): string => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  margin-bottom: ${theme.spacing.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.sm};
  }

  .post-body {
    color: ${theme.colors.text.primary};
    line-height: ${theme.typography.lineHeight.normal};
    margin-bottom: ${theme.spacing.sm};

    p {
      margin: 0 0 ${theme.spacing.sm} 0;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  ${hasMedia ? css`
    .post-media {
      margin-bottom: ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
      overflow: hidden;
      
      img, video {
        width: 100%;
        height: auto;
        object-fit: cover;
      }
    }
  ` : ''}
`;

/**
 * Creates post card footer styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {PostCardInteractionProps} interactions - Interaction states
 * @returns {string} CSS string for styling
 */
export const createPostCardFooterStyles = (
  theme: ThemeTokens,
  interactions: PostCardInteractionProps = {}
): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};

  .post-actions {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .action-button {
    background: none;
    border: none;
    cursor: pointer;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};

    &:hover {
      color: ${theme.colors.brand[500]};
      background-color: ${theme.colors.background.tertiary};
    }

    &:active {
      transform: scale(0.95);
    }

    ${interactions.liked ? css`
      color: ${theme.colors.semantic.error};
    ` : ''}

    ${interactions.bookmarked ? css`
      color: ${theme.colors.semantic.warning};
    ` : ''}
  }
`;

/**
 * Creates comprehensive post card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} props - Post card properties
 * @returns {string} CSS string for styling
 */
export const createPostCardStyles = (
  theme: ThemeTokens,
  props: {
    variant?: PostCardVariant;
    size?: PostCardSize;
    clickable?: boolean;
    hasMedia?: boolean;
    badgeType?: string;
    compact?: boolean;
    interactions?: PostCardInteractionProps;
  } = {}
): string => {
  const {
    variant = 'default',
    size = 'md',
    clickable = false,
    hasMedia = false,
    badgeType,
    compact = false,
    interactions = {}
  } = props;

  return css`
    ${createPostCardContainerStyles(theme, variant, size, { clickable, ...interactions })}
    ${badgeType ? createPostCardBadgeStyles(theme, badgeType) : ''}
    ${createPostCardHeaderStyles(theme, compact)}
    ${createPostCardTitleStyles(theme, clickable)}
    ${createPostCardContentStyles(theme, hasMedia)}
    ${createPostCardFooterStyles(theme, interactions)}
  `;
};

// Legacy exports for backward compatibility
/**
 * @deprecated Use createPostCardContainerStyles instead
 */
export const PostCardContainer = (theme: ThemeTokens, props: any) => css`
  padding: 0;
  position: relative;
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: ${props.onClick ? 'pointer' : 'default'};

  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.sm};
  }

  &.hovered {
    transform: translateY(-2px);
  }
`;

/**
 * @deprecated Use createPostCardBadgeStyles instead
 */
export const PostCardBadge = (theme: ThemeTokens) => css`
  position: absolute;
  left: ${theme.spacing.sm};
  bottom: ${theme.spacing.lg};
  min-width: ${theme.spacing.sm};
  height: ${theme.spacing.sm};
  border-radius: ${theme.radius.full};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  box-shadow: ${theme.shadows.sm};
  z-index: 10;

  .badge-content {
    background-color: ${theme.colors.border.light};
    color: ${theme.colors.text.primary};
    border-radius: ${theme.radius.sm};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: ${theme.spacing.xl};
  }
`;

/**
 * @deprecated Use createPostCardHeaderStyles instead
 */
export const PostCardHeader = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.md};

  .author-info {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .author-avatar {
    width: ${theme.spacing.lg};
    height: ${theme.spacing.lg};
    border-radius: ${theme.radius.full};
    object-fit: cover;
  }

  .author-name {
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
  }

  .post-timestamp {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * @deprecated Use createPostCardTitleStyles instead
 */
export const PostCardTitle = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: ${theme.typography.lineHeight.tight};
`;

/**
 * @deprecated Use createPostCardContentStyles instead
 */
export const PostCardContent = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  margin-bottom: ${theme.spacing.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.sm};
  }

  .post-body {
    color: ${theme.colors.text.primary};
    line-height: ${theme.typography.lineHeight.normal};
    margin-bottom: ${theme.spacing.sm};

    p {
      margin: 0 0 ${theme.spacing.sm} 0;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
`;

/**
 * @deprecated Use createPostCardFooterStyles instead
 */
export const PostCardFooter = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};

  .post-actions {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .action-button {
    background: none;
    border: none;
    cursor: pointer;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};

    &:hover {
      color: ${theme.colors.brand[500]};
      background-color: ${theme.colors.background.secondary};
    }

    &:active {
      transform: scale(0.95);
    }
  }

  .liked {
    color: ${theme.colors.semantic.error};
  }
`;

/**
 * @deprecated Use createPostCardStyles instead
 */
export const PostCardStyles = {
  container: PostCardContainer,
  badge: PostCardBadge,
  header: PostCardHeader,
  title: PostCardTitle,
  content: PostCardContent,
  footer: PostCardFooter,
};

export default PostCardStyles;
