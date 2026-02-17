/**
 * ToggleFormSection Component Interfaces
 * 
 * Defines TypeScript interfaces for the ToggleFormSection component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IToggleFormSectionProps extends ISharedComponentProps {
    user: any;
    handleClick: () => void;
    placeholder?: string;
    buttonText?: string;
    disabled?: boolean;
    layout?: 'horizontal' | 'vertical' | 'stacked';
    inputValue?: string;
    onInputChange?: (value: string) => void;
}

export interface IToggleFormSectionState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    localInputValue: string;
}

export interface IToggleFormSectionService {
    handleInputClick(handleClick: () => void, disabled: boolean): void;
    handleButtonClick(handleClick: () => void, disabled: boolean): void;
    handleInputChange(value: string, onInputChange?: (value: string) => void): string;
    handleKeyPress(e: React.KeyboardEvent<HTMLInputElement>, handleClick: () => void, disabled: boolean): void;
    getLayoutStyles(layout: 'horizontal' | 'vertical' | 'stacked'): React.CSSProperties;
    validateUser(user: any): boolean;
    handleError(error: Error): void;
}
