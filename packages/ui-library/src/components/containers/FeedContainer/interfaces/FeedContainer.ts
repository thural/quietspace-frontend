/**
 * FeedContainer Component Interfaces
 * 
 * Defines TypeScript interfaces for FeedContainer component
 * following enterprise architecture patterns with comprehensive type safety.
 */


export interface IFeedContainerProps {
    feedData: any;
    handleCreatePost?: () => void;
    handleRefresh?: () => void;
    showCreateForm?: boolean;
    layout?: 'default' | 'mobile' | 'wide';
    title?: string;
    onCloseForm?: () => void;
    enableInfiniteScroll?: boolean;
    onLoadMore?: () => void;
    showHeader?: boolean;
    className?: string;
    testId?: string;
    // Container props
    isLoading?: boolean;
    hasError?: boolean;
    error?: Error | null;
    isMounted?: boolean;
    scrollPosition?: number;
    isRefreshing?: boolean;
    showCreateFormOverlay?: boolean;
    onInitializeFeed?: () => Promise<void>;
    onHandleLoadMore?: () => Promise<void>;
    onHandleRefresh?: () => Promise<void>;
    onHandleCloseForm?: () => void;
    onHandleScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
    onValidateFeedData?: (feedData: any) => boolean;
    onGetPosts?: () => any[];
    onGetLoadingState?: () => boolean;
    onGetErrorState?: () => string | null;
    onGetLayoutClasses?: () => string;
}

export interface IFeedContainerState {
    isLoading: boolean;
    hasError: boolean;
    error: Error | null;
    isMounted: boolean;
    scrollPosition: number;
    isRefreshing: boolean;
    showCreateFormOverlay: boolean;
}

export interface IFeedContainerService {
    initializeFeed(): Promise<void>;
    handleRefresh(): Promise<void>;
    handleLoadMore(): Promise<void>;
    handleError(error: Error): void;
    validateFeedData(feedData: any): boolean;
}
