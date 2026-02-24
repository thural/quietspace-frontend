/**
 * PostCardBase Component - Enterprise Business Logic Container
 * 
 * Business logic container for post card base functionality that orchestrates
 * the pure UI post card base components with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post card base business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles post card base flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPostCardBaseProps,
  IPostCardBaseState,
  IPostData
} from '../../interfaces/IPostCardBase';
import { createPostCardBaseStyles } from '../../styles/PostCardBase.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * PostCardBase class component with enterprise patterns
 * 
 * This component contains ALL business logic for post card bases:
 * - Service integration and post card base calls
 * - State management for post card base flow
 * - Error handling and validation
 * - Mock post card base for development
 */
class PostCardBase extends PureComponent<IPostCardBaseProps, IPostCardBaseState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPostCardBaseProps> = {
    lineClamp: 5,
    className: '',
    testId: 'post-card-base'
  };

  /**
   * Constructor with proper initialization
   * @param {IPostCardBaseProps} props - Component props
   */
  constructor(props: IPostCardBaseProps) {
    super(props);

    this.state = {
      post: props.post || null,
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
  public override componentDidUpdate(prevProps: IPostCardBaseProps): void {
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
      throw new Error('PostCardBase: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads post data from service or mock
   */
  private loadPostData = async (): Promise<void> => {
    const { postService, post } = this.props;

    if (!post) return;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load post data
      let postData: any;

      if (postService) {
        postData = await postService.getPost(post.id);
      } else {
        // Mock post data for development
        postData = await this.mockPostData(post.id);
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
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
      id: postId,
      title: `Mock Post Title ${postId}`,
      content: `This is mock post content for post ${postId}. It contains sample text to demonstrate the post card base functionality with proper line clamping and responsive design.`,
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
        height: '150px',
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
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme } = this.props;
    const { post } = this.state;

    if (!post) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.md }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: post.author?.avatar
              ? `url(${post.author.avatar}) center/cover`
              : theme.colors.background.secondary,
            marginRight: theme.spacing.md
          }} />
          <div>
            <Text variant="h4" size="sm" weight="medium">
              {post.author?.name || 'Unknown Author'}
            </Text>
            <Text variant="caption" color="secondary">
              {post.createdAt && new Date(post.createdAt).toLocaleDateString()}
            </Text>
          </div>
        </div>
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

    const containerStyles = createPostCardBaseStyles({ theme });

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
        style={{ ...style }}
        onClick={this.handleClick}
      >
        {this.renderHeader()}
        {this.renderContent()}
        {children}
      </div>
    );
  }
}

export default PostCardBase;
