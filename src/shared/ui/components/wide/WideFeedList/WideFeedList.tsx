import React from 'react';
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for WideFeedList component.
 * 
 * @interface IWideFeedListProps
 * @property {any[]} [posts] - Array of post objects to display.
 * @property {boolean} [isLoading] - Whether the feed is currently loading.
 * @property {() => void} [onRefresh] - Function to handle feed refresh.
 * @property {() => void} [onLoadMore] - Function to handle loading more posts.
 * @property {'grid' | 'masonry' | 'list'} [layout] - Layout style for posts.
 * @property {number} [columns] - Number of columns for grid layout.
 * @property {string} [title] - Title for the feed header.
 * @property {() => void} [onCreatePost] - Function to handle post creation.
 * @property {(filter: string) => void} [onFilter] - Function to handle feed filtering.
 * @property {string} [error] - Error message to display.
 * @property {boolean} [showFilters] - Whether to show filter options.
 */
export interface IWideFeedListProps extends ISharedComponentProps {
    posts?: any[];
    isLoading?: boolean;
    onRefresh?: () => void;
    onLoadMore?: () => void;
    layout?: 'grid' | 'masonry' | 'list';
    columns?: number;
    title?: string;
    onCreatePost?: () => void;
    onFilter?: (filter: string) => void;
    error?: string;
    showFilters?: boolean;
}

/**
 * WideFeedList component.
 * 
 * This component provides a wide-optimized feed list with enhanced layout for larger screens
 * and desktop displays. It implements the IWideFeedList interface for consistent
 * behavior across the application. The component handles wide-specific interactions
 * and provides proper grid/masonry layout options for optimal space utilization.
 * 
 * Converted to shared UI component following enterprise patterns.
 * 
 * @param {IWideFeedListProps} props - The component props.
 * @returns {JSX.Element} - The rendered WideFeedList component.
 */
const WideFeedList: React.FC<IWideFeedListProps> = ({
    posts = [],
    isLoading = false,
    onRefresh,
    onLoadMore,
    layout = 'grid',
    columns = 3,
    title = "Wide Feed",
    onCreatePost,
    onFilter,
    error,
    showFilters = true,
    className,
    testId
}) => {
    const [isRefreshing, setIsRefreshing] = React.useState(false);
    const [loadingMore, setLoadingMore] = React.useState(false);
    const [hasMore, setHasMore] = React.useState(true);

    /**
     * Handles feed refresh action
     */
    const handleRefresh = async () => {
        if (isRefreshing || !onRefresh) return;
        
        setIsRefreshing(true);
        try {
            await onRefresh();
        } finally {
            setIsRefreshing(false);
        }
    };

    /**
     * Handles load more action
     */
    const handleLoadMore = async () => {
        if (loadingMore || !onLoadMore || !hasMore) return;
        
        setLoadingMore(true);
        try {
            await onLoadMore();
        } finally {
            setLoadingMore(false);
        }
    };

    /**
     * Handles create post action
     */
    const handleCreatePost = () => {
        if (onCreatePost) {
            onCreatePost();
        } else {
            console.log('Opening wide post creation...');
        }
    };

    /**
     * Handles filter change
     */
    const handleFilterChange = (filter: string) => {
        if (onFilter) {
            onFilter(filter);
        } else {
            console.log(`Filtering posts by: ${filter}`);
        }
    };

    /**
     * Gets layout-specific styles
     */
    const getLayoutStyles = () => {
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
    };

    /**
     * Renders loading state
     */
    const renderLoading = () => (
        <div className="wide-loading">
            <div className="spinner"></div>
            <p>Loading wide feed...</p>
        </div>
    );

    /**
     * Renders empty state
     */
    const renderEmpty = () => (
        <div className="wide-empty">
            <h2>No Posts Yet</h2>
            <p>Be the first to share something with the community!</p>
            <p>The wide layout provides optimal space for content creation and interaction.</p>
            <button onClick={handleCreatePost}>Create Post</button>
        </div>
    );

    /**
     * Renders error state
     */
    const renderError = () => (
        <div className="wide-error">
            <h2>❌ Error Loading Feed</h2>
            <p>{error}</p>
            <button onClick={handleRefresh}>Try Again</button>
        </div>
    );

    /**
     * Renders filter options
     */
    const renderFilters = () => {
        if (!showFilters) return null;

        return (
            <select 
                onChange={(e) => handleFilterChange(e.target.value)}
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
     * Renders post items
     */
    const renderPosts = () => (
        <div className="posts-container" style={getLayoutStyles()}>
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

    /**
     * Renders feed actions
     */
    const renderActions = () => (
        <div className="wide-feed-actions">
            <button
                onClick={handleRefresh}
                className="refresh-btn"
                disabled={isLoading || isRefreshing}
            >
                {isLoading || isRefreshing ? 'Refreshing...' : '🔄 Refresh Feed'}
            </button>
            <button onClick={handleCreatePost} className="create-post-btn">
                ✏️ Create Post
            </button>
            {renderFilters()}
        </div>
    );

    /**
     * Renders load more button
     */
    const renderLoadMore = () => {
        if (!onLoadMore || isLoading || isRefreshing || posts.length === 0 || !hasMore) {
            return null;
        }

        return (
            <div className="load-more-container">
                <button
                    onClick={handleLoadMore}
                    className="load-more-btn"
                    disabled={loadingMore}
                >
                    {loadingMore ? 'Loading...' : 'Load More Posts'}
                </button>
            </div>
        );
    };

    const displayLoading = isLoading || isRefreshing;

    return (
        <div 
            className={`wide-feed-list ${className || ''}`}
            data-testid={testId}
        >
            {/* Feed Header */}
            <div className="wide-feed-header">
                <h1>{title}</h1>
                {renderActions()}
            </div>

            {/* Feed Content */}
            <div className="wide-feed-content">
                {displayLoading && posts.length === 0 ? (
                    renderLoading()
                ) : error ? (
                    renderError()
                ) : posts.length === 0 ? (
                    renderEmpty()
                ) : (
                    renderPosts()
                )}
            </div>

            {/* Load More */}
            {renderLoadMore()}
        </div>
    );
};

export { WideFeedList };
