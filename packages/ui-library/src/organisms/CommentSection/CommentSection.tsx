/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { ICommentSectionProps, ICommentSectionState } from './interfaces/ICommentSection';
import {
  createCommentSectionStyles,
  createCommentStyles,
  createReplyStyles,
  createCommentFormStyles,
  createLoadMoreStyles,
  createResponsiveStyles
} from './styles/CommentSection.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
// Import molecules for molecular composition
import { FormField } from '../../molecules/form/FormField';

/**
 * CommentSection Organism Component
 * 
 * Enterprise-grade comment section component with molecular composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class CommentSection extends PureComponent<ICommentSectionProps, ICommentSectionState> {
  constructor(props: ICommentSectionProps) {
    super(props);
    this.state = {
      isLoading: false,
      hasMore: true,
      replyingTo: null,
      sortBy: props.defaultSort || 'newest'
    };
  }

  /**
   * Handle comment like
   */
  private handleCommentLike = (commentId: string): void => {
    if (this.props.onCommentLike) {
      this.props.onCommentLike(commentId);
    }
  };

  /**
   * Handle comment reply
   */
  private handleCommentReply = (commentId: string): void => {
    this.setState({ replyingTo: commentId });

    if (this.props.onReplyStart) {
      this.props.onReplyStart(commentId);
    }
  };

  /**
   * Handle comment submit
   */
  private handleCommentSubmit = (content: string, parentId?: string): void => {
    this.setState({ isLoading: true });

    if (this.props.onCommentSubmit) {
      this.props.onCommentSubmit(content, parentId);
    }

    // Clear reply state after submission
    this.setState({ replyingTo: null, isLoading: false });
  };

  /**
   * Handle load more
   */
  private handleLoadMore = (): void => {
    this.setState({ isLoading: true });

    if (this.props.onLoadMore) {
      this.props.onLoadMore();
    }
  };

  /**
   * Get comment section CSS classes
   */
  private getCommentSectionClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className } = this.props;

    const baseStyles = createCommentSectionStyles(theme, variant, size);
    const responsiveStyles = createResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${className || ''}
    `;
  };

  /**
   * Render comment item
   */
  private renderComment = (comment: any, index: number): ReactNode => {
    const { theme, showAvatars = true, showDates = true, showActions = true } = this.props;
    const { replyingTo } = this.state;

    const commentStyles = createCommentStyles(theme);
    const isReplying = replyingTo === comment.id;

    return (
      <div
        key={comment.id || index}
        className={css`
          ${commentStyles}
          ${isReplying && css`
            background-color: ${theme.colors.neutral[50]};
            border-color: ${theme.colors.brand[500]};
          `}
        `}
      >
        {showAvatars && comment.author && (
          <div className={css`
            display: flex;
            align-items: flex-start;
            gap: ${theme.spacing.md};
            margin-bottom: ${theme.spacing.md};
          `}>
            {comment.author.avatar && (
              <img
                src={comment.author.avatar}
                alt={comment.author.name}
                className={css`
                  width: 40px;
                  height: 40px;
                  border-radius: ${theme.radius.full};
                  object-fit: cover;
                `}
              />
            )}

            <div className={css`
              flex: 1;
            `}>
              <div className={css`
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                margin-bottom: ${theme.spacing.xs};
              `}>
                <div className={css`
                  font-weight: ${theme.typography.fontWeight.semibold};
                  color: ${theme.colors.text.primary};
                  font-size: ${theme.typography.fontSize.base};
                `}>
                  {comment.author.name}
                </div>

                {showDates && comment.date && (
                  <div className={css`
                    font-size: ${theme.typography.fontSize.sm};
                    color: ${theme.colors.text.secondary};
                    margin-left: auto;
                  `}>
                    {new Date(comment.date).toLocaleDateString()}
                  </div>
                )}
              </div>

              {comment.content && (
                <div className={css`
                  line-height: 1.6;
                  color: ${theme.colors.text.primary};
                  margin-bottom: ${theme.spacing.md};
                `}>
                  {comment.content}
                </div>
              )}
            </div>
          </div>
        )}

        {showActions && (
          <div className={css`
            display: flex;
            gap: ${theme.spacing.sm};
            justify-content: flex-end;
            margin-top: ${theme.spacing.md};
          `}>
            <button
              className={css`
                background-color: ${comment.isLiked ? theme.colors.semantic.error : theme.colors.neutral[100]};
                color: ${comment.isLiked ? theme.colors.background.transparent : theme.colors.text.primary};
                border: 1px solid ${comment.isLiked ? theme.colors.semantic.error : theme.colors.neutral[200]};
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                border-radius: ${theme.radius.sm};
                font-size: ${theme.typography.fontSize.sm};
                cursor: pointer;
                transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                display: flex;
                align-items: center;
                gap: ${theme.spacing.xs};
                
                &:hover {
                  background-color: ${comment.isLiked ? theme.colors.semantic.error : theme.colors.neutral[200]};
                  border-color: ${comment.isLiked ? theme.colors.semantic.error : theme.colors.neutral[300]};
                }
              `}
              onClick={() => this.handleCommentLike(comment.id)}
            >
              <span>❤️</span>
              <span>{comment.likes || 0}</span>
            </button>

            <button
              className={css`
                background-color: ${theme.colors.neutral[100]};
                color: ${theme.colors.text.primary};
                border: 1px solid ${theme.colors.neutral[200]};
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                border-radius: ${theme.radius.sm};
                font-size: ${theme.typography.fontSize.sm};
                cursor: pointer;
                transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                display: flex;
                align-items: center;
                gap: ${theme.spacing.xs};
                
                &:hover {
                  background-color: ${theme.colors.neutral[200]};
                  border-color: ${theme.colors.neutral[300]};
                }
              `}
              onClick={() => this.handleCommentReply(comment.id)}
            >
              <span>💬</span>
              <span>{comment.replies || 0}</span>
            </button>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render reply form using FormField molecules
   */
  private renderReplyForm = (parentId: string): ReactNode => {
    const { theme, placeholder = 'Write a reply...' } = this.props;
    const { isLoading } = this.state;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{
        marginTop: currentTheme.spacing.lg,
        padding: currentTheme.spacing.md,
        backgroundColor: currentTheme.colors.neutral[50],
        borderRadius: currentTheme.radius.md,
        border: `1px solid ${currentTheme.colors.neutral[200]}`
      }}>
        <FormField
          label="Reply"
          name="reply-content"
          type="textarea"
          placeholder={placeholder}
          required={true}
          theme={theme}
          onChange={(value: string) => {
            // Store reply content in state for form submission
            this.setState({ replyContent: value } as any);
          }}
        />

        <Container variant="default" style={{
          display: 'flex',
          gap: currentTheme.spacing.sm,
          marginTop: currentTheme.spacing.md
        }}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => this.setState({ replyingTo: null } as any)}
            theme={theme}
          >
            <Text variant="body2">Cancel</Text>
          </Button>

          <Button
            variant="primary"
            size="sm"
            disabled={isLoading}
            onClick={() => {
              const content = (this.state as any).replyContent || '';
              this.handleCommentSubmit(content, parentId);
            }}
            theme={theme}
          >
            <Text variant="body2">{isLoading ? 'Posting...' : 'Reply'}</Text>
          </Button>
        </Container>
      </Container>
    );
  };

  /**
   * Render replies
   */
  private renderReplies = (replies: any[], parentId: string): ReactNode => {
    const { theme } = this.props;
    const { replyingTo } = this.state;

    const replyStyles = createReplyStyles(theme);

    return (
      <div className={css`
        ${replyStyles}
        margin-left: ${theme.spacing['3xl']};
        margin-top: ${theme.spacing.md};
      `}>
        {replies.map((reply: any, index: number) => this.renderComment(reply, index))}

        {replyingTo === parentId && this.renderReplyForm(parentId)}
      </div>
    );
  };

  /**
   * Render load more button
   */
  private renderLoadMore = (): ReactNode => {
    const { theme, loadMoreText = 'Load More Comments' } = this.props;
    const { isLoading, hasMore } = this.state;

    if (!hasMore) return null;

    const loadMoreStyles = createLoadMoreStyles(theme);

    return (
      <div className={css`
        text-align: center;
        padding: ${theme.spacing.xl} 0;
      `}>
        <button
          className={css`
            ${loadMoreStyles}
            ${isLoading && css`
              opacity: 0.7;
              cursor: not-allowed;
            `}
          `}
          onClick={this.handleLoadMore}
          disabled={isLoading}
        >
          {isLoading ? 'Loading...' : loadMoreText}
        </button>
      </div>
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): ReactNode => {
    const { theme, emptyMessage = 'No comments yet', emptyIcon } = this.props;

    return (
      <Container variant="default" className={css`
        text-align: center;
        padding: ${theme.spacing['3xl']} ${theme.spacing.xl};
        color: ${theme.colors.text.secondary};
      `}>
        {emptyIcon && (
          <Container variant="default" className={css`
            font-size: ${theme.typography.fontSize['4xl']};
            margin-bottom: ${theme.spacing.lg};
          `}>
            <Text variant="body1">{emptyIcon}</Text>
          </Container>
        )}

        <Container variant="default" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.medium};
        `}>
          <Text variant="body1">{emptyMessage}</Text>
        </Container>
      </Container>
    );
  };

  render(): ReactNode {
    const { theme, style, testId, comments = [] } = this.props;
    const { isLoading } = this.state;

    return (
      <div
        style={style}
        test-id={testId}
        className={this.getCommentSectionClasses()}
        role="complementary"
        aria-label="Comments section"
      >
        {comments && comments.length > 0 ? (
          <Container variant="default" className={css`
            min-height: 200px;
          `}>
            {comments.map((comment: any, index: number) => {
              const commentElement = this.renderComment(comment, index);

              return (
                <Container key={comment.id || index} variant="default">
                  {commentElement}

                  {comment.replies && comment.replies.length > 0 && (
                    this.renderReplies(comment.replies, comment.id)
                  )}
                </Container>
              );
            })}

            {this.renderLoadMore()}
          </Container>
        ) : (
          this.renderEmptyState()
        )}

        {isLoading && (
          <Container variant="default" className={css`
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
          `}>
            <Container variant="default" className={css`
              background-color: ${theme.colors.background.primary};
              padding: ${theme.spacing.lg};
              border-radius: ${theme.radius.md};
              box-shadow: ${theme.shadows.lg};
            `}>
              <Text variant="body1">Loading comments...</Text>
            </Container>
          </Container>
        )}
      </div>
    );
  }
}

export default CommentSection;
