/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ICommentSectionProps, 
  ICommentSectionState, 
  CommentSectionComment,
  CommentSectionSortOption,
  CommentSectionAction
} from './interfaces/ICommentSection';
import {
  createCommentSectionStyles,
  createResponsiveStyles,
  createCommentSectionAnimations
} from './styles/CommentSection.styles';

/**
 * CommentSection Component
 * 
 * Enterprise-grade comment section component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class CommentSection extends React.PureComponent<ICommentSectionProps, ICommentSectionState> {
  static defaultProps: Partial<ICommentSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'threaded',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading comments...',
    showSortOptions: true,
    showPagination: true,
    showLoadMore: false,
    showReplyForm: true,
    showActions: true,
    showTimestamps: true,
    showAvatars: true,
    showVerificationBadges: true,
    showLikeCounts: true,
    showReplyCounts: true,
    emptyMessage: 'No comments yet',
    maxComments: 50,
    commentsPerPage: 10,
    ariaLive: 'polite'
  };

  private commentSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: ICommentSectionProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      comments: props.comments || props.defaultValue || [],
      loading: false,
      currentSort: props.sortOptions?.find(option => option.active),
      currentPage: props.pagination?.currentPage || 1,
      replyingTo: undefined,
      editingComment: undefined,
      error: undefined
    };
  }

  /**
   * Component did mount - set up comment section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ICommentSectionProps): void {
    const { comments, sortOptions, pagination } = this.props;
    const { comments: stateComments } = this.state;

    if (prevProps.comments !== comments) {
      this.setState({ comments: comments || [] });
    }

    if (prevProps.sortOptions !== sortOptions) {
      this.setState({ 
        currentSort: sortOptions?.find(option => option.active) 
      });
    }

    if (prevProps.pagination !== pagination) {
      this.setState({ 
        currentPage: pagination?.currentPage || 1 
      });
    }
  }

  /**
   * Component will unmount - clean up comment section
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Handle comment click
   */
  private handleCommentClick = (comment: CommentSectionComment): void => {
    const { disabled, readonly, onCommentClick } = this.props;

    if (disabled || readonly) return;

    onCommentClick?.(comment);
  };

  /**
   * Handle comment like
   */
  private handleCommentLike = (comment: CommentSectionComment): void => {
    const { disabled, readonly, onCommentLike } = this.props;

    if (disabled || readonly) return;

    onCommentLike?.(comment);
  };

  /**
   * Handle comment reply
   */
  private handleCommentReply = (comment: CommentSectionComment): void => {
    const { disabled, readonly, onCommentReply } = this.props;

    if (disabled || readonly) return;

    this.setState({ replyingTo: comment });
    onCommentReply?.(comment);
  };

  /**
   * Handle comment edit
   */
  private handleCommentEdit = (comment: CommentSectionComment): void => {
    const { disabled, readonly, onCommentEdit } = this.props;

    if (disabled || readonly) return;

    this.setState({ editingComment: comment });
    onCommentEdit?.(comment);
  };

  /**
   * Handle comment delete
   */
  private handleCommentDelete = (comment: CommentSectionComment): void => {
    const { disabled, readonly, onCommentDelete } = this.props;

    if (disabled || readonly) return;

    onCommentDelete?.(comment);
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (sortOption: CommentSectionSortOption): void => {
    const { disabled, readonly, onSortChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentSort: sortOption });
    onSortChange?.(sortOption);
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    const { disabled, readonly, onPageChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentPage: page });
    onPageChange?.(page);
  };

  /**
   * Handle load more
   */
  private handleLoadMore = (): void => {
    const { disabled, readonly, onLoadMore } = this.props;

    if (disabled || readonly) return;

    onLoadMore?.();
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({ 
      replyingTo: undefined,
      editingComment: undefined
    });
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else if (minutes > 0) {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  /**
   * Get comment level indentation
   */
  private getCommentIndent = (level: number = 0): string => {
    const baseIndent = 20;
    return `${baseIndent * level}px`;
  };

  /**
   * Render comment action
   */
  private renderCommentAction = (action: CommentSectionAction, comment: CommentSectionComment): ReactNode => {
    const { actionsRender } = this.props;

    if (actionsRender) {
      return actionsRender(comment);
    }

    return (
      <button
        key={action.id}
        className={`comment-section-action ${action.variant || 'secondary'}`}
        disabled={action.disabled || action.loading}
        onClick={() => {
          if (action.onClick) {
            action.onClick();
          }
          
          // Handle specific actions
          switch (action.type) {
            case 'like':
              this.handleCommentLike(comment);
              break;
            case 'reply':
              this.handleCommentReply(comment);
              break;
            case 'edit':
              this.handleCommentEdit(comment);
              break;
            case 'delete':
              this.handleCommentDelete(comment);
              break;
          }
        }}
      >
        {action.loading && '⏳ '}
        {action.icon}
        {action.label}
      </button>
    );
  };

  /**
   * Render comment author
   */
  private renderCommentAuthor = (author: CommentSectionComment['author']): ReactNode => {
    const { authorRender, showVerificationBadges } = this.props;

    if (authorRender) {
      return authorRender(author);
    }

    return (
      <div className="comment-section-author">
        <span className="comment-section-author-name">
          {author.name}
        </span>
        
        {author.username && (
          <span className="comment-section-author-username">
            @{author.username}
          </span>
        )}
        
        {showVerificationBadges && author.isVerified && (
          <div className="comment-section-verification-badge" title="Verified User">
            ✓
          </div>
        )}
      </div>
    );
  };

  /**
   * Render comment avatar
   */
  private renderCommentAvatar = (comment: CommentSectionComment): ReactNode => {
    const { showAvatars } = this.props;

    if (!showAvatars) return null;

    return (
      <div className="comment-section-avatar-wrapper">
        <div className="comment-section-avatar">
          {comment.author.avatar ? (
            <img
              src={comment.author.avatar}
              alt={comment.author.name}
              className="comment-section-avatar-image"
            />
          ) : (
            <div className="comment-section-avatar-placeholder">
              {comment.author.name[0]?.toUpperCase()}
            </div>
          )}
        </div>
        
        {comment.author.isVerified && (
          <div className="comment-section-verification-badge" title="Verified User">
            ✓
          </div>
        )}
      </div>
    );
  };

  /**
   * Render comment content
   */
  private renderCommentContent = (comment: CommentSectionComment): ReactNode => {
    const { contentRender } = this.props;

    if (contentRender) {
      return contentRender(comment);
    }

    return (
      <p className="comment-section-content-text">
        {comment.content}
      </p>
    );
  };

  /**
   * Render comment
   */
  private renderComment = (comment: CommentSectionComment, index: number): ReactNode => {
    const { 
      commentRender, 
      showTimestamps, 
      showActions, 
      showLikeCounts, 
      showReplyCounts,
      layout 
    } = this.props;
    const { replyingTo, editingComment } = this.state;

    const isReplying = replyingTo?.id === comment.id;
    const isEditing = editingComment?.id === comment.id;

    return (
      <div
        key={comment.id}
        className={`comment-section-comment ${isReplying ? 'replying' : ''} ${isEditing ? 'editing' : ''}`}
        style={{ marginLeft: layout === 'threaded' ? this.getCommentIndent(comment.level) : undefined }}
        onClick={() => this.handleCommentClick(comment)}
        role="article"
        aria-label={`Comment by ${comment.author.name}`}
      >
        {this.renderCommentAvatar(comment)}
        
        <div className="comment-section-body">
          <div className="comment-section-header">
            {this.renderCommentAuthor(comment.author)}
            
            {showTimestamps && (
              <span className="comment-section-timestamp">
                {this.formatTimestamp(comment.timestamp)}
              </span>
            )}
          </div>
          
          {this.renderCommentContent(comment)}
          
          {showActions && (
            <div className="comment-section-actions">
              {showLikeCounts && (
                this.renderCommentAction({
                  id: 'like',
                  label: `${comment.likes || 0}`,
                  type: 'like',
                  variant: comment.isLiked ? 'like liked' : 'like'
                }, comment)
              )}
              
              {showReplyCounts && (
                this.renderCommentAction({
                  id: 'reply',
                  label: `${comment.replies || 0}`,
                  type: 'reply'
                }, comment)
              )}
              
              {this.renderCommentAction({
                id: 'edit',
                label: 'Edit',
                type: 'edit'
              }, comment)}
              
              {this.renderCommentAction({
                id: 'delete',
                label: 'Delete',
                type: 'delete'
              }, comment)}
            </div>
          )}
        </div>
        
        {isReplying && (
          <div className="comment-section-thread">
            {/* Reply form would go here */}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render sort options
   */
  private renderSortOptions = (): ReactNode => {
    const { sortOptions, sortOptionsRender } = this.props;
    const { currentSort } = this.state;

    if (!sortOptions || sortOptions.length === 0) return null;

    if (sortOptionsRender) {
      return sortOptionsRender(sortOptions);
    }

    return (
      <select
        className="comment-section-button"
        value={currentSort?.id || ''}
        onChange={(e) => {
          const selectedOption = sortOptions.find(option => option.id === e.target.value);
          if (selectedOption) {
            this.handleSortChange(selectedOption);
          }
        }}
      >
        {sortOptions.map(option => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { pagination, paginationRender } = this.props;
    const { currentPage } = this.state;

    if (!pagination || !pagination.showPagination) return null;

    if (paginationRender) {
      return paginationRender(pagination);
    }

    return (
      <div className="comment-section-pagination">
        <button
          className="comment-section-pagination-button"
          disabled={!pagination.hasPreviousPage}
          onClick={() => this.handlePageChange(currentPage - 1)}
        >
          ← Previous
        </button>
        
        <span className="comment-section-pagination-info">
          Page {currentPage} of {pagination.totalPages}
        </span>
        
        <button
          className="comment-section-pagination-button"
          disabled={!pagination.hasNextPage}
          onClick={() => this.handlePageChange(currentPage + 1)}
        >
          Next →
        </button>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="comment-section-loading">
        <div className="comment-section-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 CommentSection Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'threaded',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showSortOptions = true,
      showPagination = true,
      showLoadMore = false,
      showReplyForm = true,
      showActions = true,
      showTimestamps = true,
      showAvatars = true,
      showVerificationBadges = true,
      showLikeCounts = true,
      showReplyCounts = true,
      emptyMessage,
      errorMessage,
      maxComments,
      commentsPerPage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, comments } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const displayComments = maxComments ? comments.slice(0, maxComments) : comments;

    const commentSectionStyles = createCommentSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasComments: displayComments.length > 0,
      hasSortOptions: showSortOptions,
      hasPagination: showPagination,
      hasReplyForm: showReplyForm
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createCommentSectionAnimations();

    return (
      <div
        className={css`${commentSectionStyles} ${responsiveStyles} ${animations}`}
        ref={this.commentSectionRef}
        role="region"
        aria-label={ariaLabel || 'Comment Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {(showSortOptions || showPagination) && (
          <div className="comment-section-header">
            <h2 className="comment-section-title">
              Comments ({displayComments.length})
            </h2>
            
            <div className="comment-section-actions">
              {showSortOptions && this.renderSortOptions()}
            </div>
          </div>
        )}
        
        <div className="comment-section-content">
          {displayComments.length > 0 ? (
            <div className="comment-section-comments">
              {displayComments.map((comment, index) => this.renderComment(comment, index))}
            </div>
          ) : (
            <div className="comment-section-empty">
              <div className="comment-section-empty-icon">💬</div>
              <div className="comment-section-empty-text">{emptyMessage}</div>
            </div>
          )}
        </div>
        
        {showPagination && this.renderPagination()}
        
        {showLoadMore && (
          <div className="comment-section-footer">
            <button
              className="comment-section-load-more"
              onClick={this.handleLoadMore}
              disabled={disabled || readonly}
            >
              Load More
            </button>
          </div>
        )}
      </div>
    );
  }
}

export default CommentSection;
