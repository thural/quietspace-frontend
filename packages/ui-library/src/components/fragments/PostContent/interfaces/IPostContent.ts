import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { ConsumerFn } from "@/shared/types/genericTypes";

/**
 * Props for the PostContent component.
 * 
 * @interface IPostContentProps
 * @property {ConsumerFn} [handleContentClick] - Function to handle clicks on the post content.
 * @property {any} post - The post data object containing the post's content and metadata.
 * @property {boolean} [showFullContent] - Whether to show full content without truncation.
 * @property {number} [maxLength] - Maximum length for content truncation.
 */
export interface IPostContentProps extends ISharedComponentProps {
    handleContentClick?: ConsumerFn;
    post: any;
    showFullContent?: boolean;
    maxLength?: number;
}
