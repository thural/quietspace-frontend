/**
 * CommentList Component - Enterprise Business Logic Container
 * 
 * Business logic container for comment list functionality that orchestrates
 * the pure UI comment list components with comment services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all comment list business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles comment list flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  ICommentListProps,
  ICommentListState,
  ICommentData
} from '../interfaces/ICommentList';
import { createCommentListStyles } from '../styles/CommentList.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * CommentList class component with enterprise patterns
 * 
 * This component contains ALL business logic for comment lists:
 * - Service integration and comment list calls
 * - State management for comment list flow
 * - Error handling and validation
 * - Mock comment list for development
 */
class CommentList extends PureComponent<ICommentListProps, ICommentListState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ICommentListProps> = {
    showHeader: true,
    showPagination: true,
    showSortOptions: true,
    layout: 'default',
    pageSize: 20,
    className: '',
    testId: 'comment-list'
  };

  /**
   * Constructor with proper initialization
   * @param {ICommentListProps} props - Component props
   */
  constructor(props: ICommentListProps) {
    super(props);

    this.state = {
      comments: [],
      isLoading: false,
      isError: false,
      error: null,
      currentPage: 1,
      totalPages: 1,
      totalCount: 0,
      sortBy: this.props.sortBy || 'newest',
      sortOrder: 'desc',
      filteredComments: []
    };

    // Explicit method binding for enterprise patterns
    this.handleSortChange = this.handleSortChange.bind(this);
    this.handlePageChange = this.handlePageChange.bind(this);
    this.handleCommentClick = this.handleCommentClick.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load comments
    this.loadComments();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: ICommentListProps): void => {
  // Handle prop changes
  if (prevProps.postId !== this.props.postId) {
    this.setState({ currentPage: 1 }, () => {
      this.loadComments();
    });
  }

  if (prevProps.sortBy !== this.props.sortBy) {
    this.setState({ sortBy: this.props.sortBy || 'newest' }, () => {
      this.sortComments();
    });
  }
}

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
  const { theme, postId } = this.props;

  if(!theme) {
    throw new Error('CommentList: theme prop is required for enterprise consistency');
  }

    if(!postId) {
    throw new Error('CommentList: postId prop is required for comment list');
  }
}

  /**
   * Loads comments from service or mock
   */
  private loadComments = async (): Promise<void> => {
  const { commentService, postId } = this.props;

  this.setState({ isLoading: true, isError: false, error: null });

  try {
    // Load comments
    let commentsData: any;

    if (commentService) {
      commentsData = await commentService.getPostComments(postId, {
        page: this.state.currentPage,
        pageSize: this.props.pageSize,
        sortBy: this.state.sortBy,
        sortOrder: this.state.sortOrder
      });
    } else {
      // Mock comments for development
      commentsData = await this.mockComments();
    }

    // Update state
    this.setState({
      comments: commentsData.comments || [],
      totalCount: commentsData.totalCount || 0,
      totalPages: Math.ceil((commentsData.totalCount || 0) / (this.props.pageSize || 20)),
      isLoading: false
    });

    // Sort comments
    this.sortComments();

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to load comments';
    this.setState({
      isLoading: false,
      isError: true,
      error: errorMessage
    });
  }
};

  /**
   * Sorts comments based on current sort settings
   */
  private sortComments = (): void => {
  const { comments, sortBy, sortOrder } = this.state;

  let sorted = [...comments];

  // Apply sorting
  sorted.sort((a: ICommentData, b: ICommentData) => {
    let comparison = 0;

    switch (sortBy) {
      case 'newest':
        comparison = new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime();
        break;
      case 'oldest':
        comparison = new Date(a.createdAt || '').getTime() - new Date(b.createdAt || '').getTime();
        break;
      case 'popular':
        comparison = (b.likeCount || 0) - (a.likeCount || 0);
        break;
      case 'replies':
        comparison = (b.replyCount || 0) - (a.replyCount || 0);
        break;
      default:
        comparison = 0;
    }

    return sortOrder === 'desc' ? comparison : -comparison;
  });

  this.setState({ filteredComments: sorted });
};

  /**
   * Handles sort change
   * @param {string} sortBy - New sort value
   */
  private handleSortChange = (sortBy: string): void => {
  this.setState({ sortBy, currentPage: 1 }, () => {
    this.sortComments();
  });

  // Notify parent
  if (this.props.onSortChange) {
    this.props.onSortChange(sortBy);
  }
};

  /**
   * Handles page change
   * @param {number} page - New page number
   */
  private handlePageChange = (page: number): void => {
  this.setState({ currentPage: page }, () => {
    this.loadComments();
  });

  // Notify parent
  if (this.props.onPageChange) {
    this.props.onPageChange(page);
  }
};

  /**
   * Handles comment click
   * @param {string} commentId - Comment ID
   */
  private handleCommentClick = (commentId: string): void => {
  // Notify parent
  if (this.props.onCommentClick) {
    this.props.onCommentClick(commentId);
  }
};

  /**
   * Handles refresh
   */
  private handleRefresh = (): void => {
  this.loadComments();

  // Notify parent
  if (this.props.onRefresh) {
    this.props.onRefresh();
  }
};

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
  this.loadComments();
};

  /**
   * Mock comments for development
   * @returns {Promise<Object>} Promise that resolves with comments data
   */
  private mockComments = async (): Promise<any> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const mockComments: ICommentData[] = [
    {
      id: 'comment-1',
      content: 'This is a great post! Thanks for sharing.',
      postId: this.props.postId,
      createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      author: {
        id: 'user-1',
        name: 'Alice Smith',
        avatar: 'https://i.pravatar.cc/150?u=alice'
      },
      likeCount: 5,
      replyCount: 2,
      isLiked: false
    },
    {
      id: 'comment-2',
      content: 'I completely agree with your points. Well written!',
      postId: this.props.postId,
      createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      author: {
        id: 'user-2',
        name: 'Bob Johnson',
        avatar: 'https://i.pravatar.cc/150?u=bob'
      },
      likeCount: 3,
      replyCount: 1,
      isLiked: true
    },
    {
      id: 'comment-3',
      content: 'Have you considered the alternative perspective on this topic?',
      postId: this.props.postId,
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      author: {
        id: 'user-3',
        name: 'Carol Davis',
        avatar: 'https://i.pravatar.cc/150?u=carol'
      },
      likeCount: 8,
      replyCount: 4,
      isLiked: false
    },
    {
      id: 'comment-4',
      content: 'This reminds me of something similar I read last week.',
      postId: this.props.postId,
      createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      author: {
        id: 'user-4',
        name: 'David Wilson',
        avatar: 'https://i.pravatar.cc/150?u=david'
      },
      likeCount: 2,
      replyCount: 0,
      isLiked: false
    }
  ];

  return {
    comments: mockComments,
    totalCount: 25,
    currentPage: 1,
    totalPages: 2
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
        Comment List Error
      </Text>
      <Text variant="body2" color="secondary">
        {this.state.error || 'Failed to load comments. Please try again later.'}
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
  const { totalCount, filteredComments } = this.state;

  if (!showHeader) return null;

  return (
    <Container variant="default" style={{
      padding: theme.spacing.lg,
      borderBottom: `1px solid ${theme.colors.border.light}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <Text variant="h3" size="lg">
        {title || 'Comments'}
      </Text>
      <div style={{ display: 'flex', gap: theme.spacing.sm }}>
        <Text variant="body2" color="secondary">
          {filteredComments.length} of {totalCount}
        </Text>
        <button
          onClick={this.handleRefresh}
          style={{
            padding: theme.spacing.sm,
            background: 'transparent',
            color: theme.colors.text.secondary,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          Refresh
        </button>
      </div>
    </Container>
  );
}

  /**
   * Renders sort options
   * @returns {ReactNode} Sort options component
   */
  private renderSortOptions(): ReactNode {
  const { theme, showSortOptions } = this.props;
  const { sortBy } = this.state;

  if (!showSortOptions) return null;

  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'replies', label: 'Most Replies' }
  ];

  return (
    <Container variant="default" style={{
      padding: theme.spacing.lg,
      borderBottom: `1px solid ${theme.colors.border.light}`,
      display: 'flex',
      gap: theme.spacing.md,
      alignItems: 'center'
    }}>
      <Text variant="body2" color="secondary">
        Sort by:
      </Text>
      <div style={{ display: 'flex', gap: theme.spacing.sm }}>
        {sortOptions.map(option => (
          <button
            key={option.value}
            onClick={() => this.handleSortChange(option.value)}
            style={{
              padding: theme.spacing.sm,
              background: sortBy === option.value
                ? theme.colors.brand['500']
                : 'transparent',
              color: sortBy === option.value
                ? theme.colors.text.inverse
                : theme.colors.text.primary,
              border: sortBy === option.value
                ? 'none'
                : `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </Container>
  );
}

  /**
   * Renders comment list
   * @returns {ReactNode} Comment list component
   */
  private renderCommentList(): ReactNode {
  const { theme } = this.props;
  const { filteredComments } = this.state;

  if (filteredComments.length === 0) {
    return (
      <Container variant="default" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '200px',
        padding: theme.spacing.xl
      }}>
        <Text variant="body2" color="secondary">
          No comments found
        </Text>
      </Container>
    );
  }

  return (
    <Container variant="default" style={{ flex: 1, overflowY: 'auto' }}>
      {filteredComments.map((comment) => (
        <div
          key={comment.id}
          style={{
            padding: theme.spacing.lg,
            borderBottom: `1px solid ${theme.colors.border.light}`,
            cursor: 'pointer'
          }}
          onClick={() => this.handleCommentClick(comment.id)}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing.md }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: comment.author?.avatar
                ? `url(${comment.author.avatar}) center/cover`
                : theme.colors.background.secondary,
              flexShrink: 0
            }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.sm }}>
                <Text variant="h4" size="sm" weight="medium">
                  {comment.author?.name}
                </Text>
                <Text variant="caption" color="secondary">
                  {new Date(comment.createdAt || '').toLocaleDateString()}
                </Text>
              </div>
              <Text variant="body2" style={{ marginBottom: theme.spacing.sm }}>
                {comment.content}
              </Text>
              <div style={{ display: 'flex', gap: theme.spacing.md, alignItems: 'center' }}>
                <Text variant="caption" color="secondary">
                  {comment.likeCount || 0} likes
                </Text>
                <Text variant="caption" color="secondary">
                  {comment.replyCount || 0} replies
                </Text>
              </div>
            </div>
          </div>
        </div>
      ))}
    </Container>
  );
}

  /**
   * Renders pagination
   * @returns {ReactNode} Pagination component
   */
  private renderPagination(): ReactNode {
  const { theme, showPagination } = this.props;
  const { currentPage, totalPages } = this.state;

  if (!showPagination || totalPages <= 1) return null;

  return (
    <Container variant="default" style={{
      padding: theme.spacing.lg,
      borderTop: `1px solid ${theme.colors.border.light}`,
      display: 'flex',
      justifyContent: 'center',
      gap: theme.spacing.sm
    }}>
      <button
        disabled={currentPage <= 1}
        onClick={() => this.handlePageChange(currentPage - 1)}
        style={{
          padding: theme.spacing.sm,
          background: currentPage <= 1
            ? theme.colors.text.secondary
            : theme.colors.brand['500'],
          color: theme.colors.text.inverse,
          border: 'none',
          borderRadius: theme.radius.md,
          cursor: currentPage <= 1 ? 'not-allowed' : 'pointer'
        }}
      >
        Previous
      </button>
      <Text variant="body2" color="secondary">
        Page {currentPage} of {totalPages}
      </Text>
      <button
        disabled={currentPage >= totalPages}
        onClick={() => this.handlePageChange(currentPage + 1)}
        style={{
          padding: theme.spacing.sm,
          background: currentPage >= totalPages
            ? theme.colors.text.secondary
            : theme.colors.brand['500'],
          color: theme.colors.text.inverse,
          border: 'none',
          borderRadius: theme.radius.md,
          cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer'
        }}
      >
        Next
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

  const containerStyles = createCommentListStyles({ theme });

  if (isLoading) {
    return this.renderLoading();
  }

  if (isError) {
    return this.renderError();
  }

  return (
    <div className={cx(containerStyles, className)} data-testid={testId}>
      {this.renderHeader()}
      {this.renderSortOptions()}
      {this.renderCommentList()}
      {this.renderPagination()}
      {children}
    </div>
  );
}
}

export default CommentList;
