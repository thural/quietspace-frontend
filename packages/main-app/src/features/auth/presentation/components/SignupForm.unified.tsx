/**
 * Unified SignupForm Component
 * 
 * Complete SignupForm with all atomic capabilities.
 * Combines base and interactive functionality for enterprise use.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import InteractiveSignupForm from './SignupForm.interactive';
import type { ISignupFormProps } from './interfaces/ISignupForm';

/**
 * Unified SignupForm class component
 * Complete registration functionality with all features
 */
class SignupForm extends PureComponent<ISignupFormProps> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<ISignupFormProps> = {
        showLoginLink: true,
        className: '',
        testId: 'signup-form'
    };

    /**
     * Renders loading state
     * @returns {ReactNode} Loading component
     */
    private renderLoading(): ReactNode {
        const { theme, className, testId } = this.props;

        const loadingContainerStyles = css`
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 300px;
            background: #ffffff;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={loadingContainerStyles}>
                    <div>Registering...</div>
                </div>
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { isLoading } = this.props;

        // Show loading spinner if loading
        if (isLoading) {
            return this.renderLoading();
        }

        // Show interactive form with all functionality
        return (
            <InteractiveSignupForm
                {...this.props}
            />
        );
    }
}

export default SignupForm;
