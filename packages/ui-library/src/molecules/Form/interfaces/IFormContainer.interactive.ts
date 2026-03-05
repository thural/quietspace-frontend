/**
 * Interactive FormContainer Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseFormContainerProps } from './IFormContainer.base';

/**
 * Form field validation configuration
 */
export interface FormFieldValidation {
    /** Field name */
    name: string;
    
    /** Validation rules */
    rules?: Array<{
        required?: boolean;
        message?: string;
        min?: number;
        max?: number;
        pattern?: RegExp;
        validator?: (value: any) => boolean | string;
    }>;
    
    /** Current validation status */
    status?: 'success' | 'warning' | 'error' | 'validating';
    
    /** Validation message */
    message?: string;
}

/**
 * Form data type
 */
export type FormData = Record<string, any>;

/**
 * Interactive FormContainer Component Props - Single Responsibility: Interactive Form Layout
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseFormContainerProps with interaction capabilities
 * - IBaseFormContainerProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onSubmit, onReset, onValuesChange, onFieldsChange, onFinish, onValidationChange
 */
export interface IInteractiveFormContainerProps extends 
    IBaseFormContainerProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseFormContainerProps (including onClick)
    
    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;
    
    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;
    
    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLFormElement>) => void;
    
    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLFormElement>) => void;
    
    /** Key down handler */
    onKeyDown?: (event: React.KeyboardEvent<HTMLFormElement>) => void;
    
    /** Key up handler */
    onKeyUp?: (event: React.KeyboardEvent<HTMLFormElement>) => void;
    
    /** Touch start handler (mobile) */
    onTouchStart?: (event: React.TouchEvent<HTMLFormElement>) => void;
    
    /** Touch end handler (mobile) */
    onTouchEnd?: (event: React.TouchEvent<HTMLFormElement>) => void;
    
    /** Touch move handler (mobile) */
    onTouchMove?: (event: React.TouchEvent<HTMLFormElement>) => void;
    
    /** Long press handler for mobile */
    onLongPress?: () => void;
    
    /** Scroll handler */
    onScroll?: (event: Event) => void;
    
    /** Resize handler */
    onResize?: (event: UIEvent) => void;
    
    // Component-specific extensions
    /** Form submit handler */
    onSubmit?: (values: FormData) => void | Promise<void>;
    
    /** Form reset handler */
    onReset?: () => void;
    
    /** Values change handler */
    onValuesChange?: (changedValues: FormData, allValues: FormData) => void;
    
    /** Fields change handler */
    onFieldsChange?: (changedFields: any[], allFields: any[]) => void;
    
    /** Form finish handler (successful validation) */
    onFinish?: (values: FormData) => void | Promise<void>;
    
    /** Form finish failed handler (validation failed) */
    onFinishFailed?: (errorInfo: { values: FormData; errorFields: any[]; outOfDate: boolean }) => void;
    
    /** Validation change handler */
    onValidationChange?: (valid: boolean, errors: Record<string, string[]>) => void;
    
    /** Initial form values */
    initialValues?: FormData;
    
    /** Current form values */
    values?: FormData;
    
    /** Form field validations */
    validations?: FormFieldValidation[];
    
    /** Whether to validate on change */
    validateOnChange?: boolean;
    
    /** Whether to validate on blur */
    validateOnBlur?: boolean;
    
    /** Whether to validate on submit only */
    validateOnSubmit?: boolean;
    
    /** Whether form is submitting */
    submitting?: boolean;
    
    /** Whether to preserve values on unmount */
    preserveValues?: boolean;
    
    /** Form name */
    name?: string;
    
    /** Auto complete attribute */
    autoComplete?: string;
    
    /** No validate attribute */
    noValidate?: boolean;
}
