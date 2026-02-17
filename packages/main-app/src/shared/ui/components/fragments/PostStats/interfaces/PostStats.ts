/**
 * PostStats Component Interfaces
 * 
 * Defines TypeScript interfaces for the PostStats component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IPostStatsProps extends ISharedComponentProps {
    post: any;
    commentCount?: number;
    formatCount?: (count: number) => string;
    showZeros?: boolean;
    layout?: 'horizontal' | 'vertical';
}

export interface IPostStatsState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    stats: {
        likes: number;
        dislikes: number;
        shares: number;
        views: number;
        comments: number;
    };
}

export interface IPostStatsService {
    extractStats(post: any, commentCount: number): IPostStatsState['stats'];
    shouldShowStat(count: number, showZeros: boolean): boolean;
    formatCount(count: number, formatFn?: (count: number) => string): string;
    validatePost(post: any): boolean;
    handleError(error: Error): void;
}
