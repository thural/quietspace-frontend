/**
 * PureFeedContainer Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for feed container with no business logic.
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
  IPureFeedContainerProps,
  IPureFeedContainerState,
  IFeedItem
} from './interfaces/IPureFeedContainer';
import {
  createFeedContainerStyles,
  container,
  header,
  title,
  headerActions,
  createPostButton,
  refreshButton,
  feedContent,
  feedItem,
  postTitle,
  postContent,
  postMeta,
  emptyState,
  loadingOverlay,
  createFormOverlay,
  createFormContent
} from './styles/PureFeedContainer.styles';

import Container from '../../layout/Container';
import { Text } from '../../typography/Text';
import { LoadingSpinner } from '../../feedback/LoadingSpinner';

/**
 * PureFeedContainer class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All feed logic is handled by the parent container.
 */
class PureFeedContainer extends PureComponent<IPureFeedContainerProps, IPureFeedContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureFeedContainerProps> = {
    showHeader: true,
    showCreateButton: true,
    showRefreshButton: true,
    layout: 'default',
    className: '',
    testId: 'pure-feed-container'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureFeedContainerProps} props - Component props
   */
  constructor(props: IPureFeedContainerProps) {
    super(props);

    this.state = {
      activePostId: null
    };

    // Explicit method binding for enterprise patterns
    this.handlePostClick = this.handlePostClick.bind(this);
    this.handleCreatePost = this.handleCreatePost.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
    this.handleCloseCreateForm = this.handleCloseCreateForm.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IPureFeedContainerProps): void {
    // Handle prop changes
    if (prevProps.showCreateForm !== this.props.showCreateForm) {
      // Handle form overlay changes
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureFeedContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles post click events
   * @param {string} postId - Post ID
   */
  private handlePostClick = (postId: string): void => {
    this.setState({ activePostId: postId });

    // Notify parent of post selection
    if (this.props.onPostSelect) {
      this.props.onPostSelect(postId);
    }
  };

  /**
   * Handles create post button click
   */
  private handleCreatePost = (): void => {
    // Notify parent of create post request
    if (this.props.onCreatePost) {
      this.props.onCreatePost();
    }
  };

  /**
   * Handles refresh button click
   */
  private handleRefresh = (): void => {
    // Notify parent of refresh request
    if (this.props.onRefresh) {
      this.props.onRefresh();
    }
  };

  /**
   * Handles close create form overlay
   */
  private handleCloseCreateForm = (): void => {
    // Notify parent to close create form
    if (this.props.onCloseCreateForm) {
      this.props.onCloseCreateForm();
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
   * Renders empty state
   * @returns {ReactNode} Empty state component
   */
  private renderEmpty(): ReactNode {
    const { theme, emptyMessage } = this.props;
    const emptyStyles = emptyState({ theme });

    return (
      <div className={emptyStyles}>
        <Text variant="body2" color="secondary">
          {emptyMessage || 'No posts in your feed yet'}
        </Text>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, title, showHeader, showCreateButton, showRefreshButton, postCount } = this.props;

    if (!showHeader) return null;

    const headerStyles = header({ theme });
    const titleStyles = title({ theme });
    const headerActionsStyles = headerActions({ theme });
    const createPostButtonStyles = createPostButton({ theme });
    const refreshButtonStyles = refreshButton({ theme });

    return (
      <div className={headerStyles}>
        <div className={titleStyles}>
          <Text variant="h2" size="xl">
            {title || 'Your Feed'}
            {postCount !== undefined && ` (${postCount})`}
          </Text>
        </div>
        <div className={headerActionsStyles}>
          {showCreateButton && (
            <button
              className={createPostButtonStyles}
              onClick={this.handleCreatePost}
              aria-label="Create new post"
            >
              Create Post
            </button>
          )}
          {showRefreshButton && (
            <button
              className={refreshButtonStyles}
              onClick={this.handleRefresh}
              aria-label="Refresh feed"
            >
              Refresh
            </button>
          )}
        </div>
      </div>
    );
  }

  /**
   * Renders create form overlay
   * @returns {ReactNode} Create form component
   */
  private renderCreateForm(): ReactNode {
    const { theme, showCreateForm } = this.props;

    if (!showCreateForm) return null;

    const formOverlayStyles = createFormOverlay({ theme });
    const formContentStyles = createFormContent({ theme });

    return (
      <div className={formOverlayStyles}>
        <div className={formContentStyles}>
          <Text variant="h3" size="lg" style={{ marginBottom: theme.spacing.md }}>
            Create Post
          </Text>
          <Text variant="body2" color="secondary">
            Post form content would go here
          </Text>
          <Container
            variant="default"
            style={{
              marginTop: theme.spacing.lg,
              textAlign: 'right'
            }}
          >
            <button
              onClick={this.handleCloseCreateForm}
              style={{
                padding: theme.spacing.sm,
                background: theme.colors.text.secondary,
                color: theme.colors.text.inverse,
                border: 'none',
                borderRadius: theme.radius.md,
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </Container>
        </div>
      </div>
    );
  }

  /**
   * Renders post item
   * @param {IFeedItem} post - Post data
   * @param {number} index - Post index
   * @returns {ReactNode} Post component
   */
  private renderPost = (post: IFeedItem, index: number): ReactNode => {
    const { theme } = this.props;
    const { activePostId } = this.state;

    const isActive = post.id === activePostId;
    const feedItemStyles = feedItem({ theme, isActive });
    const postTitleStyles = postTitle({ theme });
    const postContentStyles = postContent({ theme });
    const postMetaStyles = postMeta({ theme });

    return (
      <div
        key={post.id || index}
        className={feedItemStyles}
        onClick={() => this.handlePostClick(post.id)}
        role="button"
        tabIndex={0}
        aria-label={`Post: ${post.title || 'Untitled Post'}`}
        aria-selected={isActive}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handlePostClick(post.id);
          }
        }}
      >
        <div className={postTitleStyles}>
          <Text variant="h4" weight="medium">
            {post.title || 'Untitled Post'}
          </Text>
        </div>
        <div className={postContentStyles}>
          <Text variant="body2">
            {post.content || 'No content'}
          </Text>
        </div>
        {post.authorName && (
          <div className={postMetaStyles}>
            <Text variant="caption" color="secondary">
              By {post.authorName}
            </Text>
            {post.timestamp && (
              <Text variant="caption" color="secondary">
                • {post.timestamp}
              </Text>
            )}
          </div>
        )}
      </div>
    );
  };

  /**
   * Renders feed content
   * @returns {ReactNode} Feed content component
   */
  private renderFeedContent(): ReactNode {
    const { theme, posts, children } = this.props;
    const feedContentStyles = feedContent({ theme });

    if (!posts || posts.length === 0) {
      return this.renderEmpty();
    }

    return (
      <div className={feedContentStyles}>
        {children || (
          posts.map((post, index) => this.renderPost(post, index))
        )}
      </div>
    );
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, isLoading, layout } = this.props;

    const containerStyles = createFeedContainerStyles({ theme, layout });

    if (isLoading) {
      return this.renderLoading();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderFeedContent()}
        {this.renderCreateForm()}
      </div>
    );
  }
}

export default PureFeedContainer;
