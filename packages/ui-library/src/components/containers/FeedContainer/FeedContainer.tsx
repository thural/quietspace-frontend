import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IFeedContainerProps, IFeedContainerState } from './interfaces/FeedContainer';

/**
 * FeedContainer Service - Handles feed data management and operations
 */
class FeedContainerService {
    private feedData: any;

    constructor(feedData: any) {
        this.feedData = feedData;
    }

    /**
     * Initialize feed data
     */
    async initializeFeed(): Promise<void> {
        // Validate feed data structure
        if (!this.validateFeedData(this.feedData)) {
            throw new Error('Invalid feed data structure');
        }
    }

    /**
     * Handle feed refresh
     */
    async handleRefresh(): Promise<void> {
        // Simulate refresh operation
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    /**
     * Handle load more posts
     */
    async handleLoadMore(): Promise<void> {
        // Simulate load more operation
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    /**
     * Handle feed errors
     */
    handleError(error: Error): void {
        console.error('FeedContainer error:', error);
    }

    /**
     * Validate feed data structure
     */
    validateFeedData(feedData: any): boolean {
        if (!feedData) return false;

        // Check for required properties
        const hasPosts = Array.isArray(feedData.posts);
        const hasLoading = typeof feedData.loading === 'boolean';
        const hasError = feedData.error === null || typeof feedData.error === 'string';

        return hasPosts && hasLoading && hasError;
    }

    /**
     * Get feed posts
     */
    getPosts(): any[] {
        return this.feedData?.posts || [];
    }

    /**
     * Get loading state
     */
    getLoadingState(): boolean {
        return this.feedData?.loading || false;
    }

    /**
     * Get error state
     */
    getErrorState(): string | null {
        return this.feedData?.error || null;
    }

    /**
     * Check if should load more based on scroll position
     */
    shouldLoadMore(scrollTop: number, scrollHeight: number, clientHeight: number): boolean {
        // Load more when user is near the bottom (within 200px)
        return scrollHeight - scrollTop - clientHeight < 200;
    }
}

/**
 * FeedContainer Component - Class-based implementation
 * 
 * This component serves as the main container for displaying the user's feed. 
 * It fetches feed data, handles loading and error states, and manages the overlay 
 * for creating new posts. The component is designed to display a list of posts 
 * with infinite scrolling capabilities. It implements the IFeedContainer interface for
 * consistent behavior across the application.
 * 
 * Converted to shared UI component following enterprise patterns with class-based architecture.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IFeedContainerProps} props - The component props.
 * @returns {JSX.Element} - The rendered FeedContainer component, which may display 
 *                          an error message, loading indicator, or the user's feed.
 */
class FeedContainer extends BaseClassComponent<IFeedContainerProps, IFeedContainerState> {
    private feedContainerService: FeedContainerService;
    private containerRef: React.RefObject<HTMLDivElement>;

    constructor(props: IFeedContainerProps) {
        super(props);

        this.feedContainerService = new FeedContainerService(props.feedData);
        this.containerRef = React.createRef<HTMLDivElement>();

        this.state = {
            isLoading: false,
            hasError: false,
            error: null,
            isMounted: false,
            scrollPosition: 0,
            isRefreshing: false,
            showCreateFormOverlay: this.props.showCreateForm || false
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeFeed();
        this.setupClickOutsideListener();
    }

    override componentDidUpdate(prevProps: IFeedContainerProps): void {
        if (prevProps.feedData !== this.props.feedData) {
            this.feedContainerService = new FeedContainerService(this.props.feedData);
            this.initializeFeed();
        }

        if (prevProps.showCreateForm !== this.props.showCreateForm) {
            this.setState({ showCreateFormOverlay: this.props.showCreateForm || false });
            this.setupClickOutsideListener();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.removeClickOutsideListener();
    }

    /**
     * Initialize feed
     */
    private initializeFeed = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            await this.feedContainerService.initializeFeed();

            this.setState({ isLoading: false });

        } catch (error) {
            this.feedContainerService.handleError(error as Error);
            this.setState({
                isLoading: false,
                hasError: true,
                error: error as Error
            });
        }
    };

    /**
     * Setup click outside listener
     */
    private setupClickOutsideListener = (): void => {
        this.removeClickOutsideListener();

        if (this.state.showCreateFormOverlay) {
            document.addEventListener('mousedown', this.handleClickOutside);
        }
    };

    /**
     * Remove click outside listener
     */
    private removeClickOutsideListener = (): void => {
        document.removeEventListener('mousedown', this.handleClickOutside);
    };

    /**
     * Handle click outside form overlay
     */
    private handleClickOutside = (e: MouseEvent): void => {
        if (this.state.showCreateFormOverlay &&
            this.containerRef.current &&
            !this.containerRef.current.contains(e.target as Node)) {
            this.handleCloseForm();
        }
    };

    /**
     * Handle form close action
     */
    private handleCloseForm = (): void => {
        this.setState({ showCreateFormOverlay: false });
        if (this.props.onCloseForm) {
            this.props.onCloseForm();
        }
    };

    /**
     * Handle load more action
     */
    private handleLoadMore = async (): Promise<void> => {
        if (this.state.isLoading || !this.props.onLoadMore) return;

        this.setState({ isLoading: true });

        try {
            await this.feedContainerService.handleLoadMore();
            if (this.props.onLoadMore) {
                this.props.onLoadMore();
            }
        } catch (error) {
            this.feedContainerService.handleError(error as Error);
        } finally {
            this.setState({ isLoading: false });
        }
    };

    /**
     * Handle scroll events for infinite scroll
     */
    private handleScroll = (e: React.UIEvent<HTMLDivElement>): void => {
        if (!this.props.enableInfiniteScroll || this.state.isLoading || !this.props.onLoadMore) return;

        const element = e.currentTarget;
        const { scrollTop, scrollHeight, clientHeight } = element;

        if (this.feedContainerService.shouldLoadMore(scrollTop, scrollHeight, clientHeight)) {
            this.handleLoadMore();
        }

        this.setState({ scrollPosition: scrollTop });
    };

    /**
     * Render error state
     */
    private renderError = (): React.ReactNode => {
        const error = this.feedContainerService.getErrorState();

        return (
            <div className="feed-error">
                <h2>Error loading feed</h2>
                <p>{error || 'Failed to load feed. Please try again later.'}</p>
                {this.props.handleRefresh && (
                    <button onClick={this.props.handleRefresh} className="retry-btn">
                        Try Again
                    </button>
                )}
            </div>
        );
    };

    /**
     * Render loading state
     */
    private renderLoading = (): React.ReactNode => (
        <div className="feed-loading">
            <div className="loading-spinner"></div>
            <p>Loading feed...</p>
        </div>
    );

    /**
     * Render empty state
     */
    private renderEmpty = (): React.ReactNode => (
        <div className="feed-empty">
            <h2>No posts yet</h2>
            <p>Be the first to share something with the community!</p>
            {this.props.handleCreatePost && (
                <button onClick={this.props.handleCreatePost} className="create-post-btn">
                    Create Post
                </button>
            )}
        </div>
    );

    /**
     * Render feed header
     */
    private renderHeader = (): React.ReactNode => {
        if (!this.props.showHeader) return null;

        return (
            <div className="feed-header">
                <h2>{this.props.title}</h2>
                <div className="header-actions">
                    {this.props.handleCreatePost && (
                        <button onClick={this.props.handleCreatePost} className="create-post-header-btn">
                            Create Post
                        </button>
                    )}
                    {this.props.handleRefresh && (
                        <button onClick={this.props.handleRefresh} className="refresh-btn">
                            Refresh Feed
                        </button>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Render create post form overlay
     */
    private renderCreateFormOverlay = (): React.ReactNode => {
        if (!this.state.showCreateFormOverlay) return null;

        return (
            <div className="form-overlay">
                <div className="form-container" ref={this.containerRef}>
                    <div className="form-header">
                        <h3>Create Post</h3>
                        <button onClick={this.handleCloseForm} className="close-btn">
                            ×
                        </button>
                    </div>
                    <div className="form-content">
                        <p>Post form would go here</p>
                        {/* CreatePostForm component would be rendered here */}
                    </div>
                </div>
            </div>
        );
    };

    /**
     * Render feed posts
     */
    private renderPosts = (): React.ReactNode => {
        const posts = this.feedContainerService.getPosts();

        return (
            <div className="feed-posts">
                <h3>Feed Posts ({posts.length})</h3>
                {posts.map((post: any, index: number) => (
                    <div key={post.id || index} className="post-item">
                        <h4>{post.title || 'Untitled Post'}</h4>
                        <p>{post.text || post.content || 'No content'}</p>
                        {post.createdAt && (
                            <div className="post-timestamp">
                                {new Date(post.createdAt).toLocaleString()}
                            </div>
                        )}
                    </div>
                ))}
                {this.state.isLoading && (
                    <div className="loading-more">
                        <div className="loading-spinner"></div>
                        <p>Loading more posts...</p>
                    </div>
                )}
            </div>
        );
    };

    /**
     * Get layout-specific classes
     */
    private getLayoutClasses = (): string => {
        const baseClass = 'feed-container';
        const layoutClass = `layout-${this.props.layout || 'default'}`;
        return `${baseClass} ${layoutClass}`;
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { className, testId } = this.props;
        const loading = this.feedContainerService.getLoadingState();
        const error = this.feedContainerService.getErrorState();
        const posts = this.feedContainerService.getPosts();

        if (error) {
            return (
                <div
                    className={`${this.getLayoutClasses()} ${className || ''}`}
                    data-testid={testId}
                >
                    {this.renderError()}
                </div>
            );
        }

        return (
            <div
                className={`${this.getLayoutClasses()} ${className || ''}`}
                data-testid={testId}
                onScroll={this.handleScroll}
            >
                {/* Header */}
                {this.renderHeader()}

                {/* Create Post Form Overlay */}
                {this.renderCreateFormOverlay()}

                {/* Feed Content */}
                {loading && posts.length === 0 ? (
                    this.renderLoading()
                ) : posts.length === 0 ? (
                    this.renderEmpty()
                ) : (
                    this.renderPosts()
                )}

                {/* Global Loading Overlay */}
                {loading && posts.length > 0 && (
                    <div className="global-loading-overlay">
                        <div className="loading-spinner"></div>
                    </div>
                )}
            </div>
        );
    }
}

export default FeedContainer;
