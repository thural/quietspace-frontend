/**
 * PostCardContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for post card functionality that orchestrates
 * the pure UI post card components with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post card business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles post card flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPostCardContainerProps,
  IPostCardContainerState
} from '../interfaces/IPostCardContainer';
import { createPostCardContainerStyles } from '../styles/PostCardContainer.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * PostCardContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for post cards:
 * - Service integration and post card calls
 * - State management for post card flow
 * - Error handling and validation
 * - Mock post card for development
 */
class PostCardContainer extends PureComponent<IPostCardContainerProps, IPostCardContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPostCardContainerProps> = {
    showHeader: true,
    showActions: true,
    showComments: true,
    showShare: true,
    layout: 'default',
    className: '',
    testId: 'post-card-container'
  };

  /**
   * Constructor with proper initialization
   * @param {IPostCardContainerProps} props - Component props
   */
  constructor(props: IPostCardContainerProps) {
    super(props);

    this.state = {
      postData: null,
      isLoading: false,
      isError: false,
      error: null,
      isEditing: false,
      isDeleting: false,
      isLiking: false,
      isSharing: false,
      likeCount: 0,
      commentCount: 0,
      shareCount: 0,
      isLiked: false
    };

    // Explicit method binding for enterprise patterns
    this.handleLike = this.handleLike.bind(this);
    this.handleUnlike = this.handleUnlike.bind(this);
    this.handleComment = this.handleComment.bind(this);
    this.handleShare = this.handleShare.bind(this);
    this.handleEdit = this.handleEdit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load post card data
    this.loadPostCardData();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IPostCardContainerProps): void {
    // Handle prop changes
    if (prevProps.postId !== this.props.postId) {
      this.loadPostCardData();
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PostCardContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads post card data from service or mock
   */
  private loadPostCardData = async (): Promise<void> => {
    const { postId, postService, onPostLoad } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load post card data
      let postCardData: any;

      if (postService) {
        postCardData = await postService.getPost(postId);
      } else {
        // Mock post card data for development
        postCardData = await this.mockPostCardData();
      }

      // Update state
      this.setState({
        postData: postCardData,
        likeCount: postCardData.likeCount || 0,
        commentCount: postCardData.commentCount || 0,
        shareCount: postCardData.shareCount || 0,
        isLiked: postCardData.isLiked || false,
        isLoading: false
      });

      // Callbacks
      if (onPostLoad) {
        onPostLoad(postCardData);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load post';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles like action
   */
  private handleLike = async (): Promise<void> => {
    const { postId, postService, onLike } = this.props;

    if (this.state.isLiking) return;

    this.setState({ isLiking: true });

    try {
      if (postService) {
        await postService.likePost(postId);
      } else {
        // Mock like for development
        this.mockLikePost(postId);
      }

      // Update local state
      this.setState((prevState: IPostCardContainerState) => ({
        isLiked: true,
        likeCount: prevState.likeCount + 1,
        isLiking: false
      }));

      // Notify parent
      if (onLike) {
        onLike(postId);
      }

    } catch (error) {
      console.error('Failed to like post:', error);
      this.setState({ isLiking: false });
    }
  };

  /**
   * Handles unlike action
   */
  private handleUnlike = async (): Promise<void> => {
    const { postId, postService, onUnlike } = this.props;

    if (this.state.isLiking) return;

    this.setState({ isLiking: true });

    try {
      if (postService) {
        await postService.unlikePost(postId);
      } else {
        // Mock unlike for development
        this.mockUnlikePost(postId);
      }

      // Update local state
      this.setState((prevState: IPostCardContainerState) => ({
        isLiked: false,
        likeCount: Math.max(0, prevState.likeCount - 1),
        isLiking: false
      }));

      // Notify parent
      if (onUnlike) {
        onUnlike(postId);
      }

    } catch (error) {
      console.error('Failed to unlike post:', error);
      this.setState({ isLiking: false });
    }
  };

  /**
   * Handles comment action
   */
  private handleComment = (): void => {
    // Notify parent of comment action
    if (this.props.onComment) {
      this.props.onComment(this.props.postId);
    }
  };

  /**
   * Handles share action
   */
  private handleShare = async (): Promise<void> => {
    const { postId, postService, onShare } = this.props;

    if (this.state.isSharing) return;

    this.setState({ isSharing: true });

    try {
      if (postService) {
        await postService.sharePost(postId);
      } else {
        // Mock share for development
        this.mockSharePost(postId);
      }

      // Update local state
      this.setState((prevState: IPostCardContainerState) => ({
        shareCount: prevState.shareCount + 1,
        isSharing: false
      }));

      // Notify parent
      if (onShare) {
        onShare(postId);
      }

    } catch (error) {
      console.error('Failed to share post:', error);
      this.setState({ isSharing: false });
    }
  };

  /**
   * Handles edit action
   */
  private handleEdit = (): void => {
    this.setState({ isEditing: true });

    // Notify parent of edit action
    if (this.props.onEdit) {
      this.props.onEdit(this.props.postId);
    }
  };

  /**
   * Handles delete action
   */
  private handleDelete = async (): Promise<void> => {
    const { postId, postService, onDelete } = this.props;

    if (this.state.isDeleting) return;

    this.setState({ isDeleting: true });

    try {
      if (postService) {
        await postService.deletePost(postId);
      } else {
        // Mock delete for development
        this.mockDeletePost(postId);
      }

      // Notify parent
      if (onDelete) {
        onDelete(postId);
      }

    } catch (error) {
      console.error('Failed to delete post:', error);
      this.setState({ isDeleting: false });
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadPostCardData();
  };

  /**
   * Handles refresh
   */
  private handleRefresh = (): void => {
    this.loadPostCardData();

    // Notify parent
    if (this.props.onRefresh) {
      this.props.onRefresh();
    }
  };

  /**
   * Mock post card data for development
   * @returns {Promise<Object>} Mock post card data
   */
  private mockPostCardData = async (): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      id: this.props.postId || 'post-1',
      title: 'Sample Post Title',
      content: 'This is a sample post content for demonstration purposes.',
      author: {
        id: 'user-1',
        name: 'John Doe',
        avatar: 'https://i.pravatar.cc/150?u=johndoe'
      },
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      likeCount: 42,
      commentCount: 8,
      shareCount: 3,
      isLiked: false,
      tags: ['sample', 'demo', 'enterprise'],
      images: [],
      videos: [],
      attachments: []
    };
  };

  /**
   * Mock like post for development
   * @param {string} postId - Post ID
   */
  private mockLikePost = (postId: string): void => {
    console.log(`Mock like post: ${postId}`);
  };

  /**
   * Mock unlike post for development
   * @param {string} postId - Post ID
   */
  private mockUnlikePost = (postId: string): void => {
    console.log(`Mock unlike post: ${postId}`);
  };

  /**
   * Mock share post for development
   * @param {string} postId - Post ID
   */
  private mockSharePost = (postId: string): void => {
    console.log(`Mock share post: ${postId}`);
  };

  /**
   * Mock delete post for development
   * @param {string} postId - Post ID
   */
  private mockDeletePost = (postId: string): void => {
    console.log(`Mock delete post: ${postId}`);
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
        height: '400px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        padding: theme.spacing.xl,
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text variant="h3" color="error">
          Post Error
        </Text>
        <Text variant="body2" color="secondary">
          Failed to load post. Please try again later.
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, showHeader, title } = this.props;
    const { postData } = this.state;

    if (!showHeader || !postData) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Text variant="h3" size="lg">
          {title || postData.title}
        </Text>
        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
          <button
            onClick={this.handleEdit}
            style={{
              padding: theme.spacing.sm,
              background: 'transparent',
              color: theme.colors.text.primary,
              border: `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            Edit
          </button>
          <button
            onClick={this.handleDelete}
            disabled={this.state.isDeleting}
            style={{
              padding: theme.spacing.sm,
              background: theme.colors.semantic.error,
              color: theme.colors.text.inverse,
              border: 'none',
              borderRadius: theme.radius.md,
              cursor: this.state.isDeleting ? 'not-allowed' : 'pointer'
            }}
          >
            {this.state.isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </Container>
    );
  }

  /**
   * Renders post content
   * @returns {ReactNode} Post content component
   */
  private renderPostContent(): ReactNode {
    const { theme } = this.props;
    const { postData } = this.state;

    if (!postData) return null;

    return (
      <Container variant="default" style={{ padding: theme.spacing.lg }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing.md, marginBottom: theme.spacing.lg }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: `url(${postData.author.avatar}) center/cover`,
            flexShrink: 0
          }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.sm }}>
              <Text variant="h4" size="md" weight="medium">
                {postData.author.name}
              </Text>
              <Text variant="caption" color="secondary">
                {new Date(postData.createdAt).toLocaleDateString()}
              </Text>
            </div>
            <Text variant="body1" style={{ marginBottom: theme.spacing.md }}>
              {postData.content}
            </Text>
            {postData.tags && postData.tags.length > 0 && (
              <div style={{ display: 'flex', gap: theme.spacing.sm, flexWrap: 'wrap' }}>
                {postData.tags.map((tag: string, index: number) => (
                  <span
                    key={index}
                    style={{
                      padding: theme.spacing.xs,
                      background: theme.colors.background.secondary,
                      color: theme.colors.text.secondary,
                      borderRadius: theme.radius.sm,
                      fontSize: theme.typography.fontSize.sm
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    );
  }

  /**
   * Renders actions section
   * @returns {ReactNode} Actions component
   */
  private renderActions(): ReactNode {
    const { theme, showActions } = this.props;
    const { isLiked, likeCount, commentCount, shareCount, isLiking, isSharing } = this.state;

    if (!showActions) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderTop: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center'
      }}>
        <button
          onClick={isLiked ? this.handleUnlike : this.handleLike}
          disabled={isLiking}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            padding: theme.spacing.sm,
            background: 'transparent',
            color: isLiked ? theme.colors.brand['500'] : theme.colors.text.secondary,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: isLiking ? 'not-allowed' : 'pointer'
          }}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span>
          <Text variant="body2">
            {likeCount}
          </Text>
        </button>

        <button
          onClick={this.handleComment}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            padding: theme.spacing.sm,
            background: 'transparent',
            color: theme.colors.text.secondary,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          <span>💬</span>
          <Text variant="body2">
            {commentCount}
          </Text>
        </button>

        <button
          onClick={this.handleShare}
          disabled={isSharing}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.xs,
            padding: theme.spacing.sm,
            background: 'transparent',
            color: theme.colors.text.secondary,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: isSharing ? 'not-allowed' : 'pointer'
          }}
        >
          <span>🔄</span>
          <Text variant="body2">
            {shareCount}
          </Text>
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
    const { isLoading, isError } = this.state;

    const containerStyles = createPostCardContainerStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderPostContent()}
        {this.renderActions()}
        {children}
      </div>
    );
  }
}

export default PostCardContainer;
