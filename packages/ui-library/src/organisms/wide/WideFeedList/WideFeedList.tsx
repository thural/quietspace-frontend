import React from 'react';
import { BaseClassComponent } from "@shared/components/base/BaseClassComponent";
import { IWideFeedListProps, IWideFeedListState } from './interfaces/WideFeedList';

/**
 * WideFeedList Service - Handles wide feed list data management and operations
 */
class WideFeedListService {
    /**
     * Handle feed refresh action
     */
    async handleRefresh(isRefreshing: boolean, onRefresh?: () => void): Promise<void> {
        if (isRefreshing || !onRefresh) return;

        try {
            await onRefresh();
        } catch (error) {
            console.error('WideFeedList refresh error:', error);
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
            console.error('WideFeedList load more error:', error);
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
            console.log('Opening wide post creation...');
        }
    }

    /**
     * Handle filter change
     */
    handleFilterChange(filter: string, onFilter?: (filter: string) => void): void {
        if (onFilter) {
            onFilter(filter);
        } else {
            console.log(`Filtering posts by: ${filter}`);
        }
    }

    /**
     * Get layout-specific styles
     */
    getLayoutStyles(layout: 'grid' | 'masonry' | 'list', columns: number): React.CSSProperties {
        switch (layout) {
            case 'grid':
                return {
                    display: 'grid',
                    gridTemplateColumns: `repeat(${columns}, 1fr)`,
                    gap: '1.5rem',
                    padding: '1rem'
                };
            case 'masonry':
                return {
                    columnCount: columns,
                    columnGap: '1.5rem',
                    padding: '1rem'
                };
            case 'list':
            default:
                return {
                    display: 'flex',
                    flexDirection: 'column' as const,
                    gap: '1.5rem',
                    padding: '1rem'
                };
        }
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
        console.error('WideFeedList error:', error);
    }
}

/**
 * WideFeedList Component - Class-based implementation
 * 
 * This component provides a wide-optimized feed list with enhanced layout for larger screens
 * and desktop displays. It implements the IWideFeedList interface for consistent
 * behavior across the application. The component handles wide-specific interactions
 * and provides proper grid/masonry layout options for optimal space utilization.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IWideFeedListProps} props - The component props.
 * @returns {JSX.Element} - The rendered WideFeedList component.
 */
class WideFeedList extends BaseClassComponent<IWideFeedListProps, IWideFeedListState> {
    private wideFeedListService: WideFeedListService;

    constructor(props: IWideFeedListProps) {
        super(props);

        this.wideFeedListService = new WideFeedListService();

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
     * Handle feed refresh action
     */
    private handleRefresh = async (): Promise<void> => {
        if (this.state.isRefreshing) return;

        this.setState({ isRefreshing: true });

        try {
            await this.wideFeedListService.handleRefresh(this.state.isRefreshing, this.props.onRefresh);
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
            await this.wideFeedListService.handleLoadMore(this.state.loadingMore, this.state.hasMore, this.props.onLoadMore);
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
        this.wideFeedListService.handleCreatePost(this.props.onCreatePost);
    };

    /**
     * Handle filter change
     */
    private handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        this.wideFeedListService.handleFilterChange(e.target.value, this.props.onFilter);
    };

    /**
     * Render loading state
     */
    private renderLoading = (): React.ReactNode => (
        <div className="wide-loading">
            <div className="spinner"></div>
            <p>Loading wide feed...</p>
        </div>
    );

    /**
     * Render empty state
     */
    private renderEmpty = (): React.ReactNode => (
        <div className="wide-empty">
            <h2>No Posts Yet</h2>
            <p>Be the first to share something with the community!</p>
            <p>The wide layout provides optimal space for content creation and interaction.</p>
            <button onClick={this.handleCreatePost}>Create Post</button>
        </div>
    );

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="wide-error">
                <h2>❌ Error Loading Feed</h2>
                <p>{this.props.error}</p>
                <button onClick={this.handleRefresh}>Try Again</button>
            </div>
        );
    };

    /**
     * Render filter options
     */
    private renderFilters = (): React.ReactNode => {
        const { showFilters = true } = this.props;

        if (!showFilters) return null;

        return (
            <select
                onChange={this.handleFilterChange}
                className="filter-select"
            >
                <option value="">All Posts</option>
                <option value="recent">Recent</option>
                <option value="popular">Popular</option>
                <option value="following">Following</option>
            </select>
        );
    };

    /**
     * Render post items
     */
    private renderPosts = (): React.ReactNode => {
        const { posts = [], layout = 'grid', columns = 3 } = this.props;

        return (
            <div className="posts-container" style={this.wideFeedListService.getLayoutStyles(layout, columns)}>
                {posts.map((post, index) => (
                    <div key={post.id || index} className="post-item">
                        {/* PostCardWide will be migrated separately */}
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
                                <div className="post-title"></div>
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
     * Render feed actions
     */
    private renderActions = (): React.ReactNode => {
        const { isLoading = false } = this.props;
        const { isRefreshing } = this.state;

        return (
            <div className="wide-feed-actions">
                <button
                    onClick={this.handleRefresh}
                    className="refresh-btn"
                    disabled={isLoading || isRefreshing}
                >
                    {isLoading || isRefreshing ? 'Refreshing...' : '🔄 Refresh Feed'}
                </button>
                <button onClick={this.handleCreatePost} className="create-post-btn">
                    ✏️ Create Post
                </button>
                {this.renderFilters()}
            </div>
        );
    };

    /**
     * Render load more button
     */
    private renderLoadMore = (): React.ReactNode => {
        const { posts = [], isLoading = false } = this.props;
        const { loadingMore, hasMore } = this.state;

        if (!this.props.onLoadMore || isLoading || this.state.isRefreshing || posts.length === 0 || !hasMore) {
            return null;
        }

        return (
            <div className="load-more-container">
                <button
                    onClick={this.handleLoadMore}
                    className="load-more-btn"
                    disabled={loadingMore}
                >
                    {loadingMore ? 'Loading...' : 'Load More Posts'}
                </button>
            </div>
        );
    };


    override render(): React.ReactNode {
        const { posts = [], isLoading = false, title = "Wide Feed", className, testId } = this.props;
        const { isRefreshing } = this.state;
        const displayLoading = isLoading || isRefreshing;

        return (
            <div
                className={`wide-feed-list ${className || ''}`}
                data-testid={testId}
            >
                {this.renderError()}

                {/* Feed Header */}
                <div className="wide-feed-header">
                    <h1>{title}</h1>
                    {this.renderActions()}
                </div>

                {/* Feed Content */}
                <div className="wide-feed-content">
                    {displayLoading && posts.length === 0 ? (
                        this.renderLoading()
                    ) : this.props.error ? (
                        this.renderErrorState()
                    ) : posts.length === 0 ? (
                        this.renderEmpty()
                    ) : (
                        this.renderPosts()
                    )}
                </div>

                {/* Load More */}
                {this.renderLoadMore()}
            </div>
        );
    }
}

export { WideFeedList };
