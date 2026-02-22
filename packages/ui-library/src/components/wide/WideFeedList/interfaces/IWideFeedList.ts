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
