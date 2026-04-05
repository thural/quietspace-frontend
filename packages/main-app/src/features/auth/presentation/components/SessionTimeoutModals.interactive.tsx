/**
 * Interactive SessionTimeoutModals Component
 * 
 * Extends base session timeout modals with comprehensive interaction patterns
 * for maximum reusability across different session management contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import BaseSessionTimeoutModals from './SessionTimeoutModals.base';
import type { 
    IInteractiveSessionTimeoutModalsProps, 
    SessionTimeoutModalType,
    ISessionTimeoutState,
    ISessionTimeoutService
} from './interfaces/ISessionTimeoutModals.base';

/**
 * Interactive SessionTimeoutModals class component
 * Extends base modals with interaction handlers
 */
class InteractiveSessionTimeoutModals extends PureComponent<IInteractiveSessionTimeoutModalsProps, {
    isVisible: boolean;
    isCountingDown: boolean;
    isExtending: boolean;
    countdownSeconds: number;
    activityDetectionEnabled: boolean;
    lastActivity: Date;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractiveSessionTimeoutModalsProps> = {
        position: 'center',
        animation: 'fade',
        dismissible: true,
        showCloseButton: false,
        showBackdrop: true,
        backdropClickable: false,
        playSound: false,
        vibrate: false,
        className: '',
        testId: 'session-timeout-modals'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractiveSessionTimeoutModalsProps} props - Component props
     */
    constructor(props: IInteractiveSessionTimeoutModalsProps) {
        super(props);

        this.state = {
            isVisible: props.isVisible !== false,
            isCountingDown: props.isCountingDown !== false,
            isExtending: props.isExtending || false,
            countdownSeconds: props.countdownSeconds || 1800,
            activityDetectionEnabled: true,
            lastActivity: new Date()
        };
    }

    /**
     * Component lifecycle - setup activity detection
     */
    public override componentDidMount(): void {
        this.setupActivityDetection();
        this.startCountdown();
    }

    /**
     * Component lifecycle - cleanup
     */
    public override componentWillUnmount(): void {
        this.cleanupActivityDetection();
        this.stopCountdown();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IInteractiveSessionTimeoutModalsProps): void {
        if (prevProps.isVisible !== this.props.isVisible) {
            this.setState({ isVisible: this.props.isVisible !== false });
        }
        
        if (prevProps.countdownSeconds !== this.props.countdownSeconds) {
            this.setState({ countdownSeconds: this.props.countdownSeconds || 1800 });
        }
    }

    /**
     * Countdown timer interval
     */
    private countdownInterval: NodeJS.Timeout | null = null;

