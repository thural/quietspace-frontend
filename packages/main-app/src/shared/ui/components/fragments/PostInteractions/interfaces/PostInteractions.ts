/**
 * PostInteractions Component Interfaces
 * 
 * Defines TypeScript interfaces for the PostInteractions component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ConsumerFn } from "@/shared/types/genericTypes";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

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

export interface IPostInteractionsState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    userReaction: string;
    postStats: {
        likes: number;
        dislikes: number;
        shares: number;
        comments: number;
    };
}

export interface IPostInteractionsService {
    getUserReaction(post: any): string;
    getPostStats(post: any, commentCount: number): IPostInteractionsState['postStats'];
    handleLikeAction(postId: string, handleLike?: ConsumerFn): void;
    handleDislikeAction(postId: string, handleDislike?: ConsumerFn): void;
    handleCommentToggle(postId: string, toggleCommentForm?: ConsumerFn): void;
    handleShareToggle(postId: string, toggleShareForm?: ConsumerFn): void;
    handleRepostToggle(postId: string, toggleRepostForm?: ConsumerFn): void;
    validatePost(post: any): boolean;
    handleError(error: Error): void;
}
