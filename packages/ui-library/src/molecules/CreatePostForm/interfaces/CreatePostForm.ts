/**
 * CreatePostForm Component Interfaces
 * 
 * Defines TypeScript interfaces for CreatePostForm component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import type { ThemeTokens } from '@quiet-space/core-theming';

// Define ConsumerFn locally
type ConsumerFn = () => void;

export interface ICreatePostFormProps {
    toggleForm: ConsumerFn;
    userId?: string;
    title?: string;
    text?: string;
    viewAccess?: string;
    disabled?: boolean;
    loading?: boolean;
    theme: ThemeTokens;
    testId?: string;
    // Container props
    formData?: {
        title: string;
        text: string;
        viewAccess: string;
        imageUrl?: string;
        pollOptions?: string[];
    };
    isSubmitting?: boolean;
    hasError?: boolean;
    error?: Error | null;
    showPollOptions?: boolean;
    onInputChange?: (field: string, value: string) => void;
    onSubmit?: () => void;
    onFileChange?: (file: File | null) => Promise<void>;
    onViewSelect?: (option: string) => void;
    onTogglePoll?: () => void;
    onPollOptionChange?: (index: number, value: string) => void;
    onAddPollOption?: () => void;
    onRemovePollOption?: (index: number) => void;
    onClearError?: () => void;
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
