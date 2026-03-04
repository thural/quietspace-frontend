/**
 * FormControls Component - Pure UI Component
 * 
 * A pure form controls component that renders form action buttons without
 * internal state management. All business logic is handled by FormControlsContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for FormControls component
 */
export interface IFormControlsProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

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

    // Container-managed props
    /** Error state from container */
    error?: Error | null;

    /** Submit handler from container */
    onSubmit?: () => void;
}

/**
 * Creates styles for FormControls component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IFormControlsProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createFormControlsStyles = (theme: ThemeTokens, props: IFormControlsProps): { [key: string]: string } => {
    const { disabled = false, isLoading = false, variant = 'default' } = props;

    return {
        container: css`
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.md} 0;
            margin-top: ${theme.spacing.lg};
        `,

        button: css`
            padding: ${theme.spacing.sm} ${theme.spacing.lg};
            background: ${variant === 'primary' ? theme.colors.brand[500] :
                variant === 'secondary' ? theme.colors.neutral[500] :
                    theme.colors.background.primary};
            color: ${variant === 'primary' || variant === 'secondary' ? 'white' : theme.colors.text.primary};
            border: none;
            border-radius: ${theme.radius.md};
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            opacity: ${disabled ? 0.6 : 1};
            pointer-events: ${disabled ? 'none' : 'auto'};
            
            &:hover:not(:disabled) {
                background: ${variant === 'primary' ? theme.colors.brand[600] :
                variant === 'secondary' ? theme.colors.neutral[600] :
                    theme.colors.background.secondary};
                transform: translateY(-1px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
            
            &:focus {
                outline: 2px solid ${variant === 'primary' ? theme.colors.brand[500] :
                variant === 'secondary' ? theme.colors.neutral[500] :
                    theme.colors.brand[500]};
                outline-offset: 2px;
            }
            
            &:disabled {
                cursor: not-allowed;
                opacity: 0.6;
            }
        `,

        errorMessage: css`
            color: ${theme.colors.semantic.error};
            font-size: ${theme.typography.fontSize.sm};
            margin-top: ${theme.spacing.sm};
            padding: ${theme.spacing.sm};
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.2);
            border-radius: ${theme.radius.sm};
        `
    };
};

/**
 * Pure FormControls Component
 * 
 * Renders form action buttons without internal state management.
 * All business logic is handled by FormControlsContainer.
 */
class FormControls extends PureComponent<IFormControlsProps> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IFormControlsProps> = {
        disabled: false,
        isLoading: false,
        submitText: 'Submit',
        loadingText: 'Loading...',
        className: '',
        variant: 'default',
        testId: 'form-controls'
    };

    /**
     * Renders error message if present
     * @returns {ReactNode | null} Error message component
     */
    private renderError(): ReactNode | null {
        const { error } = this.props;

        if (!error) return null;

        const styles = createFormControlsStyles(this.props.theme, this.props);

        return (
            <div className={styles.errorMessage}>
                {error.message}
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    override render(): ReactNode {
        const {
            children,
            className,
            testId,
            isLoading,
            disabled,
            submitText,
            loadingText,
            variant,
            onSubmit
        } = this.props;

        const styles = createFormControlsStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
            >
                {children && (
                    <div>
                        {children}
                    </div>
                )}

                <button
                    className={styles.button}
                    disabled={disabled || isLoading}
                    onClick={onSubmit}
                    type="submit"
                    aria-busy={isLoading}
                    aria-label={isLoading ? loadingText : submitText}
                >
                    {isLoading ? loadingText : submitText}
                </button>

                {this.renderError()}
            </div>
        );
    }
}

export default FormControls;
