/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock hooks for now - in real implementation these would be replaced with HOCs
const mockSessionTimeoutUI = () => ({
  state: {
    status: 'active',
    timeRemaining: 1800000,
    warningsShown: 0,
    lastActivity: Date.now()
  },
  metrics: {
    activeTime: 0,
    totalExtensions: 0,
    averageSessionLength: 0
  },
  config: {
    sessionDuration: 1800000,
    warningTime: 300000,
    finalWarningTime: 60000,
    gracePeriod: 30000,
    maxExtensions: 3
  },
  canExtend: true,
  remainingExtensions: 3,
  extendSession: () => true,
  resetSession: () => { },
  updateConfig: () => { },
  getTimeRemaining: () => '30:00',
  getSessionDuration: () => '30:00',
  isActive: true,
  isWarning: false,
  isFinalWarning: false,
  isExpired: false,
  isExtended: false,
  showWarning: false,
  showFinalWarning: false,
  showExpired: false,
  handleExtendSession: () => true,
  handleDismissWarning: () => { },
  handleDismissFinalWarning: () => { },
  handleExpired: () => { },
  analytics: {
    extensionRate: 0,
    abandonmentRate: 0,
    warningEffectiveness: 0,
    totalSessions: 0,
    successfulExtensions: 0
  }
});

const mockSessionTimeoutAnalytics = () => ({
  ...mockSessionTimeoutUI(),
  analytics: {
    extensionRate: 15.5,
    abandonmentRate: 2.3,
    warningEffectiveness: 87.2,
    totalSessions: 1247,
    successfulExtensions: 193
  }
});

/**
 * Session Timeout Context
 * 
 * Provides session timeout management context for the entire application.
 */
interface SessionTimeoutContextValue {
  // Basic session timeout functionality
  state: any;
  metrics: any;
  config: any;
  canExtend: boolean;
  remainingExtensions: number;
  extendSession: (extensionTime?: number) => boolean;
  resetSession: () => void;
  updateConfig: (newConfig: any) => void;
  getTimeRemaining: () => string;
  getSessionDuration: () => string;
  isActive: boolean;
  isWarning: boolean;
  isFinalWarning: boolean;
  isExpired: boolean;
  isExtended: boolean;

  // UI integration
  showWarning: boolean;
  showFinalWarning: boolean;
  showExpired: boolean;
  handleExtendSession: () => boolean;
  handleDismissWarning: () => void;
  handleDismissFinalWarning: () => void;
  handleExpired: () => void;

  // Analytics
  analytics: any;
}

/**
 * Props for SessionTimeoutProvider
 */
export interface ISessionTimeoutProviderProps {
  children: ReactNode;
  /** Session timeout configuration */
  config?: {
    sessionDuration?: number;
    warningTime?: number;
    finalWarningTime?: number;
    gracePeriod?: number;
    enableCrossTabSync?: boolean;
    enableActivityTracking?: boolean;
    inactivityTimeout?: number;
    enableMonitoring?: boolean;
    maxExtensions?: number;
  };
  /** Enable debug logging */
  debug?: boolean;
  /** Show session indicator */
  showIndicator?: boolean;
  /** Enable analytics tracking */
  enableAnalytics?: boolean;
  /** Custom event handlers */
  onWarning?: (timeRemaining: number) => void;
  onFinalWarning?: (timeRemaining: number) => void;
  onTimeout?: () => void;
  onExtended?: (newExpiryTime: number) => void;
  onStateChange?: (state: any) => void;
  onActivity?: (activityType: string) => void;
}

/**
 * Session Timeout Provider Class Component
 * 
 * Provides comprehensive session timeout management for React applications.
 * 
 * Features:
 * - Intelligent timeout detection and warnings
 * - User-friendly countdown timers
 * - Graceful session extension capabilities
 * - Cross-tab synchronization
 * - Performance monitoring and analytics
 * - Accessibility compliance
 * - Customizable event handlers
 */
export class SessionTimeoutProvider extends PureComponent<ISessionTimeoutProviderProps, { contextValue: SessionTimeoutContextValue }> {
  private sessionTimeoutHook: any = null;

  constructor(props: ISessionTimeoutProviderProps) {
    super(props);

    this.state = {
      contextValue: this.createInitialContextValue()
    };
  }

