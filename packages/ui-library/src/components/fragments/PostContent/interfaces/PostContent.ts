/**
 * PostContent Component Interfaces
 * 
 * Defines TypeScript interfaces for the PostContent component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ConsumerFn } from "@/shared/types/genericTypes";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IPostContentProps extends ISharedComponentProps {
    handleContentClick?: ConsumerFn;
    post: any;
    showFullContent?: boolean;
    maxLength?: number;
}

export interface IPostContentState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    displayText: string;
}

export interface IPostContentService {
    getDisplayText(post: any, showFullContent: boolean, maxLength: number): string;
    handleContentClick(handleContentClick?: ConsumerFn): void;
    validatePost(post: any): boolean;
    formatPhotoData(post: any): any;
    formatPollData(post: any): any;
    handleError(error: Error): void;
}
