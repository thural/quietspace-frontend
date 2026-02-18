import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IMobileFeedListProps, IMobileFeedListState } from './interfaces/MobileFeedList';

/**
 * MobileFeedList Service - Handles mobile feed list data management and operations
 */
class MobileFeedListService {
    /**
     * Handle pull-to-refresh action
     */
    async handleRefresh(isRefreshing: boolean, onRefresh?: () => void): Promise<void> {
        if (isRefreshing || !onRefresh) return;

        try {
            await onRefresh();
        } catch (error) {
            console.error('MobileFeedList refresh error:', error);
            throw error;
        }
    }

    /**
     * Handle load more action
     */
    async handleLoadMore(loadingMore: boolean, hasMore: boolean, onLoadMore?: () => void): Promise<void> {
        if (loadingMore || !onLoadMore || !hasMore) return;

        try {
            await onLoadMore();
        } catch (error) {
            console.error('MobileFeedList load more error:', error);
            throw error;
        }
    }

    /**
     * Handle create post action
     */
    handleCreatePost(onCreatePost?: () => void): void {
        if (onCreatePost) {
            onCreatePost();
        } else {
            console.log('Opening mobile post creation...');
        }
    }

    /**
     * Handle scroll events for infinite scroll
     */
    handleScroll(e: React.UIEvent<HTMLDivElement>, enableInfiniteScroll: boolean, loadingMore: boolean, hasMore: boolean, onLoadMore?: () => void): void {
        if (!enableInfiniteScroll || loadingMore || !hasMore || !onLoadMore) return;

        const element = e.currentTarget;
        const { scrollTop, scrollHeight, clientHeight } = element;

        // Load more when user is near the bottom (within 200px)
        if (scrollHeight - scrollTop - clientHeight < 200) {
            onLoadMore();
        }
    }

    /**
     * Check if should load more based on scroll position
     */
    shouldLoadMore(scrollTop: number, scrollHeight: number, clientHeight: number): boolean {
        return scrollHeight - scrollTop - clientHeight < 200;
    }

    /**
     * Validate posts array
     */
    validatePosts(posts: any[]): boolean {
        return Array.isArray(posts);
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('MobileFeedList error:', error);
    }
}

/**
 * MobileFeedList Component - Class-based implementation
 * 
 * This component provides a mobile-optimized feed list with touch-friendly interactions
 * and responsive design. It implements the IMobileFeedList interface for consistent
 * behavior across the application. The component handles loading states, empty states,
 * and provides proper mobile interactions.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IMobileFeedListProps} props - The component props.
 * @returns {JSX.Element} - The rendered MobileFeedList component.
 */
class MobileFeedList extends BaseClassComponent<IMobileFeedListProps, IMobileFeedListState> {
    private mobileFeedListService: MobileFeedListService;

