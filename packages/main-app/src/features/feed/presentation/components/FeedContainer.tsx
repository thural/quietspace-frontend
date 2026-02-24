/**
 * FeedContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for feed functionality that orchestrates
 * the pure UI FeedContainer component with feed services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all feed business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI component
 * - Handles feed flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IFeedContainerProps,
  IFeedContainerState,
  IFeedItem
} from './interfaces/IFeedContainer';
import { createFeedContainerStyles } from './styles/FeedContainer.styles';

import { PureFeedContainer } from '@quiet-space/ui-library';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * FeedContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for feeds:
 * - Service integration and feed calls
 * - State management for feed flow
 * - Error handling and validation
 * - Mock feed for development
 */
class FeedContainer extends PureComponent<IFeedContainerProps, IFeedContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IFeedContainerProps> = {
    showHeader: true,
    showCreateButton: true,
    showRefreshButton: true,
    layout: 'default',
    className: '',
    testId: 'feed-container'
  };

  /**
   * Constructor with proper initialization
   * @param {IFeedContainerProps} props - Component props
   */
  constructor(props: IFeedContainerProps) {
    super(props);

    this.state = {
      posts: [],
      isLoading: false,
      isError: false,
      error: null,
      showCreateForm: false
    };

    // Explicit method binding for enterprise patterns
    this.handleCreatePost = this.handleCreatePost.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
    this.handlePostSelect = this.handlePostSelect.bind(this);
    this.handleCloseCreateForm = this.handleCloseCreateForm.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load feed data
    this.loadFeedData();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('FeedContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads feed data from service or mock
   */
  private loadFeedData = async (): Promise<void> => {
    const { feedService, onFeedLoad } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load feed data
      let feedData: IFeedItem[];

      if (feedService) {
        feedData = await feedService.getFeed();
      } else {
        // Mock feed for development
        feedData = await this.mockFeed();
      }

      // Update state
      this.setState({
        posts: feedData,
        isLoading: false
      });

      // Callback
      if (onFeedLoad) {
        onFeedLoad(feedData);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load feed';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles create post button click
   */
  private handleCreatePost = (): void => {
    this.setState({ showCreateForm: true });

    // Notify parent
    if (this.props.onCreatePost) {
      this.props.onCreatePost();
    }
  };

  /**
   * Handles refresh button click
   */
  private handleRefresh = (): void => {
    this.loadFeedData();

    // Notify parent
    if (this.props.onRefresh) {
      this.props.onRefresh();
    }
  };

  /**
   * Handles post selection
   * @param {string} postId - Post ID
   */
  private handlePostSelect = (postId: string): void => {
    // Notify parent
    if (this.props.onPostSelect) {
      this.props.onPostSelect(postId);
    }
  };

  /**
   * Handles close create form overlay
   */
  private handleCloseCreateForm = (): void => {
    this.setState({ showCreateForm: false });

    // Notify parent
    if (this.props.onCloseCreateForm) {
      this.props.onCloseCreateForm();
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadFeedData();
  };

  /**
   * Mock feed for development
   * @returns {Promise<IFeedItem[]>} Mock feed data
   */
  private mockFeed = async (): Promise<IFeedItem[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return [
      {
        id: 'post-1',
        title: 'Welcome to QuietSpace',
        content: 'This is your first post in the QuietSpace feed. Enjoy the clean and peaceful interface!',
        authorName: 'System',
        timestamp: '2 hours ago'
      },
      {
        id: 'post-2',
        title: 'Getting Started Guide',
        content: 'Learn how to use QuietSpace effectively with our comprehensive guide.',
        authorName: 'Support Team',
        timestamp: '4 hours ago'
      },
      {
        id: 'post-3',
        title: 'New Features Available',
        content: 'We have added exciting new features to enhance your experience.',
        authorName: 'Product Team',
        timestamp: '6 hours ago'
      },
      {
        id: 'post-4',
        title: 'Community Guidelines',
        content: 'Please review our community guidelines to ensure a positive experience for everyone.',
        authorName: 'Moderation Team',
        timestamp: '1 day ago'
      },
      {
        id: 'post-5',
        title: 'Tips for Better Focus',
        content: 'Discover how QuietSpace can help you maintain focus and productivity.',
        authorName: 'Productivity Expert',
        timestamp: '2 days ago'
      }
    ];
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
        <h2>Error loading feed</h2>
        <p>Failed to load feed. Please try again later.</p>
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
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, showHeader, showCreateButton, showRefreshButton, layout, title, children } = this.props;
    const { posts, isLoading, isError, showCreateForm } = this.state;

    const containerStyles = createFeedContainerStyles({ theme, layout });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        <PureFeedContainer
          theme={theme}
          posts={posts}
          showHeader={showHeader}
          showCreateButton={showCreateButton}
          showRefreshButton={showRefreshButton}
          showCreateForm={showCreateForm}
          layout={layout}
          title={title}
          postCount={posts.length}
          isLoading={isLoading}
          onPostSelect={this.handlePostSelect}
          onCreatePost={this.handleCreatePost}
          onRefresh={this.handleRefresh}
          onCloseCreateForm={this.handleCloseCreateForm}
        >
          {children}
        </PureFeedContainer>
      </div>
    );
  }
}

export default FeedContainer;
