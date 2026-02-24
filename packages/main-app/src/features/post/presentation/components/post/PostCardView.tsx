/**
 * PostCardView Component - Enterprise Business Logic Container
 * 
 * Business logic container for post card view functionality that orchestrates
 * the pure UI post card view components with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post card view business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles post card view flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPostCardViewProps,
  IPostCardViewState,
  IPostData
} from '../../interfaces/IPostCardView';
import { createPostCardViewStyles } from '../../styles/PostCardView.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * PostCardView class component with enterprise patterns
 * 
 * This component contains ALL business logic for post card views:
 * - Service integration and post card view calls
 * - State management for post card view flow
 * - Error handling and validation
 * - Mock post card view for development
 */
class PostCardView extends PureComponent<IPostCardViewProps, IPostCardViewState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPostCardViewProps> = {
    isBaseCard: false,
    isMenuHidden: false,
    variant: 'default',
    className: '',
    testId: 'post-card-view'
  };

  /**
   * Constructor with proper initialization
   * @param {IPostCardViewProps} props - Component props
   */
  constructor(props: IPostCardViewProps) {
    super(props);

    this.state = {
      post: props.post || null,
      isLoading: false,
      isError: false,
      error: null,
      isLiked: false,
      likeCount: 0,
      isBookmarked: false,
      shareCount: 0,
      commentCount: 0,
      showMenu: false
    };

    // Explicit method binding for enterprise patterns
    this.handleClick = this.handleClick.bind(this);
    this.handleLike = this.handleLike.bind(this);
    this.handleBookmark = this.handleBookmark.bind(this);
    this.handleShare = this.handleShare.bind(this);
    this.handleComment = this.handleComment.bind(this);
    this.handleMenuToggle = this.handleMenuToggle.bind(this);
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
  public override componentDidUpdate(prevProps: IPostCardViewProps): void {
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
      throw new Error('PostCardView: theme prop is required for enterprise consistency');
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
        isBookmarked: postData.isBookmarked || false,
        shareCount: postData.shareCount || 0,
        commentCount: postData.commentCount || 0,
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
      this.setState((prevState: IPostCardViewState) => ({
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
   * Handles bookmark action
   */
  private handleBookmark = async (): Promise<void> => {
    const { post, postService, onBookmark } = this.props;

    if (!post) return;

    try {
      if (postService) {
        if (this.state.isBookmarked) {
          await postService.unbookmarkPost(post.id);
        } else {
          await postService.bookmarkPost(post.id);
        }
      } else {
        // Mock bookmark action for development
        this.mockBookmarkAction(post.id);
      }

      // Update local state
      this.setState({ isBookmarked: !this.state.isBookmarked });

      // Notify parent
      if (onBookmark) {
        onBookmark(post.id, !this.state.isBookmarked);
      }

    } catch (error) {
      console.error('Failed to toggle bookmark:', error);
    }
  };

  /**
   * Handles share action
   */
  private handleShare = async (): Promise<void> => {
    const { post, postService, onShare } = this.props;

    if (!post) return;

    try {
      if (postService) {
        await postService.sharePost(post.id, {
          platform: 'default',
          message: 'Check out this post!'
        });
      } else {
        // Mock share action for development
        this.mockShareAction(post.id);
      }

      // Update local state
      this.setState((prevState: IPostCardViewState) => ({
        shareCount: prevState.shareCount + 1
      }));

      // Notify parent
      if (onShare) {
        onShare(post.id);
      }

    } catch (error) {
      console.error('Failed to share post:', error);
    }
  };

  /**
   * Handles comment action
   */
  private handleComment = (): void => {
    const { post, onComment } = this.props;

    if (!post) return;

    // Notify parent
    if (onComment) {
      onComment(post.id);
    }
  };

  /**
   * Handles menu toggle
   */
  private handleMenuToggle = (): void => {
    this.setState((prevState: IPostCardViewState) => ({
      showMenu: !prevState.showMenu
    }));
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
    await new Promise(resolve => setTimeout(resolve, 400));

    return {
      ...post,
      isLiked: Math.random() > 0.5,
      likeCount: Math.floor(Math.random() * 100),
      isBookmarked: Math.random() > 0.7,
      shareCount: Math.floor(Math.random() * 20),
      commentCount: Math.floor(Math.random() * 50)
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
   * Mock bookmark action for development
   * @param {string} postId - Post ID
   */
  private mockBookmarkAction = (postId: string): void => {
    console.log(`Mock toggle bookmark for post: ${postId}`);
  };

  /**
   * Mock share action for development
   * @param {string} postId - Post ID
   */
  private mockShareAction = (postId: string): void => {
    console.log(`Mock share post: ${postId}`);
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
        height: '300px',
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
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, isBaseCard } = this.props;
    const { post, showMenu } = this.state;

    if (!post) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.md }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: post.author?.avatar
              ? `url(${post.author.avatar}) center/cover`
              : theme.colors.background.secondary,
            marginRight: theme.spacing.md
          }} />
          <div>
            <Text variant="h3" size="md" weight="medium">
              {post.author?.name || 'Unknown Author'}
            </Text>
            <Text variant="caption" color="secondary">
              {post.createdAt && new Date(post.createdAt).toLocaleDateString()}
            </Text>
          </div>
        </div>

        {!isBaseCard && (
          <div style={{ position: 'relative' }}>
            <button
              onClick={this.handleMenuToggle}
              style={{
                padding: theme.spacing.sm,
                background: 'transparent',
                color: theme.colors.text.secondary,
                border: 'none',
                borderRadius: theme.radius.sm,
                cursor: 'pointer',
                fontSize: theme.typography.fontSize.md
              }}
            >
              ⋯
            </button>
            {showMenu && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: '0',
                background: theme.colors.background.primary,
                border: `1px solid ${theme.colors.border.medium}`,
                borderRadius: theme.radius.md,
                boxShadow: theme.shadows.lg,
                zIndex: 1000,
                minWidth: '150px'
              }}>
                <button
                  onClick={() => this.handleBookmark()}
                  style={{
                    width: '100%',
                    padding: theme.spacing.sm,
                    background: 'transparent',
                    color: theme.colors.text.primary,
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: theme.typography.fontSize.sm
                  }}
                >
                  {this.state.isBookmarked ? '🔖 Bookmarked' : '📄 Bookmark'}
                </button>
                <button
                  onClick={() => this.handleShare()}
                  style={{
                    width: '100%',
                    padding: theme.spacing.sm,
                    background: 'transparent',
                    color: theme.colors.text.primary,
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: theme.typography.fontSize.sm
                  }}
                >
                  🔄 Share
                </button>
              </div>
            )}
          </div>
        )}
      </Container>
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
      <Container variant="default" style={{ padding: theme.spacing.lg }}>
        <Text variant="h2" size="lg" style={{ marginBottom: theme.spacing.md }}>
          {post.title}
        </Text>
        <Text variant="body1" style={{ marginBottom: theme.spacing.md, lineHeight: 1.6 }}>
          {post.content}
        </Text>
        {post.tags && post.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing.sm, marginBottom: theme.spacing.md }}>
            {post.tags.map((tag: string, index: number) => (
              <span
                key={index}
                style={{
                  padding: theme.spacing.sm,
                  background: theme.colors.brand['100'],
                  color: theme.colors.brand['700'],
                  borderRadius: theme.radius.sm,
                  fontSize: theme.typography.fontSize.sm
                }}
              >
                #{tag}
              </span>
            ))}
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
    const { theme } = this.props;
    const { isLiked, isBookmarked, likeCount, shareCount, commentCount } = this.state;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderTop: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center'
      }}>
        <button
          onClick={this.handleLike}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm,
            padding: theme.spacing.md,
            background: 'transparent',
            color: isLiked ? theme.colors.brand['500'] : theme.colors.text.secondary,
            border: `1px solid ${isLiked ? theme.colors.brand['500'] : theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.md
          }}
        >
          {isLiked ? '❤️' : '🤍'} {likeCount}
        </button>
        <button
          onClick={this.handleComment}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm,
            padding: theme.spacing.md,
            background: 'transparent',
            color: theme.colors.text.secondary,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.md
          }}
        >
          💬 {commentCount}
        </button>
        <button
          onClick={this.handleShare}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm,
            padding: theme.spacing.md,
            background: 'transparent',
            color: theme.colors.text.secondary,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.md
          }}
        >
          🔄 {shareCount}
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

    const containerStyles = createPostCardViewStyles({ theme });

    if (!post) {
      return (
        <div className={cx(containerStyles, className)} data-testid={testId}>
          <Container variant="default" style={{
            padding: theme.spacing.xl,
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
        {this.renderHeader()}
        {this.renderContent()}
        {this.renderActions()}
        {children}
      </div>
    );
  }
}

export default PostCardView;
