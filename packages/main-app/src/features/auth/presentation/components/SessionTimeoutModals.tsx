/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock hook for now - in real implementation this would be replaced with HOC
const mockUseSessionTimeoutUI = () => ({
  showWarning: false,
  showFinalWarning: false,
  showExpired: false,
  isActive: true,
  isWarning: false,
  isFinalWarning: false,
  getTimeRemaining: () => '30:00',
  canExtend: true,
  remainingExtensions: 3,
  handleExtendSession: () => {},
  handleDismissWarning: () => {},
  handleDismissFinalWarning: () => {},
  handleExpired: () => {}
});

/**
 * Session Timeout Warning Modal Class Component
 * 
 * Displays a user-friendly warning when session is about to expire
 * with countdown timer and extension options.
 */
export class SessionTimeoutWarning extends PureComponent<{}, { countdown: string; intervalId: NodeJS.Timeout | null }> {
  private sessionTimeoutHook: any = null;

  constructor(props: {}) {
    super(props);
    
    this.state = {
      countdown: '30:00',
      intervalId: null
    };
  }

  public override componentDidMount(): void {
    this.sessionTimeoutHook = mockUseSessionTimeoutUI();
    this.startCountdown();
  }

  public override componentWillUnmount(): void {
    this.clearCountdown();
  }

  public override render(): ReactNode {
    const { showWarning } = this.sessionTimeoutHook;
    const { countdown } = this.state;

    if (!showWarning) return null;

    return (
      <div className={this.getOverlayStyles()}>
        <div className={this.getModalStyles()}>
          {/* Header */}
          <div className={this.getHeaderStyles()}>
            <div className={this.getIconStyles()}>
              <span className={this.getIconEmojiStyles()}>⏰</span>
            </div>
            <h2 className={this.getTitleStyles()}>
              Session Timeout Warning
            </h2>
            <p className={this.getDescriptionStyles()}>
              Your session will expire in <strong>{countdown}</strong>. 
              Would you like to extend your session?
            </p>
          </div>

          {/* Extension Info */}
          {this.renderExtensionInfo()}

          {/* Actions */}
          <div className={this.getActionsStyles()}>
            {this.renderExtendButton()}
            {this.renderDismissButton()}
          </div>
        </div>
      </div>
    );
  }

  private startCountdown(): void {
    const intervalId = setInterval(() => {
      this.setState({ countdown: this.sessionTimeoutHook.getTimeRemaining() });
    }, 1000);

    this.setState({ intervalId });
  }

  private clearCountdown(): void {
    if (this.state.intervalId) {
      clearInterval(this.state.intervalId);
    }
  }

  private renderExtensionInfo(): ReactNode {
    const { remainingExtensions } = this.sessionTimeoutHook;

    if (remainingExtensions > 0) {
      return (
        <div className={this.getExtensionInfoStyles()}>
          <p className={this.getExtensionTextStyles()}>
            You have <strong>{remainingExtensions}</strong> extension{remainingExtensions > 1 ? 's' : ''} remaining.
          </p>
        </div>
      );
    }

    return null;
  }

  private renderExtendButton(): ReactNode {
    const { canExtend, handleExtendSession } = this.sessionTimeoutHook;

    if (canExtend) {
      return (
        <button
          onClick={handleExtendSession}
          className={this.getPrimaryButtonStyles()}
        >
          Extend Session
        </button>
      );
    }

    return (
      <div className={this.getNoExtensionsStyles()}>
        No extensions remaining. Your session will expire.
      </div>
    );
  }

  private renderDismissButton(): ReactNode {
    const { handleDismissWarning } = this.sessionTimeoutHook;

    return (
      <button
        onClick={handleDismissWarning}
        className={this.getSecondaryButtonStyles()}
      >
        Dismiss
      </button>
    );
  }

