/**
 * FeedContainer Component Interfaces
 * 
 * Defines TypeScript interfaces for the FeedContainer component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IFeedContainerProps extends ISharedComponentProps {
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
