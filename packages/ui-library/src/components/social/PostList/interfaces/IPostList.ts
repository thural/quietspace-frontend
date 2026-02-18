import { PostResponse } from "@/features/post/data/models/post";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for the PostList component.
 * 
 * @interface IPostListProps
 * @property {Array<PostResponse>} posts - An array of post data objects to display.
 * @property {boolean} isLoading - Flag indicating if posts are currently being loaded.
 */
export interface IPostListProps extends ISharedComponentProps {
    posts: Array<PostResponse>;
    isLoading: boolean;
}