  // Style methods
  private getOverlayStyles = (): string => css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.3s ease-in-out;
  `;

  private getModalStyles = (): string => css`
    background-color: white;
    border-radius: 12px;
    padding: 32px;
    max-width: 480px;
    width: 90%;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    animation: slideUp 0.3s ease-in-out;
  `;

  private getHeaderStyles = (): string => css`
    text-align: center;
    margin-bottom: 24px;
  `;

  private getIconStyles = (): string => css`
    width: 64px;
    height: 64px;
    background-color: #fef3c7;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
  `;

  private getIconEmojiStyles = (): string => css`
    font-size: 32px;
  `;

  private getTitleStyles = (): string => css`
    margin: 0 0 8px 0;
    font-size: 24px;
    font-weight: 600;
    color: #d97706;
  `;

  private getDescriptionStyles = (): string => css`
    margin: 0;
    font-size: 16px;
    color: #6b7280;
    line-height: 1.5;
  `;

  private getExtensionInfoStyles = (): string => css`
    background-color: #f0f9ff;
    border: 1px solid #bae6fd;
    border-radius: 8px;
    padding: 12px;
    margin-bottom: 24px;
  `;

  private getExtensionTextStyles = (): string => css`
    margin: 0;
    font-size: 14px;
    color: #0369a1;
  `;

  private getActionsStyles = (): string => css`
    display: flex;
    gap: 12px;
    justify-content: center;
  `;

  private getPrimaryButtonStyles = (): string => css`
    background-color: #3b82f6;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &:hover {
      background-color: #2563eb;
      transform: translateY(-1px);
    }
  `;

  private getSecondaryButtonStyles = (): string => css`
    background-color: transparent;
    color: #6b7280;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &:hover {
      background-color: #f9fafb;
      border-color: #9ca3af;
    }
  `;

  private getNoExtensionsStyles = (): string => css`
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 14px;
    color: #dc2626;
    text-align: center;
  `;
}

/**
 * Session Timeout Final Warning Modal Class Component
 * 
 * Displays an urgent warning when session is about to expire
 * with immediate action required.
 */
export class SessionTimeoutFinalWarning extends PureComponent<{}, { countdown: string; isUrgent: boolean; intervalId: NodeJS.Timeout | null }> {
  private sessionTimeoutHook: any = null;

  constructor(props: {}) {
    super(props);
    
    this.state = {
      countdown: '30:00',
      isUrgent: false,
      intervalId: null
    };
  }

  public override componentDidMount(): void {
    this.sessionTimeoutHook = mockUseSessionTimeoutUI();
    this.startCountdown();
  }

  public override componentWillUnmount(): void {
    this.clearCountdown();
  }

  public override render(): ReactNode {
    const { showFinalWarning } = this.sessionTimeoutHook;
    const { countdown, isUrgent } = this.state;

    if (!showFinalWarning) return null;

    return (
      <div className={this.getOverlayStyles()}>
        <div className={`${this.getModalStyles()} ${this.getUrgentBorderStyles(isUrgent)}`}>
          {/* Header */}
          <div className={this.getHeaderStyles()}>
            <div className={`${this.getIconStyles()} ${this.getUrgentIconStyles(isUrgent)}`}>
              <span className={this.getIconEmojiStyles()}>{isUrgent ? '🚨' : '⚠️'}</span>
            </div>
            <h2 className={this.getUrgentTitleStyles(isUrgent)}>
              {isUrgent ? 'Session Expiring!' : 'Final Warning'}
            </h2>
            <p className={this.getDescriptionStyles()}>
              Your session will expire in <strong className={this.getUrgentCountdownStyles(isUrgent)}>{countdown}</strong>. 
              {isUrgent ? ' Act now!' : ' Please extend your session.'}
            </p>
          </div>

          {/* Urgent Message */}
          {isUrgent && this.renderUrgentMessage()}

          {/* Extension Info */}
          {this.renderExtensionInfo()}

          {/* Actions */}
          <div className={this.getActionsStyles()}>
            {this.renderExtendButton(isUrgent)}
            {!isUrgent && this.renderDismissButton()}
          </div>
        </div>
      </div>
    );
  }

  private startCountdown(): void {
    const intervalId = setInterval(() => {
      const remaining = this.sessionTimeoutHook.getTimeRemaining();
      const timeInSeconds = parseInt(remaining.replace(/[^0-9]/g, '')) || 0;
      
      this.setState({ 
        countdown: remaining,
        isUrgent: timeInSeconds <= 30
      });
    }, 1000);

    this.setState({ intervalId });
  }

  private clearCountdown(): void {
    if (this.state.intervalId) {
      clearInterval(this.state.intervalId);
    }
  }

  private renderUrgentMessage(): ReactNode {
    return (
      <div className={this.getUrgentMessageStyles()}>
        <p className={this.getUrgentMessageTextStyles()}>
          ⚠️ Your session is about to expire! Extend immediately to avoid losing your work.
        </p>
      </div>
    );
  }

  private renderExtensionInfo(): ReactNode {
    const { remainingExtensions } = this.sessionTimeoutHook;

    if (remainingExtensions > 0) {
      return (
        <div className={this.getExtensionInfoStyles()}>
          <p className={this.getExtensionTextStyles()}>
            You have <strong>{remainingExtensions}</strong> extension{remainingExtensions > 1 ? 's' : ''} remaining.
          </p>
        </div>
      );
    }

    return null;
  }

  private renderExtendButton(isUrgent: boolean): ReactNode {
    const { canExtend, handleExtendSession } = this.sessionTimeoutHook;

    if (canExtend) {
      return (
        <button
          onClick={handleExtendSession}
          className={`${this.getPrimaryButtonStyles()} ${this.getUrgentButtonStyles(isUrgent)}`}
        >
          {isUrgent ? 'Extend Now!' : 'Extend Session'}
        </button>
      );
    }

    return (
      <div className={this.getNoExtensionsStyles()}>
        No extensions remaining. Your session will expire.
      </div>
    );
  }

  private renderDismissButton(): ReactNode {
    const { handleDismissFinalWarning } = this.sessionTimeoutHook;

    return (
      <button
        onClick={handleDismissFinalWarning}
        className={this.getSecondaryButtonStyles()}
      >
        Dismiss
      </button>
    );
  }

  // Style methods (reusing from SessionTimeoutWarning where appropriate)
  private getOverlayStyles = (): string => css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    animation: fadeIn 0.2s ease-in-out;
  `;

  private getModalStyles = (): string => css`
    background-color: white;
    border-radius: 12px;
    padding: 32px;
    max-width: 480px;
    width: 90%;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    animation: slideUp 0.2s ease-in-out;
  `;

  private getUrgentBorderStyles = (isUrgent: boolean): string => css`
    border: 2px solid ${isUrgent ? '#dc2626' : '#f59e0b'};
  `;

  private getHeaderStyles = (): string => css`
    text-align: center;
    margin-bottom: 24px;
  `;

  private getIconStyles = (): string => css`
    width: 64px;
    height: 64px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
  `;

  private getUrgentIconStyles = (isUrgent: boolean): string => css`
    background-color: ${isUrgent ? '#fee2e2' : '#fef3c7'};
    animation: ${isUrgent ? 'pulse 1s infinite' : 'none'};
  `;

  private getIconEmojiStyles = (): string => css`
    font-size: 32px;
  `;

  private getUrgentTitleStyles = (isUrgent: boolean): string => css`
    margin: 0 0 8px 0;
    font-size: 24px;
    font-weight: 600;
    color: ${isUrgent ? '#dc2626' : '#d97706'};
  `;

  private getDescriptionStyles = (): string => css`
    margin: 0;
    font-size: 16px;
    color: #6b7280;
    line-height: 1.5;
  `;

  private getUrgentCountdownStyles = (isUrgent: boolean): string => css`
    color: ${isUrgent ? '#dc2626' : '#d97706'};
    font-size: 18px;
  `;

  private getUrgentMessageStyles = (): string => css`
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 12px;
    margin-bottom: 24px;
    text-align: center;
  `;

  private getUrgentMessageTextStyles = (): string => css`
    margin: 0;
    font-size: 14px;
    color: #dc2626;
    font-weight: 500;
  `;

  private getExtensionInfoStyles = (): string => css`
    background-color: #f0f9ff;
    border: 1px solid #bae6fd;
    border-radius: 8px;
    padding: 12px;
    margin-bottom: 24px;
  `;

  private getExtensionTextStyles = (): string => css`
    margin: 0;
    font-size: 14px;
    color: #0369a1;
  `;

  private getActionsStyles = (): string => css`
    display: flex;
    gap: 12px;
    justify-content: center;
  `;

  private getPrimaryButtonStyles = (): string => css`
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &:hover {
      transform: translateY(-1px);
    }
  `;

  private getUrgentButtonStyles = (isUrgent: boolean): string => css`
    background-color: ${isUrgent ? '#dc2626' : '#f59e0b'};
    animation: ${isUrgent ? 'pulse 1s infinite' : 'none'};

    &:hover {
      background-color: ${isUrgent ? '#b91c1c' : '#d97706'};
    }
  `;

  private getSecondaryButtonStyles = (): string => css`
    background-color: transparent;
    color: #6b7280;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &:hover {
      background-color: #f9fafb;
      border-color: #9ca3af;
    }
  `;

  private getNoExtensionsStyles = (): string => css`
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 14px;
    color: #dc2626;
    text-align: center;
  `;
}