    constructor(props: IMobileFeedListProps) {
        super(props);

        this.mobileFeedListService = new MobileFeedListService();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            isRefreshing: false,
            loadingMore: false,
            hasMore: true
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle pull-to-refresh action
     */
    private handleRefresh = async (): Promise<void> => {
        if (this.state.isRefreshing) return;

        this.setState({ isRefreshing: true });

        try {
            await this.mobileFeedListService.handleRefresh(this.state.isRefreshing, this.props.onRefresh);
        } catch (error) {
            this.setState({ hasError: true, error: error as Error });
        } finally {
            this.setState({ isRefreshing: false });
        }
    };

    /**
     * Handle load more action
     */
    private handleLoadMore = async (): Promise<void> => {
        if (this.state.loadingMore || !this.state.hasMore) return;

        this.setState({ loadingMore: true });

        try {
            await this.mobileFeedListService.handleLoadMore(this.state.loadingMore, this.state.hasMore, this.props.onLoadMore);
        } catch (error) {
            this.setState({ hasError: true, error: error as Error });
        } finally {
            this.setState({ loadingMore: false });
        }
    };

    /**
     * Handle create post action
     */
    private handleCreatePost = (): void => {
        this.mobileFeedListService.handleCreatePost(this.props.onCreatePost);
    };

    /**
     * Handle scroll events for infinite scroll
     */
    private handleScroll = (e: React.UIEvent<HTMLDivElement>): void => {
        const { enableInfiniteScroll = true } = this.props;
        this.mobileFeedListService.handleScroll(
            e,
            enableInfiniteScroll,
            this.state.loadingMore,
            this.state.hasMore,
            this.props.onLoadMore
        );
    };

    /**
     * Renders loading state
     */
    private renderLoading = (): React.ReactNode => (
        <div className="mobile-loading">
            <div className="spinner"></div>
            <p>Loading feed...</p>
        </div>
    );

    /**
     * Renders empty state
     */
    private renderEmpty = (): React.ReactNode => (
        <div className="mobile-empty">
            <h2>No Posts Yet</h2>
            <p>Be the first to share something with the community!</p>
            <button onClick={this.handleCreatePost} className="create-post-btn">
                Create Post
            </button>
        </div>
    );

    /**
     * Renders post items
     */
    private renderPosts = (): React.ReactNode => {
        const { posts = [] } = this.props;

        return (
            <div className="posts-list">
                {posts.map((post, index) => (
                    <div key={post.id || index} className="post-item">
                        {/* PostCardMobile will be migrated separately */}
                        <div className="post-placeholder">
                            <div className="post-header">
                                <div className="author-info">
                                    <div className="avatar"></div>
                                    <div className="author-details">
                                        <div className="author-name"></div>
                                        <div className="timestamp"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="post-content">
                                <div className="post-text"></div>
                                {post.image && <div className="post-image"></div>}
                            </div>
                            <div className="post-interactions">
                                <div className="interaction-buttons">
                                    <button className="like-btn"></button>
                                    <button className="comment-btn"></button>
                                    <button className="share-btn"></button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Renders feed actions
     */
    private renderActions = (): React.ReactNode => {
        const { posts = [], isLoading = false } = this.props;
        const { loadingMore, hasMore } = this.state;

        return (
            <div className="mobile-feed-actions">
                {this.props.onLoadMore && !isLoading && !loadingMore && posts.length > 0 && hasMore && (
                    <button
                        onClick={this.handleLoadMore}
                        className="load-more-btn"
                        disabled={loadingMore}
                    >
                        {loadingMore ? 'Loading...' : 'Load More'}
                    </button>
                )}
                <button onClick={this.handleCreatePost} className="create-post-btn">
                    ✏️ Create Post
                </button>
            </div>
        );
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="mobile-feed-list-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            posts = [],
            isLoading = false,
            layout = 'default',
            title = "Feed",
            showEmpty = false,
            enablePullToRefresh = true,
            className,
            testId
        } = this.props;
        const { isRefreshing, loadingMore, hasMore } = this.state;

        // Use layout to determine post rendering style (for future enhancement)
        console.log('Mobile feed layout:', layout);

        return (
            <div
                className={`mobile-feed-list ${className || ''}`}
                data-testid={testId}
            >
                {this.renderError()}

                {/* Feed Header */}
                <div className="mobile-feed-header">
                    <h1>{title}</h1>
                    {enablePullToRefresh && (
                        <button
                            onClick={this.handleRefresh}
                            className="refresh-btn"
                            disabled={isRefreshing}
                        >
                            {isRefreshing ? '⟳' : '↻'}
                        </button>
                    )}
                </div>

                {/* Feed Content */}
                <div
                    className="mobile-feed-content"
                    onScroll={this.handleScroll}
                >
                    {(isLoading || isRefreshing) ? (
                        this.renderLoading()
                    ) : posts.length > 0 ? (
                        this.renderPosts()
                    ) : showEmpty ? (
                        this.renderEmpty()
                    ) : null}
                </div>

                {/* Feed Actions */}
                {this.renderActions()}
            </div>
        );
    }
}

export { MobileFeedList };
