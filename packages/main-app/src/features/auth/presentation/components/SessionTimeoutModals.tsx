/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { SessionTimeoutModal as UISessionTimeoutModal } from '@quiet-space/ui-library';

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
  handleExtendSession: () => { },
  handleDismissWarning: () => { },
  handleDismissFinalWarning: () => { },
  handleExpired: () => { }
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

  public override render(): ReactNode {
    const { showWarning } = this.sessionTimeoutHook;
    const { countdown } = this.state;

    return (
      <UISessionTimeoutModal
        show={showWarning}
        title="Session Timeout Warning"
        description="Your session will expire in"
        countdown={countdown}
        icon="⏰"
        canExtend={this.sessionTimeoutHook.canExtend}
        remainingExtensions={this.sessionTimeoutHook.remainingExtensions}
        onExtend={this.sessionTimeoutHook.handleExtendSession}
        onDismiss={this.sessionTimeoutHook.handleDismissWarning}
      />
    );
  }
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

  public override render(): ReactNode {
    const { showFinalWarning } = this.sessionTimeoutHook;
    const { countdown, isUrgent } = this.state;

    return (
      <UISessionTimeoutModal
        show={showFinalWarning}
        title={isUrgent ? 'Session Expiring!' : 'Final Warning'}
        description={`Your session will expire in${isUrgent ? ' Act now!' : ' Please extend your session.'}`}
        countdown={countdown}
        icon={isUrgent ? '🚨' : '⚠️'}
        canExtend={this.sessionTimeoutHook.canExtend}
        remainingExtensions={this.sessionTimeoutHook.remainingExtensions}
        onExtend={this.sessionTimeoutHook.handleExtendSession}
        onDismiss={this.sessionTimeoutHook.handleDismissFinalWarning}
      />
    );
  }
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

    return (
      <UISessionTimeoutModal
        show={showExpired}
        title="Session Expired"
        description="Your session has expired due to inactivity. You will be redirected to login page in"
        countdown={`${countdown} seconds`}
        icon="🔒"
        canExtend={false}
        remainingExtensions={0}
        onDismiss={this.sessionTimeoutHook.handleExpired}
      />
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
