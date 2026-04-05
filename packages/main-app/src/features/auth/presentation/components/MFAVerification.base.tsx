/**
 * Base MFAVerification Component
 * 
 * Single responsibility MFA verification with display-only functionality.
 * Extends BaseClassComponent for enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { IBaseMFAVerificationProps, MFAMethod, MFAMethodConfig } from './interfaces/IMFAVerification.base';

/**
 * Base MFAVerification class component
 * Provides display-only MFA verification functionality
 */
class BaseMFAVerification extends PureComponent<IBaseMFAVerificationProps, {
    availableMethods: MFAMethodConfig[];
    isLoading: boolean;
    error: string | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IBaseMFAVerificationProps> = {
        showMethodSelection: true,
        showBackupCode: true,
        maxAttempts: 3,
        resendTimeout: 60,
        className: '',
        testId: 'mfa-verification'
    };

    /**
     * Constructor with proper initialization
     * @param {IBaseMFAVerificationProps} props - Component props
     */
    constructor(props: IBaseMFAVerificationProps) {
        super(props);

        this.state = {
            availableMethods: [],
            isLoading: false,
            error: null
        };
    }

    /**
     * Component lifecycle - load available methods
     */
    public override componentDidMount(): void {
        this.loadAvailableMethods();
    }

    /**
     * Loads available verification methods
     */
    protected loadAvailableMethods = async (): Promise<void> => {
        const { userId, verificationService, availableMethods: propsMethods } = this.props;

        try {
            this.setState({ isLoading: true, error: null });

            if (propsMethods) {
                // Use provided methods
                this.setState({ availableMethods: propsMethods });
            } else if (verificationService) {
                // Load from service
                const methods = await verificationService.getAvailableMethods(userId);
                this.setState({ availableMethods: methods });
            } else {
                // Use default methods for development
                const defaultMethods: MFAMethodConfig[] = [
                    {
                        type: 'totp',
                        name: 'Authenticator App',
                        description: 'Use your authenticator app to generate a code',
                        icon: '📱',
                        available: true,
                        priority: 1
                    },
                    {
                        type: 'sms',
                        name: 'SMS Code',
                        description: 'Receive a verification code via SMS',
                        icon: '💬',
                        available: true,
                        priority: 2
                    },
                    {
                        type: 'backup_code',
                        name: 'Backup Code',
                        description: 'Use one of your backup codes',
                        icon: '🔑',
                        available: true,
                        priority: 3
                    }
                ];
                this.setState({ availableMethods: defaultMethods });
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to load verification methods';
            this.setState({ error: errorMessage });
        } finally {
            this.setState({ isLoading: false });
        }
    };

    /**
     * Gets method display configuration
     * @param {MFAMethod} method - Method type
     * @returns {MFAMethodConfig | null} Method configuration
     */
    protected getMethodConfig = (method: MFAMethod): MFAMethodConfig | null => {
        const { availableMethods } = this.state;
        return availableMethods.find(m => m.type === method) || null;
    };

    /**
     * Renders method selection interface
     * @param {MFAMethodConfig[]} methods - Available methods
     * @returns {ReactNode} Method selection UI
     */
    protected renderMethodSelection = (methods: MFAMethodConfig[]): ReactNode => {
        const { theme, showBackupCode } = this.props;

        const containerStyles = css`
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        const titleStyles = css`
            font-size: 20px;
            font-weight: bold;
            color: #1a1a1a;
            margin-bottom: 8px;
            text-align: center;
        `;

        const subtitleStyles = css`
            font-size: 14px;
            color: #6c757d;
            text-align: center;
            margin-bottom: 24px;
        `;

        const methodButtonStyles = css`
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            background: #ffffff;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                border-color: #007bff;
                background: #f8f9fa;
            }
        `;

        const methodIconStyles = css`
            font-size: 24px;
        `;

        const methodInfoStyles = css`
            flex: 1;
        `;

        const methodNameStyles = css`
            font-size: 16px;
            font-weight: 500;
            color: #1a1a1a;
            margin-bottom: 4px;
        `;

        const methodDescriptionStyles = css`
            font-size: 12px;
            color: #6c757d;
        `;

        const availableMethods = showBackupCode 
            ? methods 
            : methods.filter(m => m.type !== 'backup_code');

        return (
            <div className={containerStyles}>
                <h2 className={titleStyles}>Choose Verification Method</h2>
                <p className={subtitleStyles}>Select how you'd like to verify your identity</p>

                {availableMethods.map((method) => (
                    <button
                        key={method.type}
                        className={methodButtonStyles}
                        onClick={() => this.handleMethodSelect(method.type)}
                        aria-label={`Select ${method.name}`}
                        disabled={!method.available}
                    >
                        <span className={methodIconStyles}>{method.icon}</span>
                        <div className={methodInfoStyles}>
                            <div className={methodNameStyles}>{method.name}</div>
                            <div className={methodDescriptionStyles}>{method.description}</div>
                        </div>
                    </button>
                ))}
            </div>
        );
    };

    /**
     * Renders verification interface for specific method
     * @param {MFAMethod} method - Verification method
     * @returns {ReactNode} Verification UI
     */
    protected renderVerificationInterface = (method: MFAMethod): ReactNode => {
        const methodConfig = this.getMethodConfig(method);
        
        const containerStyles = css`
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        const titleStyles = css`
            font-size: 20px;
            font-weight: bold;
            color: #1a1a1a;
            margin-bottom: 8px;
            text-align: center;
        `;

        const inputStyles = css`
            padding: 12px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            font-size: 16px;
            outline: none;
            transition: border-color 0.2s ease;
            width: 100%;

            &:focus {
                border-color: #007bff;
            }
        `;

        const buttonStyles = css`
            background: #007bff;
            color: #ffffff;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #0056b3;
            }

            &:disabled {
                background: #6c757d;
                cursor: not-allowed;
            }
        `;

        const backButtonStyles = css`
            background: transparent;
            color: #007bff;
            border: 1px solid #007bff;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #f8f9fa;
            }
        `;

        return (
            <div className={containerStyles}>
                <h2 className={titleStyles}>
                    {methodConfig?.icon} {methodConfig?.name}
                </h2>

                <input
                    type="text"
                    placeholder="Enter verification code"
                    className={inputStyles}
                    aria-label="Verification code"
                />

                <button className={buttonStyles} type="button">
                    Verify
                </button>

                <button className={backButtonStyles} type="button">
                    ← Back to methods
                </button>
            </div>
        );
    };

