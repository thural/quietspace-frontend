/**
 * CreatePostForm Component Interfaces
 * 
 * Defines TypeScript interfaces for the CreatePostForm component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ConsumerFn } from "@/shared/types/genericTypes";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import type { ThemeTokens } from '@quiet-space/core-theming';

export interface ICreatePostFormProps extends ISharedComponentProps {
    toggleForm: ConsumerFn;
    userId?: string;
    title?: string;
    text?: string;
    viewAccess?: string;
    disabled?: boolean;
    loading?: boolean;
    theme: ThemeTokens;
}

export interface ICreatePostFormState {
    formData: {
        title: string;
        text: string;
        viewAccess: string;
        imageUrl?: string;
        pollOptions?: string[];
    };
    isSubmitting: boolean;
    hasError: boolean;
    error: Error | null;
    showPollOptions: boolean;
    isMounted: boolean;
}

export interface ICreatePostFormService {
    initializeForm(props: ICreatePostFormProps): void;
    handleInputChange(field: string, value: string): void;
    handleImageUpload(file: File): Promise<void>;
    handlePollOptionChange(index: number, value: string): void;
    addPollOption(): void;
    removePollOption(index: number): void;
    handleSubmit(): Promise<void>;
    handleError(error: Error): void;
    validateForm(): boolean;
}
