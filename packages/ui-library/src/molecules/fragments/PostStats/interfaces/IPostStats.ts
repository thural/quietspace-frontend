import { ISharedComponentProps } from "@/interfaces/ISharedComponents";

/**
 * Props for the PostStats component.
 * 
 * @interface IPostStatsProps
 * @property {any} post - The post data object containing statistics about the post.
 * @property {number} [commentCount] - The total number of comments on the post.
 * @property {(count: number) => string} [formatCount] - Function to format count numbers (e.g., 1.2k, 3.4M).
 * @property {boolean} [showZeros] - Whether to show stats with zero values.
 * @property {'horizontal' | 'vertical'} [layout] - Layout direction for stats display.
 */
export interface IPostStatsProps extends ISharedComponentProps {
    post: any;
    commentCount?: number;
    formatCount?: (count: number) => string;
    showZeros?: boolean;
    layout?: 'horizontal' | 'vertical';
    useStatItem?: boolean; // NEW: Enable StatItem usage
}