/**
 * Session Timeout Expired Modal Class Component
 * 
 * Displays when session has expired and requires user to log in again.
 */
export class SessionTimeoutExpired extends PureComponent<{}, { countdown: number; intervalId: NodeJS.Timeout | null }> {
  private sessionTimeoutHook: any = null;

  constructor(props: {}) {
    super(props);
    
    this.state = {
      countdown: 10,
      intervalId: null
    };
  }

  public override componentDidMount(): void {
    this.sessionTimeoutHook = mockUseSessionTimeoutUI();
    this.startCountdown();
  }

  public override componentWillUnmount(): void {
    this.clearCountdown();
  }

  public override render(): ReactNode {
    const { showExpired } = this.sessionTimeoutHook;
    const { countdown } = this.state;

    if (!showExpired) return null;

    return (
      <div className={this.getOverlayStyles()}>
        <div className={this.getModalStyles()}>
          {/* Header */}
          <div className={this.getHeaderStyles()}>
            <div className={this.getIconStyles()}>
              <span className={this.getIconEmojiStyles()}>🔒</span>
            </div>
            <h2 className={this.getTitleStyles()}>
              Session Expired
            </h2>
            <p className={this.getDescriptionStyles()}>
              Your session has expired due to inactivity. 
              You will be redirected to login page in <strong>{countdown}</strong> seconds.
            </p>
          </div>

          {/* Info Message */}
          <div className={this.getInfoStyles()}>
            <h3 className={this.getInfoTitleStyles()}>
              What happened?
            </h3>
            <ul className={this.getInfoListStyles()}>
              <li>Your session timed out due to inactivity</li>
              <li>Any unsaved work may be lost</li>
              <li>You'll need to log in again to continue</li>
            </ul>
          </div>

          {/* Action */}
          <div className={this.getActionStyles()}>
            <button
              onClick={this.sessionTimeoutHook.handleExpired}
              className={this.getButtonStyles()}
            >
              Go to Login ({countdown}s)
            </button>
          </div>
        </div>
      </div>
    );
  }