    /**
     * Renders loading state
     * @returns {ReactNode} Loading UI
     */
    protected renderLoading = (): ReactNode => {
        const containerStyles = css`
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 200px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        return (
            <div className={containerStyles}>
                <div>Loading verification methods...</div>
            </div>
        );
    };

    /**
     * Renders error state
     * @param {string} error - Error message
     * @returns {ReactNode} Error UI
     */
    protected renderError = (error: string): ReactNode => {
        const containerStyles = css`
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

        const errorStyles = css`
            color: #dc3545;
            font-size: 14px;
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
            <div className={containerStyles}>
                <div className={errorStyles}>{error}</div>
                <button className={retryButtonStyles} onClick={this.loadAvailableMethods}>
                    Retry
                </button>
            </div>
        );
    };

    /**
     * Handles method selection
     * @param {MFAMethod} method - Selected method
     */
    protected handleMethodSelect = (method: MFAMethod): void => {
        // This will be handled by the interactive component
        console.log('Method selected:', method);
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId, showMethodSelection } = this.props;
        const { availableMethods, isLoading, error } = this.state;

        if (isLoading) {
            return this.renderLoading();
        }

        if (error) {
            return this.renderError(error);
        }

        if (showMethodSelection && availableMethods.length > 0) {
            return (
                <div className={className} data-testid={testId}>
                    {this.renderMethodSelection(availableMethods)}
                </div>
            );
        }

        // Default to first available method
        const firstMethod = availableMethods[0];
        if (firstMethod) {
            return (
                <div className={className} data-testid={testId}>
                    {this.renderVerificationInterface(firstMethod.type)}
                </div>
            );
        }

        return null;
    }
}

export default BaseMFAVerification;
