import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for FeedContainer component.
 * 
 * @interface IFeedContainerProps
 * @property {any} feedData - Feed data containing posts, loading state, and error information.
 * @property {() => void} [handleCreatePost] - Function to handle post creation.
 * @property {() => void} [handleRefresh] - Function to handle feed refresh.
 * @property {boolean} [showCreateForm] - Whether to show the create post form overlay.
 * @property {'default' | 'mobile' | 'wide'} [layout] - Layout style for the feed.
 * @property {string} [title] - Title for the feed header.
 * @property {() => void} [onCloseForm] - Function to handle form close.
 * @property {boolean} [enableInfiniteScroll] - Whether infinite scroll is enabled.
 * @property {() => void} [onLoadMore] - Function to handle loading more posts.
 * @property {boolean} [showHeader] - Whether to show the feed header.
 */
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