  public override componentDidMount(): void {
    this.initializeSessionTimeout();
  }

  public override componentDidUpdate(prevProps: ISessionTimeoutProviderProps): void {
    if (prevProps.enableAnalytics !== this.props.enableAnalytics) {
      this.initializeSessionTimeout();
    }
  }

  public override render(): ReactNode {
    const { children, showIndicator = true } = this.props;
    const { contextValue } = this.state;

    return (
      <SessionTimeoutContext.Provider value={contextValue}>
        {children}

        {/* Session Timeout Modals */}
        <SessionTimeoutWarning />
        <SessionTimeoutFinalWarning />
        <SessionTimeoutExpired />

        {/* Session Indicator */}
        {showIndicator && <SessionTimeoutIndicator />}
      </SessionTimeoutContext.Provider>
    );
  }

  private createInitialContextValue(): SessionTimeoutContextValue {
    const { enableAnalytics = false } = this.props;

    // Use appropriate hook based on analytics setting
    this.sessionTimeoutHook = enableAnalytics
      ? mockSessionTimeoutAnalytics()
      : mockSessionTimeoutUI();

    const {
      state,
      metrics,
      config: currentConfig,
      canExtend,
      remainingExtensions,
      extendSession,
      resetSession,
      updateConfig,
      getTimeRemaining,
      getSessionDuration,
      isActive,
      isWarning,
      isFinalWarning,
      isExpired,
      isExtended,
      showWarning,
      showFinalWarning,
      showExpired,
      handleExtendSession,
      handleDismissWarning,
      handleDismissFinalWarning,
      handleExpired,
      analytics
    } = this.sessionTimeoutHook;

    return {
      state,
      metrics,
      config: currentConfig,
      canExtend,
      remainingExtensions,
      extendSession,
      resetSession,
      updateConfig,
      getTimeRemaining,
      getSessionDuration,
      isActive,
      isWarning,
      isFinalWarning,
      isExpired,
      isExtended,
      showWarning,
      showFinalWarning,
      showExpired,
      handleExtendSession,
      handleDismissWarning,
      handleDismissFinalWarning,
      handleExpired,
      analytics: analytics || {}
    };
  }

  private initializeSessionTimeout(): void {
    const { config = {}, debug = false } = this.props;

    // Initialize session timeout with configuration
    const newContextValue = this.createInitialContextValue();

    this.setState({ contextValue: newContextValue });

    // Apply custom event handlers in componentDidUpdate
    this.applyCustomEventHandlers();
  }

  private applyCustomEventHandlers(): void {
    const {
      onWarning,
      onFinalWarning,
      onTimeout,
      onExtended,
      onStateChange,
      onActivity
    } = this.props;

    const { contextValue } = this.state;
    const { state, metrics, config: currentConfig, analytics } = contextValue;

    // Apply custom event handlers (these would normally be in useEffect)
    if (onWarning && contextValue.isWarning) {
      onWarning(state.timeRemaining);
    }

    if (onFinalWarning && contextValue.isFinalWarning) {
      onFinalWarning(state.timeRemaining);
    }

    if (onTimeout && contextValue.isExpired) {
      onTimeout();
    }

    if (onExtended && contextValue.isExtended) {
      onExtended(Date.now() + currentConfig.sessionDuration);
    }

    if (onStateChange) {
      onStateChange(state);
    }

    if (onActivity && metrics.activeTime > 0) {
      onActivity('user-activity');
    }
  }
}

/**
 * Session Timeout Context
 */
const SessionTimeoutContext = React.createContext<SessionTimeoutContextValue | null>(null);

/**
 * Class Component to access session timeout context
 */
export class SessionTimeoutContextConsumer extends PureComponent<{ children: (context: SessionTimeoutContextValue) => ReactNode }, {}> {
  public override render(): ReactNode {
    return (
      <SessionTimeoutContext.Consumer>
        {(context) => {
          if (!context) {
            throw new Error('SessionTimeoutContextConsumer must be used within a SessionTimeoutProvider');
          }
          return this.props.children(context);
        }}
      </SessionTimeoutContext.Consumer>
    );
  }
}

/**
 * Hook to access session timeout context (static method for class components)
 */
export function useSessionTimeoutContext(): SessionTimeoutContextValue {
  // This would normally be useContext, but for class components we'll use a different approach
  throw new Error('useSessionTimeoutContext must be used within a SessionTimeoutProvider');
}

