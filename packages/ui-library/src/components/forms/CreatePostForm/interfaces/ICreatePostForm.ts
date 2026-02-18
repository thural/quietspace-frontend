import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { ConsumerFn } from "@/shared/types/genericTypes";

/**
 * Props for the CreatePostForm component.
 * 
 * @interface ICreatePostFormProps
 * @property {ConsumerFn} toggleForm - Function to toggle the visibility of the form.
 * @property {string} [userId] - User ID for the post creator.
 * @property {string} [title] - Initial title value.
 * @property {string} [text] - Initial text content.
 * @property {string} [viewAccess] - Initial view access setting.
 * @property {boolean} [disabled] - Whether the form is disabled.
 * @property {boolean} [loading] - Whether the form is in loading state.
 */
export interface ICreatePostFormProps extends ISharedComponentProps {
    toggleForm: ConsumerFn;
    userId?: string;
    title?: string;
    text?: string;
    viewAccess?: string;
    disabled?: boolean;
    loading?: boolean;
}
