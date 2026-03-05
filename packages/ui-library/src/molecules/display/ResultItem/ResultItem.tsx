/**
 * Result Item Component - Pure UI Component
 * 
 * Pure search result item component that renders UI without internal state management.
 * All business logic is handled by ResultItemContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { MetadataStatItem } from '../../stat/StatItem';
import {
  getTypeIcon,
  createResultItemStyles,
  createThumbnailStyles,
  createContentStyles,
  createTitleStyles,
  createDescriptionStyles,
  createAuthorStyles,
  createMetadataStyles
} from './styles';

/**
 * Result Item Type
 */
export type ResultItemType = 'user' | 'post' | 'content' | 'page' | 'file' | 'generic';

/**
 * Result Item Props
 */
export interface IResultItemProps {
  id: string;
  type: ResultItemType;
  title: string;
  description?: string;
  content?: string;
  author?: {
    name: string;
    username?: string;
    avatar?: string;
  };
  metadata?: {
    createdAt?: Date;
    updatedAt?: Date;
    category?: string;
    tags?: string[];
    size?: string;
    views?: number;
    likes?: number;
    comments?: number;
    [key: string]: any;
  };
  thumbnail?: string;
  url?: string;
  onClick?: (item: IResultItemProps) => void;
  variant?: 'default' | 'compact' | 'detailed' | 'card';
  showThumbnail?: boolean;
  showAuthor?: boolean;
  showMetadata?: boolean;
  className?: string;
  testId?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Hover state from container */
  isHovered?: boolean;
  /** Focus state from container */
  isFocused?: boolean;
  /** Mouse enter handler from container */
  onMouseEnter?: () => void;
  /** Mouse leave handler from container */
  onMouseLeave?: () => void;
  /** Focus handler from container */
  onFocus?: () => void;
  /** Blur handler from container */
  onBlur?: () => void;
}

/**
 * Pure ResultItem Component
 * 
 * Renders search result item UI without internal state management.
 * All business logic is handled by ResultItemContainer.
 */
class ResultItem extends React.PureComponent<IResultItemProps> {

