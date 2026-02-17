import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for PostCardWide component.
 * 
 * @interface IPostCardWideProps
 * @property {any} post - The post data object containing post information.
 * @property {'full' | 'magazine' | 'featured'} [variant] - Wide layout variant.
 * @property {(postId: string) => void} [onClick] - Function to handle post click.
 * @property {(postId: string) => void} [onLike] - Function to handle like action.
 * @property {(postId: string) => void} [onComment] - Function to handle comment action.
 * @property {(postId: string) => void} [onShare] - Function to handle share action.
 * @property {boolean} [showAuthor] - Whether to show author information.
 * @property {boolean} [showMedia] - Whether to show media preview.
 * @property {boolean} [showFullContent] - Whether to show full content without truncation.
 * @property {number} [maxContentLength] - Maximum length for content truncation.
 * @property {boolean} [showInteractions] - Whether to show interaction buttons.
 * @property {boolean} [showTimestamp] - Whether to show post timestamp.
 */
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
