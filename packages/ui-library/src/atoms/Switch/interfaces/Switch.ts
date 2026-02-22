/**
 * Switch Component Interfaces
 * 
 * Type definitions for the Switch component with toggle functionality.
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

export interface ISwitchProps extends BaseComponentProps {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    labelPosition?: 'left' | 'right';
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
}
