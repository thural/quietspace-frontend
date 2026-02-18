import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { ConsumerFn } from "@/shared/types/genericTypes";

/**
 * Props for the PostInteractions component.
 * 
 * @interface IPostInteractionsProps
 * @property {any} post - The post data object containing the post's details and user reactions.
 * @property {number} [commentCount] - The total number of comments on the post.
 * @property {boolean} [hasCommented] - Indicates whether the user has commented on the post.
 * @property {ConsumerFn} [handleLike] - Function to handle the like action.
 * @property {ConsumerFn} [handleDislike] - Function to handle the dislike action.
 * @property {ConsumerFn} [toggleShareForm] - Function to toggle the share form visibility.
 * @property {ConsumerFn} [toggleCommentForm] - Function to toggle the comment form visibility.
 * @property {ConsumerFn} [toggleRepostForm] - Function to toggle the repost form visibility.
 * @property {'horizontal' | 'vertical'} [layout] - Layout direction for interaction elements.
 */
export interface IPostInteractionsProps extends ISharedComponentProps {
    post: any;
    commentCount?: number;
    hasCommented?: boolean;
    handleLike?: ConsumerFn;
    handleDislike?: ConsumerFn;
    toggleShareForm?: ConsumerFn;
    toggleCommentForm?: ConsumerFn;
    toggleRepostForm?: ConsumerFn;
    layout?: 'horizontal' | 'vertical';
}
