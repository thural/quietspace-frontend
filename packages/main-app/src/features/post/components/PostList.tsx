/**
 * PostList Component - Enterprise Business Logic Container
 * 
 * Business logic container for post list functionality that orchestrates
 * the pure UI post list components with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post list business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles post list flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPostListProps,
  IPostListState,
  IPostData
} from '../interfaces/IPostList';
import { createPostListStyles } from '../styles/PostList.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * PostList class component with enterprise patterns
 * 
 * This component contains ALL business logic for post lists:
 * - Service integration and post list calls
 * - State management for post list flow
 * - Error handling and validation
 * - Mock post list for development
 */
class PostList extends PureComponent<IPostListProps, IPostListState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPostListProps> = {
    posts: [],
    showPagination: true,
    variant: 'default',
    className: '',
    testId: 'post-list'
  };

  /**
   * Constructor with proper initialization
   * @param {IPostListProps} props - Component props
   */
  constructor(props: IPostListProps) {
    super(props);

    this.state = {
      posts: props.posts || [],
      isLoading: false,
      isError: false,
      error: null,
      selectedPostId: null,
      currentPage: 1,
      totalPages: 1,
      totalCount: 0,
      hasMore: false
    };

    // Explicit method binding for enterprise patterns
    this.handlePostClick = this.handlePostClick.bind(this);
    this.handlePostLike = this.handlePostLike.bind(this);
    this.handlePostShare = this.handlePostShare.bind(this);
    this.handleLoadMore = this.handleLoadMore.bind(this);
    this.handlePageChange = this.handlePageChange.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load posts if not provided
    if (!this.props.posts || this.props.posts.length === 0) {
      this.loadPosts();
    }
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IPostListProps): void {
    // Handle prop changes
    if (prevProps.posts !== this.props.posts) {
      this.setState({ posts: this.props.posts || [] });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PostList: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads posts from service or mock
   */
  private loadPosts = async (page: number = 1): Promise<void> => {
    const { postService, userId, pageSize = 10 } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load posts
      let postsData: any;

      if (postService) {
        postsData = await postService.getPosts({
          page,
          pageSize,
          userId: userId || undefined,
          sortBy: 'createdAt',
          sortOrder: 'desc'
        });
      } else {
        // Mock posts for development
        postsData = await this.mockPostsData(page, pageSize);
      }

      // Update state
      this.setState({
        posts: page === 1 ? postsData.posts : [...this.state.posts, ...postsData.posts],
        currentPage: postsData.currentPage,
        totalPages: postsData.totalPages,
        totalCount: postsData.totalCount,
        hasMore: postsData.hasMore,
        isLoading: false
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load posts';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles post click
   * @param {string} postId - Post ID
   */
  private handlePostClick = (postId: string): void => {
    const { onPostClick } = this.props;

    // Update selected post
    this.setState({ selectedPostId: postId });

    // Notify parent
    if (onPostClick) {
      onPostClick(postId);
    }
  };

  /**
   * Handles post like
   * @param {string} postId - Post ID
   */
  private handlePostLike = async (postId: string): Promise<void> => {
    const { postService, onPostLike } = this.props;

    try {
      if (postService) {
        // Toggle like through service
        const post = this.state.posts.find((p: IPostData) => p.id === postId);
        if (post) {
          if (post.isLiked) {
            await postService.unlikePost(postId);
          } else {
            await postService.likePost(postId);
          }
        }
      } else {
        // Mock like action for development
        this.mockLikeAction(postId);
      }

      // Update local state
      this.setState((prevState: IPostListState) => ({
        posts: prevState.posts.map((post: IPostData) =>
          post.id === postId
            ? {
              ...post,
              isLiked: !post.isLiked,
              likeCount: (post.likeCount || 0) + (post.isLiked ? -1 : 1)
            }
            : post
        )
      }));

      // Notify parent
      if (onPostLike) {
        const post = this.state.posts.find((p: IPostData) => p.id === postId);
        onPostLike(postId, !post?.isLiked);
      }

    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  /**
   * Handles post share
   * @param {string} postId - Post ID
   */
  private handlePostShare = async (postId: string): Promise<void> => {
    const { postService, onPostShare } = this.props;

    try {
      if (postService) {
        await postService.sharePost(postId, {
          platform: 'default',
          message: 'Check out this post!'
        });
      } else {
        // Mock share action for development
        this.mockShareAction(postId);
      }

      // Update local state
      this.setState((prevState: IPostListState) => ({
        posts: prevState.posts.map((post: IPostData) =>
          post.id === postId
            ? { ...post, shareCount: post.shareCount + 1 }
            : post
        )
      }));

      // Notify parent
      if (onPostShare) {
        onPostShare(postId);
      }

    } catch (error) {
      console.error('Failed to share post:', error);
    }
  };

  /**
   * Handles load more posts
   */
  private handleLoadMore = (): void => {
    const { currentPage, hasMore } = this.state;

    if (hasMore && !this.state.isLoading) {
      this.loadPosts(currentPage + 1);
    }
  };

  /**
   * Handles page change
   * @param {number} page - New page number
   */
  private handlePageChange = (page: number): void => {
    this.loadPosts(page);
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadPosts(1);
  };

  /**
   * Mock posts data for development
   * @param {number} page - Page number
   * @param {number} pageSize - Page size
   * @returns {Promise<Object>} Promise that resolves with mock posts data
   */
  private mockPostsData = async (page: number, pageSize: number): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockPosts: IPostData[] = Array.from({ length: pageSize }, (_, index) => ({
      id: `post-${page}-${index + 1}`,
      title: `Mock Post Title ${page}-${index + 1}`,
      content: `This is mock post content for post ${page}-${index + 1}. It contains some sample text to demonstrate the post list functionality.`,
      author: {
        id: `user-${index + 1}`,
        name: `User ${index + 1}`,
        avatar: `https://picsum.photos/seed/user${index + 1}/40/40.jpg`
      },
      createdAt: new Date(Date.now() - (page - 1) * pageSize * 3600000 - index * 3600000).toISOString(),
      likeCount: Math.floor(Math.random() * 100),
      shareCount: Math.floor(Math.random() * 20),
      commentCount: Math.floor(Math.random() * 50),
      isLiked: Math.random() > 0.5,
      tags: ['mock', 'development', 'test'],
      media: [
        {
          id: `media-${page}-${index + 1}`,
          type: 'image' as const,
          url: `https://picsum.photos/seed/post${page}${index + 1}/400/300.jpg`,
          thumbnail: `https://picsum.photos/seed/post${page}${index + 1}/100/75.jpg`
        }
      ]
    }));

    return {
      posts: mockPosts,
      currentPage: page,
      totalPages: 5,
      totalCount: 50,
      hasMore: page < 5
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
        padding: theme.spacing.xl,
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="md" />
        <Text variant="body2" style={{ marginLeft: theme.spacing.sm }}>
          Loading posts...
        </Text>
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
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        textAlign: 'center',
        background: theme.colors.semantic.error,
        color: theme.colors.text.inverse,
        borderRadius: theme.radius.md
      }}>
        <Text variant="h4" style={{ marginBottom: theme.spacing.md }}>
          Error Loading Posts
        </Text>
        <Text variant="body2" style={{ marginBottom: theme.spacing.md }}>
          {error || 'An error occurred while loading posts'}
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            padding: theme.spacing.sm,
            background: 'transparent',
            color: theme.colors.text.inverse,
            border: `1px solid ${theme.colors.text.inverse}`,
            borderRadius: theme.radius.sm,
            cursor: 'pointer',
            fontSize: theme.typography.fontSize.sm
          }}
        >
          Retry
        </button>
      </Container>
    );
  }

  /**
   * Renders empty state
   * @returns {ReactNode} Empty component
   */
  private renderEmpty(): ReactNode {
    const { theme } = this.props;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.xl,
        textAlign: 'center',
        background: theme.colors.background.secondary,
        borderRadius: theme.radius.md
      }}>
        <Text variant="h4" style={{ marginBottom: theme.spacing.md }}>
          No Posts Available
        </Text>
        <Text variant="body2" color="secondary">
          There are no posts to display at this time.
        </Text>
      </Container>
    );
  }

  /**
   * Renders post items
   * @returns {ReactNode} Post items component
   */
  private renderPostItems(): ReactNode {
    const { theme, variant } = this.props;
    const { posts, selectedPostId } = this.state;

    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        {posts.map((post) => (
          <div
            key={post.id}
            onClick={() => this.handlePostClick(post.id)}
            style={{
              padding: theme.spacing.lg,
              background: theme.colors.background.primary,
              border: `1px solid ${theme.colors.border.light}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer',
              transition: 'all 0.2s ease-in-out',
              ...(selectedPostId === post.id && {
                borderColor: theme.colors.brand['500'],
                boxShadow: theme.shadows.md
              })
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = theme.colors.background.secondary;
              e.currentTarget.style.borderColor = theme.colors.border.medium;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = theme.colors.background.primary;
              e.currentTarget.style.borderColor = selectedPostId === post.id
                ? theme.colors.brand['500']
                : theme.colors.border.light;
            }}
          >
            {/* Post Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: theme.spacing.md
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: post.author?.avatar
                  ? `url(${post.author.avatar}) center/cover`
                  : theme.colors.background.secondary,
                marginRight: theme.spacing.md
              }} />
              <div style={{ flex: 1 }}>
                <Text variant="h4" size="sm" weight="medium">
                  {post.author?.name || 'Unknown Author'}
                </Text>
                <Text variant="caption" color="secondary">
                  {post.createdAt && new Date(post.createdAt).toLocaleDateString()}
                </Text>
              </div>
            </div>

            {/* Post Content */}
            <Text variant="h3" size="md" style={{ marginBottom: theme.spacing.sm }}>
              {post.title}
            </Text>
            <Text variant="body2" style={{ marginBottom: theme.spacing.md, lineHeight: 1.5 }}>
              {post.content}
            </Text>

            {/* Post Actions */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', gap: theme.spacing.md }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    this.handlePostLike(post.id);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: theme.spacing.xs,
                    padding: theme.spacing.sm,
                    background: 'transparent',
                    color: post.isLiked ? theme.colors.brand['500'] : theme.colors.text.secondary,
                    border: 'none',
                    borderRadius: theme.radius.sm,
                    cursor: 'pointer',
                    fontSize: theme.typography.fontSize.sm
                  }}
                >
                  {post.isLiked ? '❤️' : '🤍'} {post.likeCount}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    this.handlePostShare(post.id);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: theme.spacing.xs,
                    padding: theme.spacing.sm,
                    background: 'transparent',
                    color: theme.colors.text.secondary,
                    border: 'none',
                    borderRadius: theme.radius.sm,
                    cursor: 'pointer',
                    fontSize: theme.typography.fontSize.sm
                  }}
                >
                  🔄 {post.shareCount}
                </button>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.xs,
                  color: theme.colors.text.secondary,
                  fontSize: theme.typography.fontSize.sm
                }}>
                  💬 {post.commentCount}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  /**
   * Renders pagination
   * @returns {ReactNode} Pagination component
   */
  private renderPagination(): ReactNode {
    const { theme, showPagination } = this.props;
    const { currentPage, totalPages, hasMore, isLoading } = this.state;

    if (!showPagination) return null;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing.sm,
        padding: theme.spacing.lg,
        borderTop: `1px solid ${theme.colors.border.light}`
      }}>
        <button
          onClick={() => this.handlePageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.background.primary,
            color: currentPage <= 1 ? theme.colors.text.disabled : theme.colors.text.primary,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.sm,
            cursor: currentPage <= 1 ? 'not-allowed' : 'pointer',
            fontSize: theme.typography.fontSize.sm
          }}
        >
          Previous
        </button>

        <Text variant="body2">
          Page {currentPage} of {totalPages}
        </Text>

        <button
          onClick={() => this.handlePageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.background.primary,
            color: currentPage >= totalPages ? theme.colors.text.disabled : theme.colors.text.primary,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.sm,
            cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer',
            fontSize: theme.typography.fontSize.sm
          }}
        >
          Next
        </button>

        {hasMore && (
          <button
            onClick={this.handleLoadMore}
            disabled={isLoading}
            style={{
              padding: theme.spacing.sm,
              background: theme.colors.brand['500'],
              color: theme.colors.text.inverse,
              border: 'none',
              borderRadius: theme.radius.sm,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontSize: theme.typography.fontSize.sm,
              marginLeft: theme.spacing.md
            }}
          >
            {isLoading ? 'Loading...' : 'Load More'}
          </button>
        )}
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { posts, isLoading, isError } = this.state;

    const containerStyles = createPostListStyles({ theme });

    if (isLoading && posts.length === 0) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    if (posts.length === 0) {
      return this.renderEmpty();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderPostItems()}
        {this.renderPagination()}
        {children}
      </div>
    );
  }
}

export default PostList;
