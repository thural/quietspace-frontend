import { PostResponse } from "@/features/post/data/models/post";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for the PostCard component.
 * 
 * @interface IPostCardProps
 * @property {PostResponse} post - The post data object containing details of the post.
 * @property {boolean} [isBaseCard] - Flag to indicate if the card is a base card.
 * @property {boolean} [isMenuHidden] - Flag to control visibility of the post menu.
 * @property {React.ReactNode} [children] - Child components to render inside the card.
 */
export interface IPostCardProps extends ISharedComponentProps {
    post: PostResponse;
    isBaseCard?: boolean;
    isMenuHidden?: boolean;
    children?: React.ReactNode;
}
