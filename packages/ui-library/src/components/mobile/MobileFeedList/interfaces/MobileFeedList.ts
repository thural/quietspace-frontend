/**
 * MobileFeedList Component Interfaces
 * 
 * Defines TypeScript interfaces for MobileFeedList component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IMobileFeedListProps extends ISharedComponentProps {
    posts?: any[];
    isLoading?: boolean;
    onRefresh?: () => void;
    onLoadMore?: () => void;
    showEmpty?: boolean;
    layout?: 'default' | 'compact' | 'detailed';
    title?: string;
    onCreatePost?: () => void;
    enablePullToRefresh?: boolean;
    enableInfiniteScroll?: boolean;
}

export interface IMobileFeedListState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    isRefreshing: boolean;
    loadingMore: boolean;
    hasMore: boolean;
}

export interface IMobileFeedListService {
    handleRefresh(isRefreshing: boolean, onRefresh?: () => void): Promise<void>;
    handleLoadMore(loadingMore: boolean, hasMore: boolean, onLoadMore?: () => void): Promise<void>;
    handleCreatePost(onCreatePost?: () => void): void;
    handleScroll(e: React.UIEvent<HTMLDivElement>, enableInfiniteScroll: boolean, loadingMore: boolean, hasMore: boolean, onLoadMore?: () => void): void;
    shouldLoadMore(scrollTop: number, scrollHeight: number, clientHeight: number): boolean;
    validatePosts(posts: any[]): boolean;
    handleError(error: Error): void;
}
