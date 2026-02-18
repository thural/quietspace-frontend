/**
 * PollForm Component Interfaces
 * 
 * Defines TypeScript interfaces for the PollForm component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IPollFormProps extends ISharedComponentProps {
    postData: any;
    handleChange: (field: string, value: string) => void;
    togglePoll: () => void;
    pollView: any;
    maxOptions?: number;
    showValidation?: boolean;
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
