import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for EditPostForm component.
 * 
 * @interface IEditPostFormProps
 * @property {any} post - The post being edited.
 * @property {any} user - The user editing the post.
 * @property {any} [formData] - Current form data.
 * @property {(field: string, value: string) => void} [onFieldChange] - Handler for field changes.
 * @property {(e: React.FormEvent) => void} [onSubmit] - Handler for form submission.
 * @property {() => void} [onCancel] - Handler for canceling edit.
 * @property {boolean} [isSubmitting] - Whether the form is submitting.
 * @property {boolean} [isDisabled] - Whether the form is disabled.
 * @property {string} [minHeight] - Minimum height for text input.
 * @property {string} [placeholder] - Placeholder text for input.
 * @property {boolean} [showTitle] - Whether to show title field.
 */
export interface IEditPostFormProps extends ISharedComponentProps {
    post: any;
    user: any;
    formData?: any;
    onFieldChange?: (field: string, value: string) => void;
    onSubmit?: (e: React.FormEvent) => void;
    onCancel?: () => void;
    isSubmitting?: boolean;
    isDisabled?: boolean;
    minHeight?: string;
    placeholder?: string;
    showTitle?: boolean;
}
