/**
 * PostCard Container Component
 * 
 * Enterprise container component that manages post card state and business logic.
 * Handles post loading, error handling, and user interactions while keeping the
 * PostCard component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import PostCard, { IPostCardProps, Post } from './PostCard';

/**
 * PostCard Container Props Interface
 */
export interface IPostCardContainerProps extends Omit<IPostCardProps, 'mounted' | 'isLoading' | 'error'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Post loading handler */
  onLoadPost?: (postId: string) => Promise<void>;
  /** Like handler */
  onLikePost?: (postId: string) => Promise<void>;
  /** Comment handler */
  onCommentPost?: (postId: string) => Promise<void>;
  /** Share handler */
  onSharePost?: (postId: string) => Promise<void>;
  /** Bookmark handler */
  onBookmarkPost?: (postId: string) => Promise<void>;
  /** Menu handler */
  onPostMenu?: (postId: string) => void;
}

/**
 * PostCard Container State Interface
 */
export interface IPostCardContainerState {
  mounted: boolean;
  isLoading: boolean;
  error: Error | null;
  isLiking: boolean;
  isCommenting: boolean;
  isSharing: boolean;
  isBookmarking: boolean;
}

/**
 * PostCard Container Component
 * 
 * Enterprise container component that manages all post card business logic
 * including post loading, interactions, and error handling.
 */
export class PostCardContainer extends PureComponent<IPostCardContainerProps, IPostCardContainerState> {

  static defaultProps: Partial<IPostCardContainerProps> = {
    isBaseCard: false,
    isMenuHidden: false,
    testId: 'post-card-container',
    className: '',
  };

  constructor(props: IPostCardContainerProps) {
    super(props);
    
    this.state = {
      mounted: false,
      isLoading: false,
      error: null,
      isLiking: false,
      isCommenting: false,
      isSharing: false,
      isBookmarking: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    this.loadPostIfNeeded();
  }

  /**
   * Component did update lifecycle
   * @param {IPostCardContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IPostCardContainerProps): void {
    const { post } = this.props;
    const { post: prevPost } = prevProps;

    if (post?.id !== prevPost?.id) {
      this.loadPostIfNeeded();
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Load post data if needed
   */
  private loadPostIfNeeded = async (): Promise<void> => {
    const { post, onLoadPost } = this.props;
    const { isLoading } = this.state;

    if (!post?.id || isLoading || !onLoadPost) {
      return;
    }

    this.setState({ isLoading: true, error: null });

    try {
      await onLoadPost(post.id);
      this.setState({ isLoading: false, error: null });
    } catch (error) {
      this.setState({ 
        isLoading: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    // Cancel any pending operations if needed
  };

  /**
   * Handle like action
   */
  private handleLike = async (): Promise<void> => {
    const { post, onLikePost } = this.props;
    const { isLiking } = this.state;

    if (!post?.id || isLiking || !onLikePost) {
      return;
    }

    this.setState({ isLiking: true });

    try {
      await onLikePost(post.id);
      this.setState({ isLiking: false });
    } catch (error) {
      this.setState({ 
        isLiking: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Handle comment action
   */
  private handleComment = async (): Promise<void> => {
    const { post, onCommentPost } = this.props;
    const { isCommenting } = this.state;

    if (!post?.id || isCommenting || !onCommentPost) {
      return;
    }

    this.setState({ isCommenting: true });

    try {
      await onCommentPost(post.id);
      this.setState({ isCommenting: false });
    } catch (error) {
      this.setState({ 
        isCommenting: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Handle share action
   */
  private handleShare = async (): Promise<void> => {
    const { post, onSharePost } = this.props;
    const { isSharing } = this.state;

    if (!post?.id || isSharing || !onSharePost) {
      return;
    }

    this.setState({ isSharing: true });

    try {
      await onSharePost(post.id);
      this.setState({ isSharing: false });
    } catch (error) {
      this.setState({ 
        isSharing: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Handle bookmark action
   */
  private handleBookmark = async (): Promise<void> => {
    const { post, onBookmarkPost } = this.props;
    const { isBookmarking } = this.state;

    if (!post?.id || isBookmarking || !onBookmarkPost) {
      return;
    }

    this.setState({ isBookmarking: true });

    try {
      await onBookmarkPost(post.id);
      this.setState({ isBookmarking: false });
    } catch (error) {
      this.setState({ 
        isBookmarking: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Handle menu action
   */
  private handleMenu = (): void => {
    const { post, onPostMenu } = this.props;

    if (!post?.id || !onPostMenu) {
      return;
    }

    onPostMenu(post.id);
  };

  /**
   * Retry loading the post
   */
  public retryLoad = (): void => {
    this.loadPostIfNeeded();
  };

  /**
   * Get current loading state
   */
  public isLoading = (): boolean => {
    return this.state.isLoading || this.state.isLiking || this.state.isCommenting || 
           this.state.isSharing || this.state.isBookmarking;
  };

  /**
   * Get current error state
   */
  public getError = (): Error | null => {
    return this.state.error;
  };

  /**
   * Render PostCard container
   */
  override render(): ReactNode {
    const { theme, testId, className, onLoadPost, onLikePost, onCommentPost, onSharePost, onBookmarkPost, onPostMenu, ...postCardProps } = this.props;
    const { mounted, isLoading, error } = this.state;

    if (!theme) {
      throw new Error('PostCardContainer component requires a theme prop');
    }

    return (
      <PostCard
        {...postCardProps}
        theme={theme}
        testId={testId}
        className={className}
        mounted={mounted}
        isLoading={isLoading}
        error={error}
        onLike={this.handleLike}
        onComment={this.handleComment}
        onShare={this.handleShare}
        onBookmark={this.handleBookmark}
        onMenu={this.handleMenu}
      />
    );
  }
}

export default PostCardContainer;