  private startCountdown(): void {
    const intervalId = setInterval(() => {
      this.setState(prev => {
        if (prev.countdown <= 1) {
          this.sessionTimeoutHook.handleExpired();
          return { ...prev, countdown: 0 };
        }
        return { ...prev, countdown: prev.countdown - 1 };
      });
    }, 1000);

    this.setState({ intervalId });
  }

  private clearCountdown(): void {
    if (this.state.intervalId) {
      clearInterval(this.state.intervalId);
    }
  }

  // Style methods
  private getOverlayStyles = (): string => css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10001;
    animation: fadeIn 0.2s ease-in-out;
  `;

  private getModalStyles = (): string => css`
    background-color: white;
    border-radius: 12px;
    padding: 32px;
    max-width: 480px;
    width: 90%;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    animation: slideUp 0.2s ease-in-out;
    border: 2px solid #dc2626;
  `;

  private getHeaderStyles = (): string => css`
    text-align: center;
    margin-bottom: 24px;
  `;

  private getIconStyles = (): string => css`
    width: 64px;
    height: 64px;
    background-color: #fee2e2;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
  `;

  private getIconEmojiStyles = (): string => css`
    font-size: 32px;
  `;

  private getTitleStyles = (): string => css`
    margin: 0 0 8px 0;
    font-size: 24px;
    font-weight: 600;
    color: #dc2626;
  `;

  private getDescriptionStyles = (): string => css`
    margin: 0;
    font-size: 16px;
    color: #6b7280;
    line-height: 1.5;
  `;

  private getInfoStyles = (): string => css`
    background-color: #f3f4f6;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 24px;
  `;

  private getInfoTitleStyles = (): string => css`
    margin: 0 0 8px 0;
    font-size: 16px;
    font-weight: 500;
    color: #374151;
  `;

  private getInfoListStyles = (): string => css`
    margin: 0;
    padding-left: 20px;
    color: #6b7280;
    font-size: 14px;
    line-height: 1.5;
  `;

  private getActionStyles = (): string => css`
    text-align: center;
  `;

  private getButtonStyles = (): string => css`
    background-color: #dc2626;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &:hover {
      background-color: #b91c1c;
      transform: translateY(-1px);
    }
  `;
}

/**
 * Session Timeout Indicator Class Component
 * 
 * Small indicator showing session status and time remaining.
 */
export class SessionTimeoutIndicator extends PureComponent<{}, {}> {
  private sessionTimeoutHook: any = null;

  constructor(props: {}) {
    super(props);
  }

  public override componentDidMount(): void {
    this.sessionTimeoutHook = mockUseSessionTimeoutUI();
  }

  public override render(): ReactNode {
    const { isActive } = this.sessionTimeoutHook;

    if (isActive) return null;

    return (
      <div className={this.getIndicatorStyles()}>
        <div className={this.getStatusRowStyles()}>
          <div className={this.getStatusDotStyles()} />
          <span className={this.getStatusTextStyles()}>
            {this.getStatusText()}
          </span>
        </div>
        
        <div className={this.getTimeStyles()}>
          Time: {this.sessionTimeoutHook.getTimeRemaining()}
        </div>

        {this.renderExtensionsInfo()}
      </div>
    );
  }

  private getStatusColor = (): string => {
    const { isFinalWarning, isWarning } = this.sessionTimeoutHook;
    
    if (isFinalWarning) return '#dc2626';
    if (isWarning) return '#f59e0b';
    return '#10b981';
  };

  private getStatusText = (): string => {
    const { isFinalWarning, isWarning } = this.sessionTimeoutHook;
    
    if (isFinalWarning) return 'Expiring Soon';
    if (isWarning) return 'Session Warning';
    return 'Session Active';
  };

  private renderExtensionsInfo(): ReactNode {
    const { remainingExtensions } = this.sessionTimeoutHook;

    if (remainingExtensions > 0) {
      return (
        <div className={this.getExtensionsStyles()}>
          {remainingExtensions} extension{remainingExtensions > 1 ? 's' : ''} left
        </div>
      );
    }

    return null;
  }

  // Style methods
  private getIndicatorStyles = (): string => css`
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: white;
    border: 2px solid ${this.getStatusColor()};
    border-radius: 8px;
    padding: 12px 16px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    z-index: 1000;
    min-width: 200px;
  `;

  private getStatusRowStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  `;

  private getStatusDotStyles = (): string => css`
    width: 8px;
    height: 8px;
    background-color: ${this.getStatusColor()};
    border-radius: 50%;
    animation: ${this.sessionTimeoutHook.isFinalWarning ? 'pulse 1s infinite' : 'none'};
  `;

  private getStatusTextStyles = (): string => css`
    font-size: 14px;
    font-weight: 500;
    color: ${this.getStatusColor()};
  `;

  private getTimeStyles = (): string => css`
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 4px;
  `;

  private getExtensionsStyles = (): string => css`
    font-size: 11px;
    color: #9ca3af;
  `;
}

export default {
  SessionTimeoutWarning,
  SessionTimeoutFinalWarning,
  SessionTimeoutExpired,
  SessionTimeoutIndicator
};
