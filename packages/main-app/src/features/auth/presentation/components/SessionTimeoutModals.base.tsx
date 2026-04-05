/**
 * Base SessionTimeoutModals Component
 * 
 * Single responsibility session timeout modals with display-only functionality.
 * Extends BaseClassComponent for enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { IBaseSessionTimeoutModalsProps, SessionTimeoutModalType, ISessionTimeoutState } from './interfaces/ISessionTimeoutModals.base';

/**
 * Base SessionTimeoutModals class component
 * Provides display-only session timeout modals functionality
 */
class BaseSessionTimeoutModals extends PureComponent<IBaseSessionTimeoutModalsProps, {
    sessionState: ISessionTimeoutState;
    countdown: string;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IBaseSessionTimeoutModalsProps> = {
        showCountdown: true,
        canExtend: true,
        remainingExtensions: 3,
        className: '',
        testId: 'session-timeout-modals'
    };

    /**
     * Constructor with proper initialization
     * @param {IBaseSessionTimeoutModalsProps} props - Component props
     */
    constructor(props: IBaseSessionTimeoutModalsProps) {
        super(props);

        this.state = {
            sessionState: props.sessionState || {
                isActive: true,
                isWarning: false,
                isFinalWarning: false,
                isExpired: false,
                timeRemaining: 1800, // 30 minutes
                canExtend: true,
                remainingExtensions: 3,
                expiresAt: null,
                lastActivity: new Date()
            },
            countdown: this.formatTimeRemaining(props.sessionState?.timeRemaining || 1800)
        };
    }

    /**
     * Component lifecycle - update countdown
     */
    public override componentDidMount(): void {
        if (this.props.showCountdown) {
            this.startCountdown();
        }
    }

    /**
     * Component lifecycle - cleanup countdown
     */
    public override componentWillUnmount(): void {
        this.stopCountdown();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IBaseSessionTimeoutModalsProps): void {
        if (prevProps.sessionState !== this.props.sessionState) {
            const newSessionState = this.props.sessionState || this.state.sessionState;
            this.setState({
                sessionState: newSessionState,
                countdown: this.formatTimeRemaining(newSessionState.timeRemaining)
            });
        }
    }

    /**
     * Starts countdown timer
     */
    private countdownInterval: NodeJS.Timeout | null = null;

    private startCountdown = (): void => {
        this.stopCountdown();
        
        this.countdownInterval = setInterval(() => {
            this.setState(prevState => {
                const newTimeRemaining = Math.max(0, prevState.sessionState.timeRemaining - 1);
                const newSessionState = {
                    ...prevState.sessionState,
                    timeRemaining: newTimeRemaining
                };
                
                return {
                    sessionState: newSessionState,
                    countdown: this.formatTimeRemaining(newTimeRemaining)
                };
            });
        }, 1000);
    };

    /**
     * Stops countdown timer
     */
    private stopCountdown = (): void => {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
    };

    /**
     * Formats time remaining as MM:SS
     * @param {number} seconds - Time remaining in seconds
     * @returns {string} Formatted time string
     */
    private formatTimeRemaining = (seconds: number): string => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    /**
     * Gets modal configuration based on type
     * @param {SessionTimeoutModalType} modalType - Modal type
     * @returns {Object} Modal configuration
     */
    private getModalConfig = (modalType: SessionTimeoutModalType) => {
        const configs = {
            warning: {
                title: 'Session Timeout Warning',
                message: 'Your session will expire soon',
                icon: '⚠️',
                urgency: 'medium',
                color: '#ffc107'
            },
            final_warning: {
                title: 'Session Expiring Soon',
                message: 'Your session is about to expire',
                icon: '⏰',
                urgency: 'high',
                color: '#fd7e14'
            },
            expired: {
                title: 'Session Expired',
                message: 'Your session has expired',
                icon: '🔒',
                urgency: 'critical',
                color: '#dc3545'
            }
        };
        
        return configs[modalType] || configs.warning;
    };

