import { PostResponse } from "@/features/post/data/models/post";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { ReactNode } from "react";

/**
 * Props for the RepostCard component.
 * 
 * @interface IRepostCardProps
 * @property {PostResponse} post - The post data object containing details of the repost.
 * @property {string} [repostedBy] - Name of the user who reposted.
 * @property {string} [repostedAt] - Timestamp when the repost was made.
 * @property {ReactNode} [children] - Child components to render inside the card.
 */
export interface IRepostCardProps extends ISharedComponentProps {
    post: PostResponse;
    repostedBy?: string;
    repostedAt?: string;
    children?: ReactNode;
}
