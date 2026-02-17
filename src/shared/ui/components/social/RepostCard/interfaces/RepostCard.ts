/**
 * RepostCard Component Interfaces
 * 
 * Defines TypeScript interfaces for RepostCard component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { IBaseComponentProps } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

export interface IRepostCardProps extends IBaseComponentProps {
    post: any;
    repostedBy?: string;
    repostedAt?: string;
    children?: ReactNode;
}

export interface IRepostCardState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
}

export interface IRepostCardService {
    formatRepostTimestamp(repostedAt?: string): string;
    getAuthorName(post: any): string;
    getPostContent(post: any): string;
    getPostDate(post: any): string;
    validatePost(post: any): boolean;
    handleError(error: Error): void;
}
