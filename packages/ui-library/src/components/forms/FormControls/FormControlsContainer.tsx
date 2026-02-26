/**
 * FormControls Container Component
 * 
 * Enterprise container component that manages form controls state and business logic.
 * Handles submission, loading states, and error management while keeping the
 * FormControls component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import FormControls from './FormControls';

/**
 * FormControls Container Props Interface
 */
export interface IFormControlsContainerProps {
    /** Submit handler callback */
    handleSubmit?: () => void;
    /** Disabled state */
    disabled?: boolean;
    /** Loading state */
    isLoading?: boolean;
    /** Submit button text */
    submitText?: string;
    /** Loading text */
    loadingText?: string;
    /** Additional CSS class name */
    className?: string;
    /** Test ID for testing */
    testId?: string;
    /** Button variant */
    variant?: 'default' | 'primary' | 'secondary';
    /** Child components */
    children?: ReactNode;
    /** Theme object for token access (required for enterprise consistency) */
    theme: ThemeTokens;
}

/**
 * FormControls Container State Interface
 */
export interface IFormControlsContainerState {
    isInternalLoading: boolean;
    error: Error | null;
}

/**
 * FormControls Container Component
 * 
 * Enterprise container component that manages all form controls business logic
 * including submission handling, loading states, and error management.
 */
export class FormControlsContainer extends PureComponent<IFormControlsContainerProps, IFormControlsContainerState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IFormControlsContainerProps> = {
        disabled: false,
        isLoading: false,
        submitText: 'Submit',
        loadingText: 'Loading...',
        className: '',
        variant: 'default',
        testId: 'form-controls'
    };

    /**
     * Constructor with proper initialization
     * @param {IFormControlsContainerProps} props - Component props
     */
    constructor(props: IFormControlsContainerProps) {
        super(props);

        this.state = {
            isInternalLoading: false,
            error: null
        };
    }

    /**
     * Component did update lifecycle
     * @param {IFormControlsContainerProps} prevProps - Previous props
     */
    override componentDidUpdate(prevProps: IFormControlsContainerProps): void {
        const { isLoading } = this.props;
        const { isLoading: prevIsLoading } = prevProps;

        // Handle loading state changes for smooth transitions
        if (isLoading !== prevIsLoading) {
            if (isLoading && !prevIsLoading) {
                // Start loading
                this.setState({ isInternalLoading: true });
            } else if (!isLoading && prevIsLoading) {
                // End loading with slight delay for smooth transition
                setTimeout(() => {
                    this.setState({ isInternalLoading: false });
                }, 200);
            }
        }
    }

    /**
     * Handles form submission with error handling
     */
    private handleFormSubmit = async (): Promise<void> => {
        const { handleSubmit, disabled } = this.props;

        if (disabled || this.state.isInternalLoading) {
            return;
        }

        try {
            this.setState({ error: null, isInternalLoading: true });
            
            if (handleSubmit) {
                await handleSubmit();
            }
        } catch (error) {
            this.setState({ error: error as Error });
        } finally {
            this.setState({ isInternalLoading: false });
        }
    };

    /**
     * Render FormControls container
     */
    override render(): ReactNode {
        const { theme, testId, isLoading, disabled, submitText, loadingText, variant, children, className } = this.props;
        const { isInternalLoading, error } = this.state;

        if (!theme) {
            throw new Error('FormControlsContainer component requires a theme prop');
        }

        const isCurrentlyLoading = isLoading || isInternalLoading;
        
        return (
            <FormControls
                theme={theme}
                testId={testId}
                disabled={disabled}
                isLoading={isCurrentlyLoading}
                submitText={submitText}
                loadingText={loadingText}
                variant={variant}
                children={children}
                className={className}
                error={error}
                onSubmit={this.handleFormSubmit}
            />
        );
    }
}

export default FormControlsContainer;
