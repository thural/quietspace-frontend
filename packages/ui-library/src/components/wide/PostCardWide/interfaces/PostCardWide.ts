/**
 * PostCardWide Component Interfaces
 * 
 * Defines TypeScript interfaces for PostCardWide component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IPostCardWideProps extends ISharedComponentProps {
    post: any;
    variant?: 'full' | 'magazine' | 'featured';
    onClick?: (postId: string) => void;
    onLike?: (postId: string) => void;
    onComment?: (postId: string) => void;
    onShare?: (postId: string) => void;
    showAuthor?: boolean;
    showMedia?: boolean;
    showFullContent?: boolean;
    maxContentLength?: number;
    showInteractions?: boolean;
    showTimestamp?: boolean;
}

export interface IPostCardWideState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
}

export interface IPostCardWideService {
    handlePostClick(post: any, onClick?: (postId: string) => void): void;
    handleLike(post: any, e: React.MouseEvent, onLike?: (postId: string) => void): void;
    handleComment(post: any, e: React.MouseEvent, onComment?: (postId: string) => void): void;
    handleShare(post: any, e: React.MouseEvent, onShare?: (postId: string) => void): void;
    formatTime(date: Date | string): string;
    truncateContent(content: string, maxLength: number, showFullContent?: boolean): string;
    getAuthorInfo(post: any, showAuthor?: boolean): { name: string; avatar?: string; username?: string };
    validatePost(post: any): boolean;
    handleError(error: Error): void;
}
