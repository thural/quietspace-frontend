/**
 * PostMessageCard Component - Enterprise Business Logic Container
 * 
 * Business logic container for post message card functionality that orchestrates
 * the pure UI post message card components with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post message card business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles post message card flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPostMessageCardProps,
  IPostMessageCardState,
  IPostData
} from '../../interfaces/IPostMessageCard';
import { createPostMessageCardStyles } from '../../styles/PostMessageCard.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * PostMessageCard class component with enterprise patterns
 * 
 * This component contains ALL business logic for post message cards:
 * - Service integration and post message card calls
 * - State management for post message card flow
 * - Error handling and validation
 * - Mock post message card for development
 */
class PostMessageCard extends PureComponent<IPostMessageCardProps, IPostMessageCardState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPostMessageCardProps> = {
    lineClamp: 7,
    className: '',
    testId: 'post-message-card'
  };

  /**
   * Constructor with proper initialization
   * @param {IPostMessageCardProps} props - Component props
   */
  constructor(props: IPostMessageCardProps) {
    super(props);

    this.state = {
      post: null,
      isLoading: false,
      isError: false,
      error: null
    };

    // Explicit method binding for enterprise patterns
    this.handleClick = this.handleClick.bind(this);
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
  public override componentDidUpdate(prevProps: IPostMessageCardProps): void {
    // Handle prop changes
    if (prevProps.postId !== this.props.postId) {
      this.setState({ post: null }, () => {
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
      throw new Error('PostMessageCard: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads post data from service or mock
   */
  private loadPostData = async (): Promise<void> => {
    const { postService, postId } = this.props;

    if (!postId) return;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load post data
      let postData: any;

      if (postService) {
        postData = await postService.getPost(postId);
      } else {
        // Mock post data for development
        postData = await this.mockPostData(postId);
      }

      // Update state
      this.setState({
        post: postData,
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
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadPostData();
  };

  /**
   * Mock post data for development
   * @param {string} postId - Post ID
   * @returns {Promise<IPostData>} Promise that resolves with enhanced post data
   */
  private mockPostData = async (postId: string): Promise<IPostData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      id: postId,
      title: `Mock Post Title ${postId}`,
      content: `This is mock post content for post ${postId}. It contains sample text to demonstrate the post message card functionality with proper line clamping and responsive design.`,
      author: {
        id: `user-${postId}`,
        name: `User ${postId}`,
        avatar: `https://picsum.photos/seed/user${postId}/40/40.jpg`
      },
      createdAt: new Date(Date.now() - Math.random() * 86400000).toISOString(),
      likeCount: Math.floor(Math.random() * 100),
      shareCount: Math.floor(Math.random() * 20),
      commentCount: Math.floor(Math.random() * 50),
      isLiked: Math.random() > 0.5,
      tags: ['mock', 'development', 'test'],
      media: [
        {
          id: `media-${postId}`,
          type: 'image' as const,
          url: `https://picsum.photos/seed/post${postId}/400/300.jpg`,
          thumbnail: `https://picsum.photos/seed/post${postId}/100/75.jpg`
        }
      ]
    };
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
        height: '200px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="md" />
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
    const { theme, lineClamp } = this.props;
    const { post } = this.state;

    if (!post) return null;

    return (
      <Container variant="default" style={{ padding: theme.spacing.md }}>
        <Text variant="body2" style={{
          lineHeight: 1.6,
          display: '-webkit-box',
          WebkitLineClamp: lineClamp,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          WebkitBoxOrient: 'vertical'
        }}>
          {post.content}
        </Text>
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children, style } = this.props;
    const { post, isLoading, isError } = this.state;

    const containerStyles = createPostMessageCardStyles({ theme });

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
        style={{ ...style }}
        onClick={this.handleClick}
      >
        {this.renderContent()}
        {children}
      </div>
    );
  }
}

export default PostMessageCard;
