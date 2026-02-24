/**
 * Form Controls Component - Enterprise Class-Based Implementation
 * 
 * This component provides a flexible area for form controls, including a submit button
 * and any additional children components. It implements the IFormControls interface for
 * consistent behavior across the application. The submit button can be disabled and shows
 * a loading state when the form is submitting.
 * 
 * Converted to class-based component following enterprise patterns with proper state management,
 * lifecycle handling, and @emotion/css styling with theme integration.
 * 
 * @author QuietSpace Frontend Team
 * @version 2.0.0
 * @since 2025-01-01
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IFormControls } from '../../interfaces/componentInterfaces';
import { GenericWrapper } from '@shared-types/sharedComponentTypes';

/**
 * Props for FormControls component
 */
interface IFormControlsProps extends IFormControls, GenericWrapper {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    /** Additional CSS classes */
    className?: string;
    /** Test ID for testing infrastructure */
    testId?: string;
}

/**
 * State for FormControls component
 */
interface IFormControlsState {
    /** Internal loading state for smooth transitions */
    isInternalLoading: boolean;
    /** Error state for form submission */
    error: Error | null;
}

/**
 * Creates form controls container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
const createContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md} 0;
  margin-top: ${theme.spacing.lg};
`;

/**
 * Creates button styles for form controls
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isLoading - Whether button is in loading state
 * @returns {string} CSS string for button styling
 */
const createButtonStyles = (theme: ThemeTokens, isLoading: boolean = false): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  background: ${isLoading ? theme.colors.text.muted : theme.colors.brand?.['500']};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.md};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: ${isLoading ? 'not-allowed' : 'pointer'};
  opacity: ${isLoading ? 0.7 : 1};
  transition: all 0.2s ease-in-out;
  min-width: 120px;

  &:hover:not(:disabled) {
    background: ${theme.colors.brand?.['600']};
    transform: translateY(-1px);
    box-shadow: 0 4px 8px ${theme.colors.shadow.medium};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * FormControls class component with enterprise patterns
 */
class FormControls extends PureComponent<IFormControlsProps, IFormControlsState> {

    /**
     * Default props for the component
     */
    static defaultProps: Partial<IFormControlsProps> = {
        submitText: 'Post',
        loadingText: 'Posting...',
        variant: 'default',
        className: '',
        testId: 'form-controls'
    };

    /**
     * Constructor with proper initialization
     * @param {IFormControlsProps} props - Component props
     */
    constructor(props: IFormControlsProps) {
        super(props);

        this.state = {
            isInternalLoading: false,
            error: null
        };

        // Explicit method binding for enterprise patterns
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleError = this.handleError.bind(this);
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        // Initialize component
        this.validateProps();
    }

    /**
     * Component did update lifecycle
     * @param {IFormControlsProps} prevProps - Previous props
     */
    public componentDidUpdate(prevProps: IFormControlsProps): void {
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
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, handleSubmit } = this.props;

        if (!theme) {
            throw new Error('FormControls: theme prop is required for enterprise consistency');
        }

        if (!handleSubmit || typeof handleSubmit !== 'function') {
            throw new Error('FormControls: handleSubmit prop is required and must be a function');
        }
    }

    /**
     * Handles form submission with error handling
     * @param {React.MouseEvent} event - Click event
     */
    private handleSubmit = async (event: React.MouseEvent): Promise<void> => {
        const { handleSubmit, isDisabled, isLoading } = this.props;

        // Prevent submission if disabled or loading
        if (isDisabled || isLoading || this.state.isInternalLoading) {
            event.preventDefault();
            return;
        }

        try {
            await handleSubmit(event);
        } catch (error) {
            this.handleError(error as Error);
        }
    };

    /**
     * Handles errors with proper logging
     * @param {Error} error - Error to handle
     */
    private handleError = (error: Error): void => {
        console.error('FormControls: Error during form submission', error);
        this.setState({ error });

        // Clear error after 5 seconds
        setTimeout(() => {
            this.setState({ error: null });
        }, 5000);
    };

    /**
     * Renders error message if present
     * @returns {ReactNode | null} Error message component
     */
    private renderError(): ReactNode | null {
        const { error } = this.state;

        if (!error) return null;

        return (
            <div
                className={css`
                    color: ${this.props.theme.colors.error?.['500']};
                    font-size: ${this.props.theme.typography.fontSize.sm};
                    margin-top: ${this.props.theme.spacing.sm};
                    padding: ${this.props.theme.spacing.sm};
                    background: ${this.props.theme.colors.error?.['50']};
                    border: 1px solid ${this.props.theme.colors.error?.['200']};
                    border-radius: ${this.props.theme.radius.sm};
                `}
            >
                {error.message}
            </div>
        );
    }

    /**
     * Renders the component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const {
            children,
            className,
            testId,
            isLoading,
            isDisabled,
            submitText,
            loadingText,
            variant,
            theme
        } = this.props;

        const { isInternalLoading, error } = this.state;
        const isCurrentlyLoading = isLoading || isInternalLoading;

        // Create styles using theme
        const containerStyles = createContainerStyles(theme);
        const buttonStyles = createButtonStyles(theme, isCurrentlyLoading);

        return (
            <div
                className={cx(containerStyles, className)}
                data-testid={testId}
                data-variant={variant}
            >
                {/* Children components */}
                {children && (
                    <div className={css`
                        display: flex;
                        align-items: center;
                        gap: ${theme.spacing.sm};
                    `}>
                        {children}
                    </div>
                )}

                {/* Submit button */}
                <button
                    className={buttonStyles}
                    disabled={isDisabled || isCurrentlyLoading}
                    onClick={this.handleSubmit}
                    type="submit"
                    aria-busy={isCurrentlyLoading}
                    aria-label={isCurrentlyLoading ? loadingText : submitText}
                >
                    {isCurrentlyLoading ? loadingText : submitText}
                </button>

                {/* Error display */}
                {this.renderError()}
            </div>
        );
    }
}

export default FormControls;