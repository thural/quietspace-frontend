/**
 * FormControls Component Interfaces
 * 
 * Defines TypeScript interfaces for FormControls component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IFormControlsProps extends ISharedComponentProps {
    isLoading?: boolean;
    isDisabled?: boolean;
    handleSubmit?: () => void;
    submitText?: string;
    loadingText?: string;
    variant?: 'default' | 'primary' | 'secondary' | 'danger';
    layout?: 'horizontal' | 'vertical';
    showCancelButton?: boolean;
    handleCancel?: () => void;
    cancelText?: string;
}

export interface IFormControlsState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
}

export interface IFormControlsService {
    handleSubmitClick(isLoading: boolean, isDisabled: boolean, handleSubmit?: () => void): void;
    handleCancelClick(isLoading: boolean, handleCancel?: () => void): void;
    getButtonVariantClass(buttonVariant: string): string;
    validateFormState(isLoading: boolean, isDisabled: boolean): boolean;
    handleError(error: Error): void;
}
