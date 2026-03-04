/**
 * PollForm Component Interfaces
 * 
 * Defines TypeScript interfaces for the PollForm component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/interfaces/ISharedComponents";

export interface IPollFormProps {
    postData: any;
    handleChange: (field: string, value: string) => void;
    togglePoll: () => void;
    pollView: any;
    maxOptions?: number;
    showValidation?: boolean;
    testId?: string;
    // Container props
    validationErrors?: Record<number, boolean>;
    hasError?: boolean;
    error?: Error | null;
    onOptionChange?: (field: string, value: string) => void;
    onTogglePoll?: () => void;
    onClearError?: () => void;
}

export interface IPollFormState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    validationErrors: Record<number, boolean>;
}

export interface IPollFormService {
    validateOption(optionNumber: number, postData: any): boolean;
    getValidationErrors(postData: any, maxOptions: number): Record<number, boolean>;
    handleOptionChange(field: string, value: string, handleChange: (field: string, value: string) => void): void;
    handleError(error: Error): void;
}
