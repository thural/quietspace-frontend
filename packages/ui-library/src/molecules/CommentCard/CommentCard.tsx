/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICommentCardProps, ICommentCardState } from './interfaces/ICommentCard';
import type { ComponentSize } from '../../utils/types';
import {
  createCommentCardStyles,
  createCommentHeaderStyles,
  createAvatarStyles,
  createAuthorInfoStyles,
  createAuthorNameStyles,
  createTimestampStyles,
  createContentStyles,
  createInteractionControlsStyles,
  createInteractionButtonStyles,
  createResponsiveStyles
} from './styles/CommentCard.styles';

/**
 * Comment Card Component
 * 
 * Enterprise-grade comment display component with author information,
 * content, and interaction controls. Follows class-based
 * architecture with proper error boundaries and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class CommentCard extends PureComponent<ICommentCardProps, ICommentCardState> {

  constructor(props: ICommentCardProps) {
    super(props);
    this.state = { error: null };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('CommentCard caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Handle like button click
   */
  private handleLike = (): void => {
    if (this.props.onLike) {
      this.props.onLike(this.props.comment.id);
    }
  };

  /**
   * Handle reply button click
   */
  private handleReply = (): void => {
    if (this.props.onReply) {
      this.props.onReply(this.props.comment.id);
    }
  };

  /**
   * Handle edit button click
   */
  private handleEdit = (): void => {
    if (this.props.onEdit) {
      this.props.onEdit(this.props.comment.id);
    }
  };

  /**
   * Handle delete button click
   */
  private handleDelete = (): void => {
    if (this.props.onDelete) {
      this.props.onDelete(this.props.comment.id);
    }
  };

  /**
   * Handle author click
   */
  private handleAuthorClick = (): void => {
    if (this.props.onAuthorClick) {
      this.props.onAuthorClick(this.props.comment.author.id);
    }
  };

  /**
   * Handle comment click
   */
  private handleCommentClick = (): void => {
    if (this.props.onClick) {
      this.props.onClick(this.props.comment);
    }
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => (
    <div className={css`
      padding: ${this.props.theme.spacing.md};
      background: ${this.props.theme.colors.semantic.error};
      color: ${this.props.theme.colors.text.inverse};
      border-radius: ${this.props.theme.radius.md};
      text-align: center;
    `}>
      <p>Error loading comment: {error.message}</p>
    </div>
  );

  /**
   * Render author avatar
   */
  private renderAvatar = (): ReactNode => {
    if (!this.props.showAvatar) return null;

    const { author } = this.props.comment;
    const avatarStyles = createAvatarStyles(this.props.theme, this.props.size);

    return (
      <div
        className={avatarStyles}
        onClick={this.handleAuthorClick}
        title={author.name}
      >
        {author.avatar ? (
          <img
            src={author.avatar}
            alt={author.name}
            className={css`
              width: 100%;
              height: 100%;
              border-radius: 50%;
              object-fit: cover;
            `}
          />
        ) : (
          author.name.charAt(0).toUpperCase()
        )}
      </div>
    );
  };

  /**
   * Render author information
   */
  private renderAuthorInfo = (): ReactNode => {
    const { author, createdAt } = this.props.comment;
    const authorInfoStyles = createAuthorInfoStyles(this.props.theme);
    const authorNameStyles = createAuthorNameStyles(this.props.theme);
    const timestampStyles = createTimestampStyles(this.props.theme);

    return (
      <div className={authorInfoStyles}>
        <h4 className={authorNameStyles} onClick={this.handleAuthorClick}>
          {author.name}
        </h4>
        {this.props.showTimestamp && (
          <time className={timestampStyles}>
            {new Date(createdAt).toLocaleDateString()}
          </time>
        )}
      </div>
    );
  };

  /**
   * Render comment content
   */
  private renderContent = (): ReactNode => {
    const contentStyles = createContentStyles(this.props.theme, {
      compact: this.props.compact
    });

    return (
      <div className={contentStyles}>
        {this.props.comment.content}
      </div>
    );
  };

  /**
   * Render interaction controls
   */
  private renderInteractionControls = (): ReactNode => {
    const { comment, isOwner } = this.props;
    const interactionControlsStyles = createInteractionControlsStyles(this.props.theme);

    return (
      <div className={interactionControlsStyles}>
        {this.props.showLikeButton && (
          <button
            className={createInteractionButtonStyles(this.props.theme, 'like')}
            onClick={this.handleLike}
            title={comment.isLiked ? 'Unlike' : 'Like'}
          >
            {comment.isLiked ? '❤️' : '🤍'} {comment.likeCount || 0}
          </button>
        )}

        {this.props.showReplyButton && (
          <button
            className={createInteractionButtonStyles(this.props.theme, 'reply')}
            onClick={this.handleReply}
            title="Reply"
          >
            💬 {comment.replyCount || 0}
          </button>
        )}

        {this.props.showEditControls && this.props.comment.isOwner && (
          <>
            <button
              className={createInteractionButtonStyles(this.props.theme, 'edit')}
              onClick={this.handleEdit}
              title="Edit"
            >
              ✏️
            </button>
            <button
              className={createInteractionButtonStyles(this.props.theme, 'delete')}
              onClick={this.handleDelete}
              title="Delete"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    );
  };

  public override render(): ReactNode {
    if (this.state.error) {
      return this.renderError(this.state.error);
    }

    const commentCardStyles = createCommentCardStyles(this.props.theme, {
      size: this.props.size,
      compact: this.props.compact,
      showAvatar: this.props.showAvatar,
      showTimestamp: this.props.showTimestamp,
      showInteractions: this.props.showLikeButton || this.props.showReplyButton || this.props.showEditControls
    });

    const headerStyles = createCommentHeaderStyles(this.props.theme);

    return (
      <article
        className={css`
          ${commentCardStyles}
          ${createResponsiveStyles(this.props.theme)}
        `}
        data-testid={this.props.testId}
        onClick={this.handleCommentClick}
      >
        <header className={headerStyles}>
          {this.renderAvatar()}
          {this.renderAuthorInfo()}
        </header>

        <main>
          {this.renderContent()}
        </main>

        {(this.props.showLikeButton || this.props.showReplyButton || this.props.showEditControls) && (
          <footer>
            {this.renderInteractionControls()}
          </footer>
        )}
      </article>
    );
  }
}

export default CommentCard;
