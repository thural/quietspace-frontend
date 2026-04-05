/**
 * Unified MFAVerification Component
 * 
 * Complete MFAVerification with all atomic capabilities.
 * Combines base and interactive functionality for enterprise use.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import InteractiveMFAVerification from './MFAVerification.interactive';
import type { IMFAVerificationProps, MFAMethod } from './interfaces/IMFAVerification';

/**
 * Unified MFAVerification class component
 * Complete multi-factor authentication functionality with all features
 */
class MFAVerification extends PureComponent<IMFAVerificationProps> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IMFAVerificationProps> = {
        showMethodSelection: true,
        showBackupCode: true,
        maxAttempts: 3,
        resendTimeout: 60,
        className: '',
        testId: 'mfa-verification'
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
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={loadingContainerStyles}>
                    <div>Loading verification...</div>
                </div>
            </div>
        );
    }

    /**
     * Renders success state
     * @returns {ReactNode} Success component
     */
    private renderSuccess(): ReactNode {
        const { theme, className, testId } = this.props;

        const successContainerStyles = css`
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            padding: 24px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        const iconStyles = css`
            font-size: 48px;
            color: #28a745;
        `;

        const titleStyles = css`
            font-size: 20px;
            font-weight: bold;
            color: #1a1a1a;
            text-align: center;
        `;

        const messageStyles = css`
            font-size: 14px;
            color: #6c757d;
            text-align: center;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={successContainerStyles}>
                    <div className={iconStyles}>✓</div>
                    <div className={titleStyles}>Verification Successful</div>
                    <div className={messageStyles}>
                        Your identity has been verified successfully.
                    </div>
                </div>
            </div>
        );
    }

    /**
     * Renders error state
     * @param {string} error - Error message
     * @returns {ReactNode} Error component
     */
    private renderError(error: string): ReactNode {
        const { theme, className, testId, onVerificationComplete } = this.props;

        const errorContainerStyles = css`
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            padding: 24px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        const iconStyles = css`
            font-size: 48px;
            color: #dc3545;
        `;

        const titleStyles = css`
            font-size: 20px;
            font-weight: bold;
            color: #1a1a1a;
            text-align: center;
        `;

        const messageStyles = css`
            font-size: 14px;
            color: #dc3545;
            text-align: center;
        `;

        const retryButtonStyles = css`
            background: #007bff;
            color: #ffffff;
            border: none;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #0056b3;
            }
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={errorContainerStyles}>
                    <div className={iconStyles}>✗</div>
                    <div className={titleStyles}>Verification Failed</div>
                    <div className={messageStyles}>{error}</div>
                    <button 
                        className={retryButtonStyles}
                        onClick={() => onVerificationComplete?.({ success: false, error })}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { isLoading, verificationState } = this.props;

        // Show loading spinner if loading
        if (isLoading) {
            return this.renderLoading();
        }

        // Show state-specific UI
        switch (verificationState) {
            case 'success':
                return this.renderSuccess();
            case 'error':
                return this.renderError('Verification failed. Please try again.');
            default:
                // Show interactive form with all functionality
                return (
                    <InteractiveMFAVerification
                        {...this.props}
                    />
                );
        }
    }
}

export default MFAVerification;