    /**
     * Starts countdown timer
     */
    private startCountdown = (): void => {
        this.stopCountdown();
        
        this.countdownInterval = setInterval(() => {
            this.setState(prevState => {
                const newCountdown = Math.max(0, prevState.countdownSeconds - 1);
                const newState = { countdownSeconds: newCountdown };
                
                // Trigger countdown change callback
                if (this.props.onCountdownChange) {
                    this.props.onCountdownChange(newCountdown);
                }
                
                // Check for session expiration
                if (newCountdown === 0) {
                    this.handleSessionExpired();
                }
                
                return newState;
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
     * Sets up activity detection
     */
    private setupActivityDetection = (): void => {
        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
        
        events.forEach(event => {
            document.addEventListener(event, this.handleActivityDetected, true);
        });
    };

    /**
     * Cleans up activity detection
     */
    private cleanupActivityDetection = (): void => {
        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
        
        events.forEach(event => {
            document.removeEventListener(event, this.handleActivityDetected, true);
        });
    };

    /**
     * Handles activity detection
     */
    private handleActivityDetected = (): void => {
        const { onActivityDetected, timeoutService } = this.props;
        const { activityDetectionEnabled } = this.state;
        
        if (!activityDetectionEnabled) {
            return;
        }
        
        this.setState({ lastActivity: new Date() });
        
        // Update activity in service
        if (timeoutService) {
            timeoutService.updateActivity().catch(error => {
                console.error('Failed to update activity:', error);
            });
        }
        
        if (onActivityDetected) {
            onActivityDetected();
        }
    };

    /**
     * Handles session extension
     */
    protected handleExtendSession = async (minutes?: number): Promise<void> => {
        const { timeoutService, onExtendSession, onExtensionSuccess, onExtensionFailure, config } = this.props;
        
        try {
            this.setState({ isExtending: true });
            
            let success = false;
            let newExpiryTime: Date | null = null;
            
            if (timeoutService) {
                success = await timeoutService.extendSession(minutes);
                if (success) {
                    const state = await timeoutService.getState();
                    newExpiryTime = state.expiresAt;
                }
            } else {
                // Mock extension for development
                success = true;
                newExpiryTime = new Date(Date.now() + (minutes || config?.extensionMinutes || 15) * 60 * 1000);
            }
            
            if (success && newExpiryTime) {
                // Reset countdown with new time
                const newCountdown = Math.floor((newExpiryTime.getTime() - Date.now()) / 1000);
                this.setState({
                    countdownSeconds: newCountdown,
                    isExtending: false,
                    isVisible: false
                });
                
                if (onExtensionSuccess) {
                    onExtensionSuccess(newExpiryTime);
                }
            } else {
                throw new Error('Failed to extend session');
            }
            
            if (onExtendSession) {
                await onExtendSession(minutes);
            }
            
        } catch (error) {
            this.setState({ isExtending: false });
            
            if (onExtensionFailure && error instanceof Error) {
                onExtensionFailure(error);
            }
        }
    };

    /**
     * Handles session expiration
     */
    private handleSessionExpired = (): void => {
        const { onSessionExpired, timeoutService } = this.props;
        
        this.stopCountdown();
        this.cleanupActivityDetection();
        
        if (timeoutService) {
            timeoutService.forceExpire().catch(error => {
                console.error('Failed to force expire session:', error);
            });
        }
        
        if (onSessionExpired) {
            onSessionExpired();
        }
    };

    /**
     * Handles modal dismiss
     * @param {SessionTimeoutModalType} modalType - Modal type being dismissed
     */
    protected handleDismiss = (modalType: SessionTimeoutModalType): void => {
        const { onDismiss, onDismissWarning, onDismissFinalWarning, onVisibilityChange } = this.props;
        
        this.setState({ isVisible: false });
        
        if (onDismiss) {
            onDismiss(modalType);
        }
        
        if (modalType === 'warning' && onDismissWarning) {
            onDismissWarning();
        }
        
        if (modalType === 'final_warning' && onDismissFinalWarning) {
            onDismissFinalWarning();
        }
        
        if (onVisibilityChange) {
            onVisibilityChange(false);
        }
    };

    /**
     * Handles modal close
     * @param {SessionTimeoutModalType} modalType - Modal type being closed
     */
    protected handleClose = (modalType: SessionTimeoutModalType): void => {
        const { onClose, onVisibilityChange } = this.props;
        
        this.setState({ isVisible: false });
        
        if (onClose) {
            onClose(modalType);
        }
        
        if (onVisibilityChange) {
            onVisibilityChange(false);
        }
    };

    /**
     * Handles backdrop click
     */
    protected handleBackdropClick = (): void => {
        const { onBackdropClick, backdropClickable } = this.props;
        
        if (backdropClickable && onBackdropClick) {
            onBackdropClick();
        }
    };

    /**
     * Plays warning sound
     */
    private playWarningSound = (): void => {
        const { playSound, soundFrequency } = this.props;
        
        if (!playSound) {
            return;
        }
        
        try {
            const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = soundFrequency || 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (error) {
            console.error('Failed to play warning sound:', error);
        }
    };

    /**
     * Triggers vibration
     */
    private triggerVibration = (): void => {
        const { vibrate, vibrationPattern } = this.props;
        
        if (!vibrate || !('vibrate' in navigator)) {
            return;
        }
        
        try {
            navigator.vibrate(vibrationPattern || [200, 100, 200]);
        } catch (error) {
            console.error('Failed to vibrate:', error);
        }
    };

    /**
     * Renders modal backdrop
     * @returns {ReactNode | null} Backdrop component
     */
    protected renderBackdrop = (): ReactNode | null => {
        const { showBackdrop, backdropClickable, animation } = this.props;
        const { isVisible } = this.state;
        
        if (!showBackdrop || !isVisible) {
            return null;
        }

        const backdropStyles = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: ${backdropClickable ? 'pointer' : 'default'};
        `;

        return (
            <div 
                style={{ ...backdropStyles }}
                onClick={backdropClickable ? this.handleBackdropClick : undefined}
            />
        );
    };

    /**
     * Renders modal container
     * @returns {ReactNode} Modal container
     */
    protected renderModalContainer = (): ReactNode => {
        const { position, animation, dismissible, showCloseButton } = this.props;
        const { isVisible } = this.state;
        
        if (!isVisible) {
            return null;
        }

        const containerStyles = `
            position: fixed;
            z-index: 1001;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 90vw;
            max-height: 90vh;
            overflow: auto;
        `;

        const positionStyles = {
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)'
        };

        return (
            <div style={{ ...containerStyles, ...positionStyles }}>
                {showCloseButton && (
                    <button
                        style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            background: 'transparent',
                            border: 'none',
                            fontSize: '20px',
                            cursor: 'pointer',
                            padding: '4px'
                        }}
                        onClick={() => this.handleClose('warning')}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                )}
                
                <BaseSessionTimeoutModals
                    {...this.props}
                    onExtendSession={this.handleExtendSession}
                    onDismissWarning={() => this.handleDismiss('warning')}
                    onDismissFinalWarning={() => this.handleDismiss('final_warning')}
                />
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId } = this.props;
        const { isVisible, countdownSeconds } = this.state;

        // Play warning sound when countdown is low
        if (isVisible && countdownSeconds <= 60 && countdownSeconds % 10 === 0) {
            this.playWarningSound();
            this.triggerVibration();
        }

        return (
            <div className={className} data-testid={testId}>
                {this.renderBackdrop()}
                {this.renderModalContainer()}
            </div>
        );
    }
}

export default InteractiveSessionTimeoutModals;
