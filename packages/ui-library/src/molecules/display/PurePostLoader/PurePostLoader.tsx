/**
 * PurePostLoader Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for post loading with no business logic.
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
  IPurePostLoaderProps,
  IPurePostLoaderState,
  IPostData,
  ICommentData
} from './interfaces/IPurePostLoader';
import {
  createPostLoaderStyles,
  container,
  postContent,
  postHeader,
  postTitle,
  postMeta,
  loadingOverlay,
  errorContainer,
  emptyState
} from './styles/PurePostLoader.styles';

import Container from '../../layout/Container';
import { Text } from '../../typography/Text';
import { LoadingSpinner } from '../../feedback/LoadingSpinner';
import { ErrorFallback } from '../../feedback/ErrorFallback';

/**
 * PurePostLoader class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All post loading logic is handled by the parent container.
 */
class PurePostLoader extends PureComponent<IPurePostLoaderProps, IPurePostLoaderState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPurePostLoaderProps> = {
    showComments: true,
    className: '',
    testId: 'pure-post-loader'
  };

  /**
   * Constructor with proper initialization
   * @param {IPurePostLoaderProps} props - Component props
   */
  constructor(props: IPurePostLoaderProps) {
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
      throw new Error('PurePostLoader: theme prop is required for enterprise consistency');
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
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme, error, onRetry } = this.props;
    const errorStyles = errorContainer({ theme });

    return (
      <div className={errorStyles}>
        <ErrorFallback
          error={error || 'Failed to load post'}
          onRetry={onRetry}
          variant="compact"
        />
      </div>
    );
  }

  /**
   * Renders empty state
   * @returns {ReactNode} Empty state component
   */
  private renderEmpty(): ReactNode {
    const { theme } = this.props;
    const emptyStyles = emptyState({ theme });

    return (
      <div className={emptyStyles}>
        <Text variant="body2" color="secondary">
          No content available
        </Text>
      </div>
    );
  }

  /**
   * Renders post content
   * @returns {ReactNode} Post content component
   */
  private renderPostContent(): ReactNode {
    const { theme, post, children } = this.props;
    const { activeCommentId } = this.state;

    if (!post) return null;

    const containerStyles = container({ theme });
    const contentStyles = postContent({ theme });
    const headerStyles = postHeader({ theme });
    const titleStyles = postTitle({ theme });
    const metaStyles = postMeta({ theme });

    return (
      <div className={containerStyles}>
        <div className={contentStyles}>
          <div className={headerStyles}>
            <h1 className={titleStyles}>{post.title}</h1>
            <div className={metaStyles}>
              <Text variant="caption" color="secondary">
                By {post.authorName} • {new Date(post.createdAt).toLocaleDateString()}
              </Text>
            </div>
          </div>

          <div className={contentStyles}>
            <Text variant="body1">
              {post.content}
            </Text>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className={contentStyles}>
              {post.tags.map((tag: string, index: number) => (
                <Text
                  key={index}
                  variant="caption"
                  color="secondary"
                  style={{ marginRight: theme.spacing.sm }}
                >
                  #{tag}
                </Text>
              ))}
            </div>
          )}

          {children && (
            <div className={contentStyles}>
              {React.Children.map(children, (child, index) => (
                <div key={index}>
                  {child}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  /**
   * Renders comments section
   * @returns {ReactNode} Comments component
   */
  private renderComments(): ReactNode {
    const { theme, comments, showComments, hasMoreComments } = this.props;
    const { activeCommentId } = this.state;

    if (!showComments || !comments || comments.length === 0) {
      return null;
    }

    const contentStyles = postContent({ theme });

    return (
      <div className={contentStyles}>
        <Container variant="default">
          <Text variant="h3" size="lg">
            Comments ({comments.length})
          </Text>

          {comments.map((comment: ICommentData) => (
            <Container
              key={comment.id}
              variant="default"
              style={{
                marginBottom: theme.spacing.md,
                padding: theme.spacing.md,
                borderLeft: activeCommentId === comment.id
                  ? `3px solid ${theme.colors.brand['500']}`
                  : `1px solid ${theme.colors.border.light}`
              }}
              onClick={() => this.handleCommentClick(comment.id)}
            >
              <Text variant="body1" weight="medium">
                {comment.authorName}
              </Text>
              <Text variant="body2" color="secondary">
                {new Date(comment.createdAt).toLocaleDateString()}
              </Text>
              <Text variant="body1" style={{ marginTop: theme.spacing.sm }}>
                {comment.content}
              </Text>
            </Container>
          ))}

          {hasMoreComments && (
            <div
              style={{
                textAlign: 'center',
                padding: theme.spacing.md,
                border: `1px solid ${theme.colors.border.light}`,
                borderRadius: theme.radius.md,
                marginTop: theme.spacing.md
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
            </div>
          )}
        </Container>
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { theme, className, testId, isLoading, isError, error, post } = this.props;

    const containerStyles = createPostLoaderStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    if (!post) {
      return this.renderEmpty();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderPostContent()}
        {this.renderComments()}
      </div>
    );
  }
}

export default PurePostLoader;
