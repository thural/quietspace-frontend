/**
 * PostReplyCard Component - Enterprise Business Logic Container
 * 
 * Business logic container for post reply card functionality that orchestrates
 * the pure UI post reply card components with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post reply card business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles post reply card flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPostReplyCardProps,
  IPostReplyCardState,
  IPostData
} from '../../interfaces/IPostReplyCard';
import { createPostReplyCardStyles } from '../../styles/PostReplyCard.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * PostReplyCard class component with enterprise patterns
 * 
 * This component contains ALL business logic for post reply cards:
 * - Service integration and post reply card calls
 * - State management for post reply card flow
 * - Error handling and validation
 * - Mock post reply card for development
 */
class PostReplyCard extends PureComponent<IPostReplyCardProps, IPostReplyCardState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPostReplyCardProps> = {
    showActions: true,
    variant: 'default',
    className: '',
    testId: 'post-reply-card'
  };

  /**
   * Constructor with proper initialization
   * @param {IPostReplyCardProps} props - Component props
   */
  constructor(props: IPostReplyCardProps) {
    super(props);

    this.state = {
      post: props.post || null,
      isLoading: false,
      isError: false,
      error: null,
      isLiked: false,
      likeCount: 0,
      replyCount: 0
    };

    // Explicit method binding for enterprise patterns
    this.handleClick = this.handleClick.bind(this);
    this.handleLike = this.handleLike.bind(this);
    this.handleReply = this.handleReply.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load post data
    this.loadPostData();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IPostReplyCardProps): void {
    // Handle prop changes
    if (prevProps.post !== this.props.post) {
      this.setState({ post: this.props.post }, () => {
        this.loadPostData();
      });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PostReplyCard: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads post data from service or mock
   */
  private loadPostData = async (): Promise<void> => {
    const { post, postService } = this.props;

    if (!post) return;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load post data
      let postData: any;

      if (postService) {
        postData = await postService.getPost(post.id);
      } else {
        // Mock post data for development
        postData = await this.mockPostData(post);
      }

      // Update state
      this.setState({
        post: postData,
        isLiked: postData.isLiked || false,
        likeCount: postData.likeCount || 0,
        replyCount: postData.replyCount || 0,
        isLoading: false
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load post data';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles card click
   */
  private handleClick = (): void => {
    const { post, onClick } = this.props;

    if (!post) return;

    // Notify parent
    if (onClick) {
      onClick(post.id);
    }
  };

  /**
   * Handles like action
   */
  private handleLike = async (): Promise<void> => {
    const { post, postService, onLike } = this.props;

    if (!post) return;

    try {
      if (postService) {
        if (this.state.isLiked) {
          await postService.unlikePost(post.id);
        } else {
          await postService.likePost(post.id);
        }
      } else {
        // Mock like action for development
        this.mockLikeAction(post.id);
      }

      // Update local state
      this.setState((prevState: IPostReplyCardState) => ({
        isLiked: !prevState.isLiked,
        likeCount: prevState.isLiked ? prevState.likeCount - 1 : prevState.likeCount + 1
      }));

      // Notify parent
      if (onLike) {
        onLike(post.id, !this.state.isLiked);
      }

    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  /**
   * Handles reply action
   */
  private handleReply = (): void => {
    const { post, onReply } = this.props;

    if (!post) return;

    // Notify parent
    if (onReply) {
      onReply(post.id);
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadPostData();
  };

  /**
   * Mock post data for development
   * @param {IPostData} post - Post data to enhance
   * @returns {Promise<IPostData>} Promise that resolves with enhanced post data
   */
  private mockPostData = async (post: IPostData): Promise<IPostData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
      ...post,
      isLiked: Math.random() > 0.5,
      likeCount: Math.floor(Math.random() * 50),
      replyCount: Math.floor(Math.random() * 20)
    };
  };

  /**
   * Mock like action for development
   * @param {string} postId - Post ID
   */
  private mockLikeAction = (postId: string): void => {
    console.log(`Mock toggle like for post: ${postId}`);
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '120px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;
    const { error } = this.state;

    return (
      <div style={{
        padding: theme.spacing.sm,
        background: theme.colors.semantic.error,
        color: theme.colors.text.inverse,
        borderRadius: theme.radius.md,
        textAlign: 'center'
      }}>
        <Text variant="body2">
          {error || 'An error occurred'}
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            marginTop: theme.spacing.xs,
            padding: theme.spacing.xs,
            background: 'transparent',
            color: theme.colors.text.inverse,
            border: `1px solid ${theme.colors.text.inverse}`,
            borderRadius: theme.radius.sm,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.xs
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  /**
   * Renders content section
   * @returns {ReactNode} Content component
   */
  private renderContent(): ReactNode {
    const { theme } = this.props;
    const { post } = this.state;

    if (!post) return null;

    return (
      <Container variant="default" style={{ padding: theme.spacing.md }}>
        <Text variant="body2" style={{ marginBottom: theme.spacing.sm }}>
          {post.content}
        </Text>
        {post.author && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginTop: theme.spacing.md,
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary
          }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: post.author.avatar
                ? `url(${post.author.avatar}) center/cover`
                : theme.colors.background.secondary,
              marginRight: theme.spacing.sm
            }} />
            <Text variant="caption">
              {post.author.name}
            </Text>
          </div>
        )}
      </Container>
    );
  }

  /**
   * Renders actions section
   * @returns {ReactNode} Actions component
   */
  private renderActions(): ReactNode {
    const { theme, showActions } = this.props;
    const { isLiked, likeCount, replyCount } = this.state;

    if (!showActions) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <button
          onClick={this.handleLike}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            padding: theme.spacing.sm,
            background: 'transparent',
            color: isLiked ? theme.colors.brand['500'] : theme.colors.text.secondary,
            border: 'none',
            borderRadius: theme.radius.sm,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.sm
          }}
        >
          {isLiked ? '❤️' : '🤍'} {likeCount}
        </button>
        <button
          onClick={this.handleReply}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.sm,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.sm
          }}
        >
          💬 {replyCount}
        </button>
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { post, isLoading, isError } = this.state;

    const containerStyles = createPostReplyCardStyles({ theme });

    if (!post) {
      return (
        <div className={cx(containerStyles, className)} data-testid={testId}>
          <Container variant="default" style={{
            padding: theme.spacing.lg,
            textAlign: 'center'
          }}>
            <Text variant="body2" color="secondary">
              No post data available
            </Text>
          </Container>
        </div>
      );
    }

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div
        className={cx(containerStyles, className)}
        data-testid={testId}
        onClick={this.handleClick}
        style={{ cursor: 'pointer' }}
      >
        {this.renderContent()}
        {this.renderActions()}
        {children}
      </div>
    );
  }
}

export default PostReplyCard;
