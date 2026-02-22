/**
 * PostHeader Component Interfaces
 * 
 * Defines TypeScript interfaces for the PostHeader component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IPostHeaderProps extends ISharedComponentProps {
    post: any;
    showTimestamp?: boolean;
    showMenu?: boolean;
    onAuthorClick?: (authorId: string) => void;
    onMenuClick?: (postId: string) => void;
}

export interface IPostHeaderState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    author: {
        id: string;
        name: string;
        avatar?: string;
        username?: string;
        isVerified: boolean;
    };
    formattedTimestamp: string;
}

export interface IPostHeaderService {
    extractAuthorInfo(post: any): IPostHeaderState['author'];
    formatTimestamp(timestamp: string | Date): string;
    handleAuthorClick(author: IPostHeaderState['author'], onAuthorClick?: (authorId: string) => void): void;
    handlePostMenu(postId: string, onMenuClick?: (postId: string) => void): void;
    validatePost(post: any): boolean;
    handleError(error: Error): void;
}
