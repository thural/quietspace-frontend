/**
 * PureCommentPanel Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for comment panel with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No business logic or service imports
 * - All data and handlers injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPureCommentPanelProps,
  IPureCommentPanelState,
  ICommentItem
} from './interfaces/IPureCommentPanel';
import {
  createCommentPanelStyles,
  panel,
  header,
  title,
  commentList,
  commentItem,
  commentAvatar,
  commentContent,
  commentAuthor,
  commentText,
  commentMeta,
  emptyState,
  loadingOverlay
} from './styles/PureCommentPanel.styles';

import Container from '../../layout/Container';
import { Text } from '../../typography/Text';
import { Avatar } from '../../display/Avatar';
import { LoadingSpinner } from '../../feedback/LoadingSpinner';

/**
 * PureCommentPanel class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All comment logic is handled by the parent container.
 */
class PureCommentPanel extends PureComponent<IPureCommentPanelProps, IPureCommentPanelState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureCommentPanelProps> = {
    showHeader: true,
    showAvatars: true,
    showTimestamps: true,
    className: '',
    testId: 'pure-comment-panel'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureCommentPanelProps} props - Component props
   */
  constructor(props: IPureCommentPanelProps) {
    super(props);

    this.state = {
      activeCommentId: null
    };

    // Explicit method binding for enterprise patterns
    this.handleCommentClick = this.handleCommentClick.bind(this);
    this.handleLoadMore = this.handleLoadMore.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureCommentPanel: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles comment click events
   * @param {string} commentId - Comment ID
   */
  private handleCommentClick = (commentId: string): void => {
    this.setState({ activeCommentId: commentId });

    // Notify parent of comment selection
    if (this.props.onCommentSelect) {
      this.props.onCommentSelect(commentId);
    }
  };

  /**
   * Handles load more comments
   */
  private handleLoadMore = (): void => {
    // Notify parent of load more request
    if (this.props.onLoadMore) {
      this.props.onLoadMore();
    }
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;
    const loadingStyles = loadingOverlay({ theme });

    return (
      <div className={loadingStyles}>
        <LoadingSpinner size="md" />
      </div>
    );
  }

  /**
   * Renders empty state
   * @returns {ReactNode} Empty state component
   */
  private renderEmpty(): ReactNode {
    const { theme, emptyMessage } = this.props;
    const emptyStyles = emptyState({ theme });

    return (
      <div className={emptyStyles}>
        <Text variant="body2" color="secondary">
          {emptyMessage || 'No comments yet'}
        </Text>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, title, showHeader, commentCount } = this.props;

    if (!showHeader) return null;

    const headerStyles = header({ theme });
    const titleStyles = title({ theme });

    return (
      <div className={headerStyles}>
        <div className={titleStyles}>
          <Text variant="h3" size="lg">
            {title || 'Comments'}
            {commentCount !== undefined && ` (${commentCount})`}
          </Text>
        </div>
      </div>
    );
  }

  /**
   * Renders comment item
   * @param {ICommentItem} comment - Comment data
   * @returns {ReactNode} Comment component
   */
  private renderComment = (comment: ICommentItem): ReactNode => {
    const { theme, showAvatars, showTimestamps } = this.props;
    const { activeCommentId } = this.state;

    const isActive = comment.id === activeCommentId;
    const commentItemStyles = commentItem({ theme, isActive });
    const commentAvatarStyles = commentAvatar({ theme });
    const commentContentStyles = commentContent({ theme });
    const commentAuthorStyles = commentAuthor({ theme });
    const commentTextStyles = commentText({ theme });
    const commentMetaStyles = commentMeta({ theme });

    return (
      <div
        key={comment.id}
        className={commentItemStyles}
        onClick={() => this.handleCommentClick(comment.id)}
        role="button"
        tabIndex={0}
        aria-label={`Comment by ${comment.authorName}`}
        aria-selected={isActive}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleCommentClick(comment.id);
          }
        }}
      >
        {showAvatars && (
          <div className={commentAvatarStyles}>
            <Avatar
              src={comment.avatar}
              alt={comment.authorName}
              size="sm"
              variant="circle"
            />
          </div>
        )}
        <div className={commentContentStyles}>
          <div className={commentAuthorStyles}>
            <Text variant="body1" weight="medium">
              {comment.authorName}
            </Text>
          </div>
          <div className={commentTextStyles}>
            <Text variant="body2">
              {comment.content}
            </Text>
          </div>
          {showTimestamps && comment.timestamp && (
            <div className={commentMetaStyles}>
              <Text variant="caption" color="secondary">
                {comment.timestamp}
              </Text>
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Renders comment list
   * @returns {ReactNode} Comment list component
   */
  private renderCommentList(): ReactNode {
    const { theme, comments, hasMoreComments } = this.props;
    const commentListStyles = commentList({ theme });

    if (!comments || comments.length === 0) {
      return this.renderEmpty();
    }

    return (
      <div className={commentListStyles}>
        {comments.map((comment) => this.renderComment(comment))}

        {hasMoreComments && (
          <Container
            variant="default"
            style={{
              textAlign: 'center',
              padding: theme.spacing.md,
              marginTop: theme.spacing.md,
              border: `1px solid ${theme.colors.border.light}`,
              borderRadius: theme.radius.md
            }}
          >
            <Text
              variant="body2"
              color="primary"
              onClick={this.handleLoadMore}
              style={{ cursor: 'pointer' }}
            >
              Load more comments
            </Text>
          </Container>
        )}
      </div>
    );
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { theme, className, testId, isLoading, children } = this.props;

    const panelStyles = createCommentPanelStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    return (
      <div className={cx(panelStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderCommentList()}
        {children}
      </div>
    );
  }
}

export default PureCommentPanel;
