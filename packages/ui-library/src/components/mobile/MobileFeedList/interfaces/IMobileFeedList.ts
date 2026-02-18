import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for MobileFeedList component.
 * 
 * @interface IMobileFeedListProps
 * @property {any[]} [posts] - Array of post objects to display.
 * @property {boolean} [isLoading] - Whether the feed is currently loading.
 * @property {() => void} [onRefresh] - Function to handle feed refresh.
 * @property {() => void} [onLoadMore] - Function to handle loading more posts.
 * @property {boolean} [showEmpty] - Whether to show empty state when no posts.
 * @property {'default' | 'compact' | 'detailed'} [layout] - Layout style for posts.
 * @property {string} [title] - Title for the feed header.
 * @property {() => void} [onCreatePost] - Function to handle post creation.
 * @property {boolean} [enablePullToRefresh] - Whether pull-to-refresh is enabled.
 * @property {boolean} [enableInfiniteScroll] - Whether infinite scroll is enabled.
 */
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