    /**
     * Renders warning modal
     * @returns {ReactNode} Warning modal UI
     */
    protected renderWarningModal = (): ReactNode => {
        const { theme, canExtend, remainingExtensions, onExtendSession, onDismissWarning } = this.props;
        const { countdown } = this.state;
        const config = this.getModalConfig('warning');

        const modalStyles = css`
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
            border: 2px solid ${config.color};
        `;

        const iconStyles = css`
            font-size: 48px;
            text-align: center;
            margin-bottom: 8px;
        `;

        const titleStyles = css`
            font-size: 20px;
            font-weight: bold;
            color: #1a1a1a;
            text-align: center;
            margin-bottom: 8px;
        `;

        const messageStyles = css`
            font-size: 14px;
            color: #6c757d;
            text-align: center;
            margin-bottom: 16px;
        `;

        const countdownStyles = css`
            font-size: 32px;
            font-weight: bold;
            color: ${config.color};
            text-align: center;
            margin-bottom: 24px;
            font-family: monospace;
        `;

        const buttonContainerStyles = css`
            display: flex;
            gap: 12px;
            justify-content: center;
        `;

        const primaryButtonStyles = css`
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

        const secondaryButtonStyles = css`
            background: transparent;
            color: #6c757d;
            border: 1px solid #6c757d;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #f8f9fa;
            }
        `;

        return (
            <div className={modalStyles}>
                <div className={iconStyles}>{config.icon}</div>
                <h2 className={titleStyles}>{config.title}</h2>
                <p className={messageStyles}>{config.message}</p>
                <div className={countdownStyles}>{countdown}</div>
                
                <div className={buttonContainerStyles}>
                    {canExtend && remainingExtensions > 0 && (
                        <button
                            className={primaryButtonStyles}
                            onClick={() => onExtendSession?.()}
                            type="button"
                        >
                            Extend Session ({remainingExtensions} left)
                        </button>
                    )}
                    
                    <button
                        className={secondaryButtonStyles}
                        onClick={onDismissWarning}
                        type="button"
                    >
                        Dismiss
                    </button>
                </div>
            </div>
        );
    };

    /**
     * Renders final warning modal
     * @returns {ReactNode} Final warning modal UI
     */
    protected renderFinalWarningModal = (): ReactNode => {
        const { theme, canExtend, remainingExtensions, onExtendSession, onDismissFinalWarning } = this.props;
        const { countdown } = this.state;
        const config = this.getModalConfig('final_warning');

        const modalStyles = css`
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #fff3cd;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
            border: 2px solid ${config.color};
        `;

        const iconStyles = css`
            font-size: 48px;
            text-align: center;
            margin-bottom: 8px;
            animation: pulse 1s infinite;
        `;

        const titleStyles = css`
            font-size: 20px;
            font-weight: bold;
            color: #856404;
            text-align: center;
            margin-bottom: 8px;
        `;

        const messageStyles = css`
            font-size: 14px;
            color: #856404;
            text-align: center;
            margin-bottom: 16px;
            font-weight: 500;
        `;

        const countdownStyles = css`
            font-size: 36px;
            font-weight: bold;
            color: ${config.color};
            text-align: center;
            margin-bottom: 24px;
            font-family: monospace;
            animation: blink 1s infinite;
        `;

        const buttonContainerStyles = css`
            display: flex;
            gap: 12px;
            justify-content: center;
        `;

        const primaryButtonStyles = css`
            background: #fd7e14;
            color: #ffffff;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #e85d0c;
            }

            &:disabled {
                background: #6c757d;
                cursor: not-allowed;
            }
        `;

        return (
            <div className={modalStyles}>
                <div className={iconStyles}>{config.icon}</div>
                <h2 className={titleStyles}>{config.title}</h2>
                <p className={messageStyles}>{config.message}!</p>
                <div className={countdownStyles}>{countdown}</div>
                
                <div className={buttonContainerStyles}>
                    {canExtend && remainingExtensions > 0 && (
                        <button
                            className={primaryButtonStyles}
                            onClick={() => onExtendSession?.()}
                            type="button"
                        >
                            Extend Now ({remainingExtensions} left)
                        </button>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Renders expired modal
     * @returns {ReactNode} Expired modal UI
     */
    protected renderExpiredModal = (): ReactNode => {
        const { theme, onSessionExpired } = this.props;
        const config = this.getModalConfig('expired');

        const modalStyles = css`
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #f8d7da;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
            border: 2px solid ${config.color};
        `;

        const iconStyles = css`
            font-size: 48px;
            text-align: center;
            margin-bottom: 8px;
        `;

        const titleStyles = css`
            font-size: 20px;
            font-weight: bold;
            color: #721c24;
            text-align: center;
            margin-bottom: 8px;
        `;

        const messageStyles = css`
            font-size: 14px;
            color: #721c24;
            text-align: center;
            margin-bottom: 24px;
            font-weight: 500;
        `;

        const buttonStyles = css`
            background: #dc3545;
            color: #ffffff;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #c82333;
            }
        `;

        return (
            <div className={modalStyles}>
                <div className={iconStyles}>{config.icon}</div>
                <h2 className={titleStyles}>{config.title}</h2>
                <p className={messageStyles}>{config.message}.</p>
                <p className={messageStyles}>Please log in again to continue.</p>
                
                <button
                    className={buttonStyles}
                    onClick={onSessionExpired}
                    type="button"
                >
                    Log In Again
                </button>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId, showWarning, showFinalWarning, showExpired, modalType } = this.props;
        const { sessionState } = this.state;

        // Determine which modal to show based on props or state
        let modalToShow: SessionTimeoutModalType | null = modalType || null;
        
        if (!modalToShow) {
            if (showExpired || sessionState.isExpired) {
                modalToShow = 'expired';
            } else if (showFinalWarning || sessionState.isFinalWarning) {
                modalToShow = 'final_warning';
            } else if (showWarning || sessionState.isWarning) {
                modalToShow = 'warning';
            }
        }

        if (!modalToShow) {
            return null;
        }

        return (
            <div className={className} data-testid={testId}>
                {modalToShow === 'warning' && this.renderWarningModal()}
                {modalToShow === 'final_warning' && this.renderFinalWarningModal()}
                {modalToShow === 'expired' && this.renderExpiredModal()}
            </div>
        );
    }
}

export default BaseSessionTimeoutModals;
