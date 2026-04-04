/**
 * Unified LoginForm Component
 * 
 * Complete LoginForm with all atomic capabilities.
 * Combines base and interactive functionality for enterprise use.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import InteractiveLoginForm from './LoginForm.interactive';
import type { ILoginFormProps } from './interfaces';

/**
 * Unified LoginForm class component
 * Complete authentication functionality with all features
 */
class LoginForm extends PureComponent<ILoginFormProps> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<ILoginFormProps> = {
        showSignupLink: true,
        className: '',
        testId: 'login-form'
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
            background: ${theme.colors.background};
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={loadingContainerStyles}>
                    <div>Loading...</div>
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
            <InteractiveLoginForm
                {...this.props}
            />
        );
    }
}

export default LoginForm;
