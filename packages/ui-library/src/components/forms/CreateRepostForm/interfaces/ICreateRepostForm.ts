import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for CreateRepostForm component.
 * 
 * @interface ICreateRepostFormProps
 * @property {any} originalPost - The original post being reposted.
 * @property {any} user - The user creating the repost.
 * @property {string} [repostText] - Initial repost text.
 * @property {(text: string) => void} [onTextChange] - Handler for text changes.
 * @property {(e: React.FormEvent) => void} [onSubmit] - Handler for form submission.
 * @property {() => void} [onToggleForm] - Handler for toggling form visibility.
 * @property {boolean} [isSubmitting] - Whether the form is submitting.
 * @property {boolean} [isDisabled] - Whether the form is disabled.
 * @property {string} [minHeight] - Minimum height for text input.
 * @property {string} [placeholder] - Placeholder text for input.
 */
export interface ICreateRepostFormProps extends ISharedComponentProps {
    originalPost: any;
    user: any;
    repostText?: string;
    onTextChange?: (text: string) => void;
    onSubmit?: (e: React.FormEvent) => void;
    onToggleForm?: () => void;
    isSubmitting?: boolean;
    isDisabled?: boolean;
    minHeight?: string;
    placeholder?: string;
}