  static defaultProps: Partial<IResultItemProps> = {
    variant: 'default',
    showThumbnail: true,
    showAuthor: true,
    showMetadata: true,
    mounted: false,
    isHovered: false,
    isFocused: false,
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { onClick } = this.props;

    if (onClick) {
      onClick(this.props);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { onMouseEnter } = this.props;

    if (onMouseEnter) {
      onMouseEnter();
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { onMouseLeave } = this.props;

    if (onMouseLeave) {
      onMouseLeave();
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { onFocus } = this.props;

    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { onBlur } = this.props;

    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Render thumbnail
   */
  private renderThumbnail = (): ReactNode => {
    const { theme, thumbnail, type, showThumbnail, variant = 'default' } = this.props;

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    if (!showThumbnail) {
      return null;
    }

    return (
      <div className={createThumbnailStyles(theme, { variant, showThumbnail })}>
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={`${type} thumbnail`}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="thumbnail-placeholder">
            <span className="type-icon">{getTypeIcon(type)}</span>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render author information
   */
  private renderAuthor = (): ReactNode => {
    const { theme, author, showAuthor, variant = 'default' } = this.props;

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    if (!showAuthor || !author) {
      return null;
    }

    return (
      <div className={createAuthorStyles(theme, variant)}>
        {author.avatar && (
          <img
            src={author.avatar}
            alt={author.name}
            className="author-avatar"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        )}
        <div className="author-info">
          <div className="author-name">{author.name}</div>
          {author.username && (
            <div className="author-username">@{author.username}</div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render metadata
   */
  private renderMetadata = (): ReactNode => {
    const { theme, metadata, showMetadata, variant = 'default' } = this.props;

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    if (!showMetadata || !metadata) {
      return null;
    }

    return (
      <div className={createMetadataStyles(theme, variant)}>
        {metadata.createdAt && (
          <span className="metadata-date">
            {metadata.createdAt.toLocaleDateString()}
          </span>
        )}
        {metadata.category && (
          <span className="metadata-category">{metadata.category}</span>
        )}
        {metadata.tags && metadata.tags.length > 0 && (
          <div className="metadata-tags">
            {metadata.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
        {metadata.views !== undefined && (
          <MetadataStatItem
            theme={theme}
            value={metadata.views}
            label="views"
            metadataVariant="inline"
            showSeparator={false}
          />
        )}
        {metadata.likes !== undefined && (
          <MetadataStatItem
            theme={theme}
            value={metadata.likes}
            label="likes"
            metadataVariant="inline"
            showSeparator={true}
          />
        )}
        {metadata.comments !== undefined && (
          <MetadataStatItem
            theme={theme}
            value={metadata.comments}
            label="comments"
            metadataVariant="inline"
            showSeparator={true}
          />
        )}
        {metadata.size && (
          <span className="metadata-size">{metadata.size}</span>
        )}
      </div>
    );
  };

  /**
   * Render default variant
   */
  private renderDefault = (): ReactNode => {
    const { theme, title, description, content, type, variant = 'default' } = this.props;

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    return (
      <div className={createContentStyles(theme, { variant })}>
        <div className="content-header">
          <span className="type-icon">{getTypeIcon(type)}</span>
          <h3 className={createTitleStyles(theme, variant)}>{title}</h3>
        </div>
        {description && (
          <p className={createDescriptionStyles(theme, variant)}>{description}</p>
        )}
        {content && (
          <div className="content-body">{content}</div>
        )}
        {this.renderAuthor()}
        {this.renderMetadata()}
      </div>
    );
  };

  /**
   * Render compact variant
   */
  private renderCompact = (): ReactNode => {
    const { theme, title, description, type, variant = 'compact' } = this.props;

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    return (
      <div className={createContentStyles(theme, { variant })}>
        <div className="compact-header">
          <span className="type-icon">{getTypeIcon(type)}</span>
          <h3 className={createTitleStyles(theme, variant)}>{title}</h3>
        </div>
        {description && (
          <p className={createDescriptionStyles(theme, variant)}>{description}</p>
        )}
      </div>
    );
  };

  /**
   * Render detailed variant
   */
  private renderDetailed = (): ReactNode => {
    const { theme, title, description, content, type, url, variant = 'detailed' } = this.props;

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    return (
      <div className={createContentStyles(theme, { variant })}>
        <div className="detailed-header">
          <div className="header-left">
            <span className="type-icon">{getTypeIcon(type)}</span>
            <h3 className={createTitleStyles(theme, variant)}>{title}</h3>
          </div>
          {url && (
            <a href={url} className="result-url" target="_blank" rel="noopener noreferrer">
              🔗
            </a>
          )}
        </div>
        {description && (
          <p className={createDescriptionStyles(theme, variant)}>{description}</p>
        )}
        {content && (
          <div className="content-body">{content}</div>
        )}
        {this.renderAuthor()}
        {this.renderMetadata()}
      </div>
    );
  };

  /**
   * Render card variant
   */
  private renderCard = (): ReactNode => {
    const { theme, title, description, type, variant = 'card' } = this.props;

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    return (
      <div className={createContentStyles(theme, { variant })}>
        <div className="card-header">
          <span className="type-icon">{getTypeIcon(type)}</span>
          <h3 className={createTitleStyles(theme, variant)}>{title}</h3>
        </div>
        {description && (
          <p className={createDescriptionStyles(theme, variant)}>{description}</p>
        )}
        {this.renderAuthor()}
        {this.renderMetadata()}
      </div>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      id,
      type,
      title,
      description,
      content,
      author,
      metadata,
      thumbnail,
      url,
      onClick,
      variant = 'default',
      showThumbnail = true,
      showAuthor = true,
      showMetadata = true,
      className,
      testId,
      theme,
      mounted,
      isHovered,
      isFocused,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('result-item-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('ResultItem component requires a theme prop');
    }

    return (
      <div
        className={cx(
          'result-item',
          `result-item--${variant}`,
          `result-item--${type}`,
          {
            'result-item--hovered': isHovered,
            'result-item--focused': isFocused,
            'result-item--clickable': !!onClick
          },
          className
        )}
        data-testid={testId}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        role="button"
        tabIndex={onClick ? 0 : -1}
        aria-label={`${type}: ${title}`}
        {...restProps}
      >
        <div className={createResultItemStyles(theme, { variant, hovered: isHovered })}>
          {this.renderThumbnail()}
          {variant === 'default' && this.renderDefault()}
          {variant === 'compact' && this.renderCompact()}
          {variant === 'detailed' && this.renderDetailed()}
          {variant === 'card' && this.renderCard()}
        </div>
      </div>
    );
  }
}

export default ResultItem;
