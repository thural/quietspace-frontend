/**
 * PinInput Component Interfaces
 * 
 * Type definitions for the PinInput component with PIN code functionality.
 */

/**
 * Base component props interface
 */
export interface BaseComponentProps {
    /** Theme object for styling */
    theme?: any;
    /** Additional CSS class name */
    className?: string;
    /** Test ID for testing */
    testId?: string;
}

export interface IPinInputProps extends BaseComponentProps {
    length?: number;
    value?: string;
    onChange?: (value: string) => void;
    type?: 'text' | 'number';
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
}
