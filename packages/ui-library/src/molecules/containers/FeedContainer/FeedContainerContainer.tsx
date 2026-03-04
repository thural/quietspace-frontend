import React, { PureComponent, ReactNode } from 'react';
import { IFeedContainerProps, IFeedContainerState } from './interfaces/FeedContainer';
import FeedContainer from './FeedContainer';

/**
 * FeedContainer Container Component
 * 
 * Container component that manages all business logic for feed display,
 * including data fetching, pagination, refresh, and infinite scroll.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class FeedContainerContainer extends PureComponent<IFeedContainerProps, IFeedContainerState> {
    static displayName = 'FeedContainerContainer';

    private containerRef = React.createRef<HTMLDivElement>();

    /**
     * Get initial state for component
     */
    state: IFeedContainerState = {
        isLoading: false,
        hasError: false,
        error: null,
        isMounted: false,
        scrollPosition: 0,
        isRefreshing: false,
        showCreateFormOverlay: false
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeFeed();
        this.setupClickOutsideListener();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IFeedContainerProps): void {
        if (prevProps.showCreateForm !== this.props.showCreateForm) {
            this.setState({
                showCreateFormOverlay: this.props.showCreateForm || false
            });
            this.setupClickOutsideListener();
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.removeClickOutsideListener();
    }

    /**
     * Initialize feed
     */
    private initializeFeed = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            // Validate feed data structure
            if (!this.validateFeedData(this.props.feedData)) {
                throw new Error('Invalid feed data structure');
            }

            // Simulate initialization
            await new Promise(resolve => setTimeout(resolve, 500));

            this.setState({ isLoading: false });

        } catch (error) {
            this.setState({
                isLoading: false,
                hasError: true,
                error: error as Error
            });
            console.error('FeedContainer error:', error);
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
            // Simulate load more operation
            await new Promise(resolve => setTimeout(resolve, 500));

            if (this.props.onLoadMore) {
                this.props.onLoadMore();
            }
        } catch (error) {
            console.error('Load more error:', error);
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

        // Load more when user is near bottom (within 200px)
        if (scrollHeight - scrollTop - clientHeight < 200) {
            this.handleLoadMore();
        }

        this.setState({ scrollPosition: scrollTop });
    };

    /**
     * Handle refresh action
     */
    private handleRefresh = async (): Promise<void> => {
        if (this.state.isRefreshing) return;

        this.setState({ isRefreshing: true });

        try {
            // Simulate refresh operation
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (this.props.handleRefresh) {
                this.props.handleRefresh();
            }
        } catch (error) {
            console.error('Refresh error:', error);
        } finally {
            this.setState({ isRefreshing: false });
        }
    };

    /**
     * Validate feed data structure
     */
    private validateFeedData = (feedData: any): boolean => {
        if (!feedData) return false;

        // Check for required properties
        const hasPosts = Array.isArray(feedData.posts);
        const hasLoading = typeof feedData.loading === 'boolean';
        const hasError = feedData.error === null || typeof feedData.error === 'string';

        return hasPosts && hasLoading && hasError;
    };

    /**
     * Get feed posts
     */
    private getPosts = (): any[] => {
        return this.props.feedData?.posts || [];
    };

    /**
     * Get loading state
     */
    private getLoadingState = (): boolean => {
        return this.props.feedData?.loading || false;
    };

    /**
     * Get error state
     */
    private getErrorState = (): string | null => {
        return this.props.feedData?.error || null;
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
    render(): ReactNode {
        const { className, testId } = this.props;
        const loading = this.getLoadingState();
        const error = this.getErrorState();
        const posts = this.getPosts();

        return (
            <FeedContainer
                feedData={this.props.feedData}
                className={className}
                testId={testId}
                handleCreatePost={this.props.handleCreatePost}
                handleRefresh={this.props.handleRefresh}
                showCreateForm={this.props.showCreateForm}
                layout={this.props.layout}
                title={this.props.title}
                onCloseForm={this.props.onCloseForm}
                enableInfiniteScroll={this.props.enableInfiniteScroll}
                onLoadMore={this.props.onLoadMore}
                showHeader={this.props.showHeader}
                // State and handlers
                isLoading={this.state.isLoading}
                hasError={this.state.hasError}
                error={this.state.error}
                isMounted={this.state.isMounted}
                scrollPosition={this.state.scrollPosition}
                isRefreshing={this.state.isRefreshing}
                showCreateFormOverlay={this.state.showCreateFormOverlay}
                onInitializeFeed={this.initializeFeed}
                onHandleLoadMore={this.handleLoadMore}
                onHandleRefresh={this.handleRefresh}
                onHandleCloseForm={this.handleCloseForm}
                onHandleScroll={this.handleScroll}
                onValidateFeedData={this.validateFeedData}
                onGetPosts={this.getPosts}
                onGetLoadingState={this.getLoadingState}
                onGetErrorState={this.getErrorState}
                onGetLayoutClasses={this.getLayoutClasses}
            />
        );
    }
}

export default FeedContainerContainer;