/**
 * Interface for SessionTimeoutGuardProps
 */
export interface ISessionTimeoutGuardProps {
  children: ReactNode;
  /** Custom fallback component when session is expired */
  fallback?: ReactNode;
  /** Custom action when session expires */
  onExpired?: () => void;
  /** Show warning before redirect */
  showWarning?: boolean;
}

/**
 * Session Timeout Guard Class Component
 * 
 * Protects routes/components that require active sessions.
 */
export class SessionTimeoutGuard extends PureComponent<ISessionTimeoutGuardProps, { contextValue: SessionTimeoutContextValue | null }> {
  constructor(props: ISessionTimeoutGuardProps) {
    super(props);
    this.state = { contextValue: null };
  }

  public override render(): ReactNode {
    const { children, fallback = null, showWarning = true } = this.props;
    const { contextValue } = this.state;

    if (!contextValue) {
      return <SessionTimeoutContextConsumer>
        {(value) => {
          this.setState({ contextValue: value });
          return null;
        }}
      </SessionTimeoutContextConsumer>;
    }

    const { isExpired, handleExpired } = contextValue;

    if (isExpired) {
      if (showWarning) {
        // Let's modal handle the expired state
        return null;
      }
      return <>{fallback}</>;
    }

    return <>{children}</>;
  }
}

/**
 * Interface for SessionTimeoutStatusProps
 */
export interface ISessionTimeoutStatusProps {
  /** Show detailed information */
  detailed?: boolean;
  /** Custom className */
  className?: string;
  /** Custom style */
  style?: React.CSSProperties;
}

/**
 * Session Timeout Status Class Component
 * 
 * Displays current session status in a compact format.
 */
export class SessionTimeoutStatus extends PureComponent<ISessionTimeoutStatusProps, { contextValue: SessionTimeoutContextValue | null }> {
  constructor(props: ISessionTimeoutStatusProps) {
    super(props);
    this.state = { contextValue: null };
  }

  public override render(): ReactNode {
    const { detailed = false, className = '', style = {} } = this.props;
    const { contextValue } = this.state;

    if (!contextValue) {
      return <SessionTimeoutContextConsumer>
        {(value) => {
          this.setState({ contextValue: value });
          return null;
        }}
      </SessionTimeoutContextConsumer>;
    }

    const {
      getTimeRemaining,
      canExtend,
      remainingExtensions,
      isActive,
      isWarning,
      isFinalWarning,
      isExpired
    } = contextValue;

    return (
      <div
        className={`${this.getStatusStyles()} ${className}`}
        style={style}
      >
        <div className={this.getStatusIndicatorStyles()} />

        <span className={this.getStatusTextStyles()}>
          {this.getStatusText(isExpired, isFinalWarning, isWarning, isActive)}
        </span>

        {!isExpired && (
          <span className={this.getTimeRemainingStyles()}>
            {getTimeRemaining()}
          </span>
        )}

        {detailed && remainingExtensions > 0 && (
          <span className={this.getExtensionsStyles()}>
            ({remainingExtensions} left)
          </span>
        )}
      </div>
    );
  }

  private getStatusColor = (isExpired: boolean, isFinalWarning: boolean, isWarning: boolean): string => {
    if (isExpired) return '#dc2626';
    if (isFinalWarning) return '#f59e0b';
    if (isWarning) return '#f59e0b';
    return '#10b981';
  };

  private getStatusText = (isExpired: boolean, isFinalWarning: boolean, isWarning: boolean, isActive: boolean): string => {
    if (isExpired) return 'Expired';
    if (isFinalWarning) return 'Expiring Soon';
    if (isWarning) return 'Warning';
    return 'Active';
  };

