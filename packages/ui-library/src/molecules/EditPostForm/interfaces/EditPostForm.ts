/**
 * EditPostForm Component Interfaces
 * 
 * Defines TypeScript interfaces for EditPostForm component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import type { ThemeTokens } from '@quiet-space/core-theming';

export interface IEditPostFormProps {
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
    theme: ThemeTokens;
    testId?: string;
    // Container props
    postData?: IEditPostFormState['postData'];
    isLoading?: boolean;
    hasError?: boolean;
    error?: Error | null;
    isMounted?: boolean;
    onModalClick?: (e: React.MouseEvent) => void;
    onClearError?: () => void;
    onValidatePost?: () => boolean;
}

export interface IEditPostFormState {
    postData: {
        title: string;
        content: string;
        id: string;
    };
    isLoading: boolean;
    hasError: boolean;
    error: Error | null;
    isMounted: boolean;
}

export interface IEditPostFormService {
    initializePostData(post: any): IEditPostFormState['postData'];
    handleFieldChange(postData: IEditPostFormState['postData'], field: string, value: string): IEditPostFormState['postData'];
    validatePost(postData: IEditPostFormState['postData']): boolean;
    handleSubmit(postData: IEditPostFormState['postData'], onSubmit?: (e: React.FormEvent) => void): Promise<void>;
    handleError(error: Error): void;
}
