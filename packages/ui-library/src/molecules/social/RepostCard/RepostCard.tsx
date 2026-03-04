/**
 * Repost Card Component - Pure UI Component
 * 
 * Pure repost card component that renders UI without internal state management.
 * All business logic is handled by RepostCardContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Original post data interface
 */
export interface IOriginalPost {
  /** Post ID */
  id: string;
  /** Post title */
  title?: string;
  /** Post content */
  content: string;
  /** Post author */
  authorName: string;
  /** Creation timestamp */
  createdAt: string;
  /** Post image */
  image?: string;
}

/**
 * Repost data interface
 */
export interface IRepostData {
  /** Repost ID */
  id: string;
  /** User who reposted */
  repostedBy: string;
  /** Repost timestamp */
  repostedAt: string;
  /** Comment on repost */
  comment?: string;
}

/**
 * Repost Card component props interface
 */
export interface IRepostCardProps {
  /** Original post data */
  originalPost: IOriginalPost;
  /** Repost data */
  repostData: IRepostData;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Click handler */
  onClick?: (originalPost: IOriginalPost, repostData: IRepostData) => void;
  /** Share handler */
  onShare?: (originalPost: IOriginalPost, repostData: IRepostData) => void;
  /** Show actions */
  showActions?: boolean;
  /** Card variant */
  variant?: 'default' | 'compact' | 'detailed';
}

/**
 * Repost Card Pure Component
 * 
 * Renders a repost card without internal state management.
 * All business logic is handled by container component.
 */
export class RepostCard extends PureComponent<IRepostCardProps> {
  static displayName = 'RepostCard';

  static defaultProps: Partial<IRepostCardProps> = {
    showActions: true,
    variant: 'default'
  };

  /**
   * Handle card click
   */
  private handleCardClick = (): void => {
    const { onClick, originalPost, repostData } = this.props;
    if (onClick) {
      onClick(originalPost, repostData);
    }
  };

  /**
   * Handle share click
   */
  private handleShareClick = (): void => {
    const { onShare, originalPost, repostData } = this.props;
    if (onShare) {
      onShare(originalPost, repostData);
    }
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  };

  /**
   * Render compact variant
   */
  private renderCompact = (): ReactNode => {
    const { originalPost, repostData, theme } = this.props;
    
    const compactStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
      cursor: pointer;
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        border-color: ${theme.colors.border.medium};
        box-shadow: ${theme.shadows.sm};
      }
    `;

    const repostIconStyles = css`
      color: ${theme.colors.brand[500]};
      font-size: ${theme.typography.fontSize.sm};
      margin-right: ${theme.spacing.xs};
    `;

    const contentStyles = css`
      flex: 1;
      min-width: 0;
    `;

    const titleStyles = css`
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    const metaStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    return (
      <div className={compactStyles} onClick={this.handleCardClick}>
        <span className={repostIconStyles}>🔄</span>
        <div className={contentStyles}>
          <div className={titleStyles}>{originalPost.title || originalPost.content}</div>
          <div className={metaStyles}>
            {repostData.repostedBy} • {this.formatTimestamp(repostData.repostedAt)}
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render default variant
   */
  private renderDefault = (): ReactNode => {
    const { originalPost, repostData, theme, showActions = true } = this.props;
    
    const cardStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
      padding: ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.lg};
      background: ${theme.colors.background.primary};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        border-color: ${theme.colors.border.medium};
        box-shadow: ${theme.shadows.md};
      }
    `;

    const headerStyles = css`
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: ${theme.spacing.sm};
    `;

    const repostInfoStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.brand[600]};
      font-weight: ${theme.typography.fontWeight.medium};
    `;

    const repostIconStyles = css`
      font-size: ${theme.typography.fontSize.sm};
    `;

    const authorStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      font-weight: ${theme.typography.fontWeight.medium};
    `;

    const timestampStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
    `;

    const contentStyles = css`
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.base};
      line-height: ${theme.typography.lineHeight.relaxed};
      margin-bottom: ${theme.spacing.md};
    `;

    const actionsStyles = css`
      display: flex;
      gap: ${theme.spacing.sm};
      margin-top: ${theme.spacing.sm};
    `;

    const buttonStyles = css`
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.sm};
      cursor: pointer;
      font-size: ${theme.typography.fontSize.sm};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        background: ${theme.colors.background.quaternary};
        border-color: ${theme.colors.border.dark};
      }
    `;

    return (
      <div className={cardStyles}>
        <div className={headerStyles}>
          <div className={repostInfoStyles}>
            <span className={repostIconStyles}>🔄</span>
            <span>Reposted by {repostData.repostedBy}</span>
          </div>
          <div className={authorStyles}>
            <span>{originalPost.authorName}</span>
            <span className={timestampStyles}>
              • {this.formatTimestamp(originalPost.createdAt)}
            </span>
          </div>
        </div>
        
        {originalPost.title && (
          <h3 style={{
            fontSize: theme.typography.fontSize.lg,
            fontWeight: theme.typography.fontWeight.semibold,
            color: theme.colors.text.primary,
            margin: `0 0 ${theme.spacing.md} 0`
          }}>
            {originalPost.title}
          </h3>
        )}
        
        <div className={contentStyles}>
          <p>{originalPost.content}</p>
        </div>
        
        {originalPost.image && (
          <img
            src={originalPost.image}
            alt={originalPost.title}
            style={{
              width: '100%',
              height: '200px',
              objectFit: 'cover',
              borderRadius: theme.radius.md,
              marginBottom: theme.spacing.md
            }}
          />
        )}
        
        <div className={actionsStyles}>
          <span style={{
            fontSize: theme.typography.fontSize.xs,
            color: theme.colors.text.tertiary
          }}>
            {this.formatTimestamp(repostData.repostedAt)}
          </span>
          
          {showActions && (
            <>
              <button className={buttonStyles} onClick={this.handleCardClick}>
                View Post
              </button>
              <button className={buttonStyles} onClick={this.handleShareClick}>
                Share
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      originalPost,
      repostData,
      theme,
      className,
      testId,
      variant = 'default'
    } = this.props;

    if (!theme) {
      throw new Error('RepostCard component requires a theme prop');
    }

    const containerStyles = css`
      cursor: pointer;
    `;

    switch (variant) {
      case 'compact':
        return this.renderCompact();
      case 'detailed':
        return this.renderDefault(); // Detailed uses same as default for now
      default:
        return this.renderDefault();
    }
  }
}