  // Style methods
  private getStatusStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 8px;
    border-radius: 4px;
    background-color: rgba(255, 255, 255, 0.9);
    border: 1px solid #e5e7eb;
    font-size: 12px;
  `;

  private getStatusIndicatorStyles = (): string => css`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #10b981;
  `;

  private getStatusTextStyles = (): string => css`
    font-weight: 500;
  `;

  private getTimeRemainingStyles = (): string => css`
    opacity: 0.7;
  `;

  private getExtensionsStyles = (): string => css`
    opacity: 0.5;
    font-size: 10px;
  `;
}

/**
 * Session Timeout Debug Panel Class Component
 * 
 * Development tool for debugging session timeout behavior.
 */
export class SessionTimeoutDebugPanel extends PureComponent<{}, { contextValue: SessionTimeoutContextValue | null }> {
  constructor(props: {}) {
    super(props);
    this.state = { contextValue: null };
  }

  public override render(): ReactNode {
    const { contextValue } = this.state;

    if (!contextValue) {
      return <SessionTimeoutContextConsumer>
        {(value) => {
          this.setState({ contextValue: value });
          return null;
        }}
      </SessionTimeoutContextConsumer>;
    }

    if (process.env.NODE_ENV === 'production') {
      return null;
    }

    const {
      state,
      metrics,
      config,
      canExtend,
      remainingExtensions,
      extendSession,
      resetSession,
      updateConfig,
      getTimeRemaining,
      getSessionDuration,
      analytics
    } = contextValue;

    return (
      <div className={this.getDebugPanelStyles()}>
        <h4 className={this.getDebugTitleStyles()}>
          Session Timeout Debug
        </h4>

        <div className={this.getDebugRowStyles()}>
          <strong>Status:</strong> {state.status}
        </div>

        <div className={this.getDebugRowStyles()}>
          <strong>Time Remaining:</strong> {getTimeRemaining()}
        </div>

        <div className={this.getDebugRowStyles()}>
          <strong>Session Duration:</strong> {getSessionDuration()}
        </div>

        <div className={this.getDebugRowStyles()}>
          <strong>Can Extend:</strong> {canExtend ? 'Yes' : 'No'}
        </div>

        <div className={this.getDebugRowStyles()}>
          <strong>Remaining Extensions:</strong> {remainingExtensions}
        </div>

        <div className={this.getDebugRowStyles()}>
          <strong>Warnings Shown:</strong> {state.warningsShown}
        </div>

        <div className={this.getDebugButtonGroupStyles()}>
          <button
            onClick={() => extendSession()}
            disabled={!canExtend}
            className={this.getDebugButtonStyles(canExtend)}
          >
            Extend
          </button>

          <button
            onClick={resetSession}
            className={this.getDebugButtonStyles(true)}
          >
            Reset
          </button>

          <button
            onClick={() => updateConfig({ sessionDuration: 60000 })}
            className={this.getDebugButtonStyles(true)}
          >
            1min Test
          </button>
        </div>

        {analytics && (
          <div className={this.getDebugAnalyticsStyles()}>
            <strong>Analytics:</strong>
            <div>Extension Rate: {analytics.extensionRate?.toFixed(1)}%</div>
            <div>Abandonment Rate: {analytics.abandonmentRate?.toFixed(1)}%</div>
          </div>
        )}
      </div>
    );
  }

  // Style methods
  private getDebugPanelStyles = (): string => css`
    position: fixed;
    bottom: 20px;
    left: 20px;
    background-color: rgba(0, 0, 0, 0.9);
    color: white;
    padding: 16px;
    border-radius: 8px;
    font-family: monospace;
    font-size: 12px;
    max-width: 400px;
    z-index: 9999;
  `;

  private getDebugTitleStyles = (): string => css`
    margin: 0 0 12px 0;
    color: #10b981;
  `;

  private getDebugRowStyles = (): string => css`
    margin-bottom: 8px;
  `;

  private getDebugButtonGroupStyles = (): string => css`
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  `;

  private getDebugButtonStyles = (enabled: boolean): string => css`
    padding: 4px 8px;
    background-color: ${enabled ? '#10b981' : '#374151'};
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 10px;
    cursor: ${enabled ? 'pointer' : 'not-allowed'};
  `;

  private getDebugAnalyticsStyles = (): string => css`
    margin-top: 12px;
    border-top: 1px solid #374151;
    padding-top: 8px;
  `;
}

// Mock modal components for now
const SessionTimeoutWarning: React.FC = () => <div>Warning Modal</div>;
const SessionTimeoutFinalWarning: React.FC = () => <div>Final Warning Modal</div>;
const SessionTimeoutExpired: React.FC = () => <div>Expired Modal</div>;
const SessionTimeoutIndicator: React.FC = () => <div>Session Indicator</div>;

export default SessionTimeoutProvider;
