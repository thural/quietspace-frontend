/**
 * CreateRepostForm Component Interfaces
 * 
 * Defines TypeScript interfaces for the CreateRepostForm component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/interfaces/ISharedComponents";

export interface ICreateRepostFormProps {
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
    testId?: string;
    // Container props
    repostData?: {
        text: string;
        originalPostId: string;
    };
    isLoading?: boolean;
    hasError?: boolean;
    error?: Error | null;
    isValid?: boolean;
    onClearError?: () => void;
    onClearLoading?: () => void;
}

export interface ICreateRepostFormState {
    repostData: {
        text: string;
        originalPostId: string;
    };
    isLoading: boolean;
    hasError: boolean;
    error: Error | null;
    isMounted: boolean;
}

export interface ICreateRepostFormService {
    initializeRepostData(originalPost: any, repostText?: string): ICreateRepostFormState['repostData'];
    handleTextChange(repostData: ICreateRepostFormState['repostData'], text: string): ICreateRepostFormState['repostData'];
    validateRepost(repostData: ICreateRepostFormState['repostData']): boolean;
    formatOriginalPost(originalPost: any): any;
    handleSubmit(repostData: ICreateRepostFormState['repostData'], onSubmit?: (e: React.FormEvent) => void): Promise<void>;
    handleError(error: Error): void;
}
