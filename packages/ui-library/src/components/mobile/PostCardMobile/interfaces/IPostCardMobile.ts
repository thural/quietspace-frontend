import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for PostCardMobile component.
 * 
 * @interface IPostCardMobileProps
 * @property {any} post - The post data object containing post information.
 * @property {'compact' | 'minimal' | 'detailed'} [variant] - Mobile variant style.
 * @property {(postId: string) => void} [onClick] - Function to handle post click.
 * @property {(postId: string) => void} [onLike] - Function to handle like action.
 * @property {(postId: string) => void} [onComment] - Function to handle comment action.
 * @property {(postId: string) => void} [onShare] - Function to handle share action.
 * @property {boolean} [showFullContent] - Whether to show full content without truncation.
 * @property {number} [maxContentLength] - Maximum length for content truncation.
 * @property {boolean} [showInteractions] - Whether to show interaction buttons.
 * @property {boolean} [showTimestamp] - Whether to show post timestamp.
 */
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
