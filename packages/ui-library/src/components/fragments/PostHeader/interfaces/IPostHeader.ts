import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for the PostHeader component.
 * 
 * @interface IPostHeaderProps
 * @property {any} post - The post data object containing the post's details.
 * @property {boolean} [showTimestamp] - Whether to show the post timestamp.
 * @property {boolean} [showMenu] - Whether to show the post menu button.
 * @property {(authorId: string) => void} [onAuthorClick] - Handler for author click events.
 * @property {(postId: string) => void} [onMenuClick] - Handler for menu click events.
 */
export interface IPostHeaderProps extends ISharedComponentProps {
    post: any;
    showTimestamp?: boolean;
    showMenu?: boolean;
    onAuthorClick?: (authorId: string) => void;
    onMenuClick?: (postId: string) => void;
}
