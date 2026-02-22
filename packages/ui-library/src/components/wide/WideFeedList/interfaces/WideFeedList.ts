/**
 * WideFeedList Component Interfaces
 * 
 * Defines TypeScript interfaces for WideFeedList component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "../../../../interfaces/ISharedComponents";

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

export interface IWideFeedListState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    isRefreshing: boolean;
    loadingMore: boolean;
    hasMore: boolean;
}

export interface IWideFeedListService {
    handleRefresh(isRefreshing: boolean, onRefresh?: () => void): Promise<void>;
    handleLoadMore(loadingMore: boolean, hasMore: boolean, onLoadMore?: () => void): Promise<void>;
    handleCreatePost(onCreatePost?: () => void): void;
    handleFilterChange(filter: string, onFilter?: (filter: string) => void): void;
    getLayoutStyles(layout: 'grid' | 'masonry' | 'list', columns: number): React.CSSProperties;
    validatePosts(posts: any[]): boolean;
    handleError(error: Error): void;
}
