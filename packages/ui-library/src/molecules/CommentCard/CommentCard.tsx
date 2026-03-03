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
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Avatar from '../../atoms/Avatar';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Comment Card Component
 * 
 * Enterprise-grade comment display component with atomic composition.
 * Refactored to use Avatar and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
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
    <Container variant="default" className={css`
      padding: ${this.props.theme.spacing.md};
      background: ${this.props.theme.colors.semantic.error};
      color: ${this.props.theme.colors.text.inverse};
      border-radius: ${this.props.theme.radius.md};
      text-align: center;
    `}>
      <Text variant="body2">Error loading comment: {error.message}</Text>
    </Container>
  );

  /**
   * Render author avatar
   */
  private renderAvatar = (): ReactNode => {
    if (!this.props.showAvatar) return null;

    const { author } = this.props.comment;
    const avatarStyles = createAvatarStyles(this.props.theme, this.props.size);

    return (
      <Container variant="default"
        className={avatarStyles}
        onClick={this.handleAuthorClick}
        title={author.name}
      >
        <Avatar
          theme={this.props.theme}
          src={author.avatar}
          alt={author.name}
          size={this.props.size === 'lg' ? 'lg' : 'md'}
          shape="circle"
          fallback={author.name.charAt(0).toUpperCase()}
        />
      </Container>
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
      <Container variant="default" className={authorInfoStyles}>
        <Text variant="h4" className={authorNameStyles} onClick={this.handleAuthorClick}>
          {author.name}
        </Text>
        {this.props.showTimestamp && (
          <Text variant="caption" className={timestampStyles}>
            {new Date(createdAt).toLocaleDateString()}
          </Text>
        )}
      </Container>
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
      <Container variant="default" className={contentStyles}>
        <Text variant="body2">{this.props.comment.content}</Text>
      </Container>
    );
  };

  /**
   * Render interaction controls
   */
  private renderInteractionControls = (): ReactNode => {
    const { comment, isOwner } = this.props;
    const interactionControlsStyles = createInteractionControlsStyles(this.props.theme);

    return (
      <Container variant="default" className={interactionControlsStyles}>
        {this.props.showLikeButton && (
          <Button
            variant="ghost"
            size="sm"
            theme={this.props.theme}
            className={createInteractionButtonStyles(this.props.theme, 'like')}
            onClick={this.handleLike}
            title={comment.isLiked ? 'Unlike' : 'Like'}
          >
            <Text variant="body2">{comment.isLiked ? '❤️' : '🤍'} {comment.likeCount || 0}</Text>
          </Button>
        )}

        {this.props.showReplyButton && (
          <Button
            variant="ghost"
            size="sm"
            theme={this.props.theme}
            className={createInteractionButtonStyles(this.props.theme, 'reply')}
            onClick={this.handleReply}
            title="Reply"
          >
            <Text variant="body2">💬 {comment.replyCount || 0}</Text>
          </Button>
        )}

        {this.props.showEditControls && this.props.comment.isOwner && (
          <>
            <Button
              variant="ghost"
              size="sm"
              theme={this.props.theme}
              className={createInteractionButtonStyles(this.props.theme, 'edit')}
              onClick={this.handleEdit}
              title="Edit"
            >
              <Text variant="body2">✏️</Text>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              theme={this.props.theme}
              className={createInteractionButtonStyles(this.props.theme, 'delete')}
              onClick={this.handleDelete}
              title="Delete"
            >
              <Text variant="body2">🗑️</Text>
            </Button>
          </>
        )}
      </Container>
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
      <Container variant="default"
        className={css`
          ${commentCardStyles}
          ${createResponsiveStyles(this.props.theme)}
        `}
        data-testid={this.props.testId}
        onClick={this.handleCommentClick}
      >
        <Container variant="default" className={headerStyles}>
          {this.renderAvatar()}
          {this.renderAuthorInfo()}
        </Container>

        <Container variant="default">
          {this.renderContent()}
        </Container>

        {(this.props.showLikeButton || this.props.showReplyButton || this.props.showEditControls) && (
          <Container variant="default">
            {this.renderInteractionControls()}
          </Container>
        )}

        {/* Comment Status Indicator */}
        {this.props.comment.status && (
          <StatusIndicator
            theme={this.props.theme}
            status={this.props.comment.status}
            text={this.props.comment.statusText}
            position="absolute"
            size="xs"
            variant="subtle"
            className={css`
              top: 8px;
              right: 8px;
            `}
          />
        )}
      </Container>
    );
  }
}

export default CommentCard;
