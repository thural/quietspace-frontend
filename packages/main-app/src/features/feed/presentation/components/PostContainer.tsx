/**
 * PostContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for post functionality that orchestrates
 * the pure UI PostLoader component with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI component
 * - Handles post flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { useParams } from 'react-router-dom';

import type {
  IPostContainerProps,
  IPostContainerState,
  IPostData,
  ICommentData
} from './interfaces/IPostContainer';
import { createPostContainerStyles } from './styles/PostContainer.styles';

import { PurePostLoader } from '@quiet-space/ui-library';
import { validateIsNotUndefined } from '@/shared/utils/validations';

/**
 * PostContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for posts:
 * - Service integration and post calls
 * - State management for post flow
 * - Error handling and validation
 * - Mock post for development
 */
class PostContainer extends PureComponent<IPostContainerProps, IPostContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPostContainerProps> = {
    showComments: true,
    className: '',
    testId: 'post-container'
  };

  /**
   * Constructor with proper initialization
   * @param {IPostContainerProps} props - Component props
   */
  constructor(props: IPostContainerProps) {
    super(props);

    this.state = {
      post: null,
      comments: [],
      isLoading: false,
      isError: false,
      error: null,
      hasMoreComments: false,
      activeCommentId: null
    };

    // Explicit method binding for enterprise patterns
    this.handleCommentSelect = this.handleCommentSelect.bind(this);
    this.handleLoadMore = this.handleLoadMore.bind(this);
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
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PostContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads post data from service or mock
   */
  private loadPostData = async (): Promise<void> => {
    const { postId, postService, onPostLoad, onCommentsLoad } = this.props;

    if (!postId) {
      this.setState({
        isError: true,
        error: 'Post ID is required'
      });
      return;
    }

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load post data
      let postData: IPostData;

      if (postService) {
        postData = await postService.getPost(postId);
      } else {
        // Mock post for development
        postData = await this.mockPost(postId);
      }

      // Load comments
      let commentsData: ICommentData[] = [];
      let hasMoreComments = false;

      if (this.props.showComments) {
        if (postService) {
          commentsData = await postService.getComments(postId);
          hasMoreComments = commentsData.length >= 10; // Assume more if 10+ loaded
        } else {
          commentsData = await this.mockComments(postId);
          hasMoreComments = commentsData.length >= 10;
        }
      }

      // Update state
      this.setState({
        post: postData,
        comments: commentsData,
        hasMoreComments,
        isLoading: false
      });

      // Callbacks
      if (onPostLoad) {
        onPostLoad(postData);
      }

      if (onCommentsLoad && commentsData.length > 0) {
        onCommentsLoad(commentsData);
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
   * Handles comment selection
   * @param {string} commentId - Comment ID
   */
  private handleCommentSelect = (commentId: string): void => {
    const { onCommentSelect } = this.props;

    // Update active comment state
    this.setState({ activeCommentId: commentId });

    // Notify parent
    if (onCommentSelect) {
      onCommentSelect(commentId);
    }
  };

  /**
   * Handles load more comments
   */
  private handleLoadMore = async (): Promise<void> => {
    const { postId, postService, onLoadMoreComments } = this.props;
    const { comments } = this.state;

    if (!postId || !postService) return;

    this.setState({ isLoading: true });

    try {
      // Load more comments
      const moreComments = await postService.getComments(postId, {
        offset: comments.length,
        limit: 10
      });

      // Update state
      this.setState({
        comments: [...comments, ...moreComments],
        hasMoreComments: moreComments.length >= 10,
        isLoading: false
      });

      // Callback
      if (onLoadMoreComments) {
        onLoadMoreComments(moreComments);
      }

    } catch (error) {
      this.setState({
        isLoading: false,
        isError: true,
        error: 'Failed to load more comments'
      });
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadPostData();
  };

  /**
   * Mock post for development
   * @param {string} postId - Post ID
   * @returns {Promise<IPostData>} Mock post data
   */
  private mockPost = async (postId: string): Promise<IPostData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      id: postId,
      title: `Sample Post ${postId}`,
      content: `This is the content of sample post ${postId}. It demonstrates the decoupled architecture with pure UI components and business logic containers.`,
      authorName: 'John Doe',
      createdAt: new Date().toISOString(),
      tags: ['sample', 'demo', 'architecture'],
      metadata: {
        views: 42,
        likes: 8
      }
    };
  };

  /**
   * Mock comments for development
   * @param {string} postId - Post ID
   * @returns {Promise<ICommentData[]>} Mock comments data
   */
  private mockComments = async (postId: string): Promise<ICommentData[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
      {
        id: `comment-1-${postId}`,
        content: 'Great post! Really enjoyed reading this.',
        authorName: 'Alice Smith',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: `comment-2-${postId}`,
        content: 'I agree with the points made here.',
        authorName: 'Bob Johnson',
        createdAt: new Date(Date.now() - 43200000).toISOString(),
        parentId: `comment-1-${postId}`
      },
      {
        id: `comment-3-${postId}`,
        content: 'Thanks for sharing this valuable information.',
        authorName: 'Carol White',
        createdAt: new Date(Date.now() - 21600000).toISOString()
      }
    ];
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, showComments, children } = this.props;
    const { post, comments, isLoading, isError, error, hasMoreComments } = this.state;

    const containerStyles = createPostContainerStyles({ theme });

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        <PurePostLoader
          theme={theme}
          post={post}
          comments={comments}
          isLoading={isLoading}
          isError={isError}
          error={error}
          showComments={showComments}
          hasMoreComments={hasMoreComments}
          onCommentSelect={this.handleCommentSelect}
          onLoadMore={this.handleLoadMore}
          onRetry={this.handleRetry}
        >
          {children}
        </PurePostLoader>
      </div>
    );
  }
}

// Enhanced functional component wrapper for compatibility
const PostContainerWrapper: React.FC = (props) => {
  const { postId } = useParams();
  const { postId: validPostId } = validateIsNotUndefined({ postId });

  return <PostContainer {...props} postId={validPostId} />;
};

export default PostContainerWrapper;
