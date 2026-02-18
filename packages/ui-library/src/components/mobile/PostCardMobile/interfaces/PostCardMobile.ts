/**
 * PostCardMobile Component Interfaces
 * 
 * Defines TypeScript interfaces for PostCardMobile component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IPostCardMobileProps extends ISharedComponentProps {
    post: any;
    variant?: 'compact' | 'minimal' | 'detailed';
    onClick?: (postId: string) => void;
    onLike?: (postId: string) => void;
    onComment?: (postId: string) => void;
    onShare?: (postId: string) => void;
    showFullContent?: boolean;
    maxContentLength?: number;
    showInteractions?: boolean;
    showTimestamp?: boolean;
}

export interface IPostCardMobileState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
}

export interface IPostCardMobileService {
    handlePostClick(post: any, onClick?: (postId: string) => void): void;
    handleLike(post: any, e: React.MouseEvent, onLike?: (postId: string) => void): void;
    handleComment(post: any, e: React.MouseEvent, onComment?: (postId: string) => void): void;
    handleShare(post: any, e: React.MouseEvent, onShare?: (postId: string) => void): void;
    formatTime(date: Date | string): string;
    truncateContent(content: string, maxLength: number, showFullContent?: boolean): string;
    getAuthorInfo(post: any): { name: string; avatar?: string; username?: string };
    validatePost(post: any): boolean;
    handleError(error: Error): void;
}
