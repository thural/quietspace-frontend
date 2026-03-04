/**
 * Token Refresh Provider Component - Pure UI Component
 * 
 * Pure token refresh provider component that renders UI without internal state management.
 * All business logic is handled by TokenRefreshProviderContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Token refresh metrics interface
 */
export interface ITokenRefreshMetrics {
  /** Total refresh attempts */
  totalAttempts: number;
  /** Successful refreshes */
  successfulRefreshes: number;
  /** Failed refreshes */
  failedRefreshes: number;
  /** Average refresh time */
  averageRefreshTime: number;
  /** Last refresh timestamp */
  lastRefreshTime: number;
  /** Circuit breaker status */
  circuitBreakerStatus: 'closed' | 'open' | 'half-open';
  /** Security events count */
  securityEvents: number;
}

/**
 * Token refresh status interface
 */
export interface ITokenRefreshStatus {
  /** Is refresh active */
  isActive: boolean;
  /** Is currently refreshing */
  isRefreshing: boolean;
  /** Last error if any */
  lastError: Error | null;
  /** Next refresh timestamp */
  nextRefreshTime: number;
}

/**
 * Token refresh provider component props interface
 */
export interface ITokenRefreshProviderProps {
  /** Children components */
  children: ReactNode;
  /** Is token refresh enabled */
  enabled?: boolean;
  /** Refresh interval in milliseconds */
  refreshInterval?: number;
  /** Token refresh handler */
  onTokenRefresh?: (data: any) => void;
  /** Refresh error handler */
  onRefreshError?: (error: Error) => void;
  /** Enable multi-tab synchronization */
  enableMultiTabSync?: boolean;
  /** Enable security monitoring */
  enableSecurityMonitoring?: boolean;
  /** Metrics update handler */
  onMetricsUpdate?: (metrics: ITokenRefreshMetrics & ITokenRefreshStatus) => void;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Show debug information */
  showDebug?: boolean;
}

/**
 * Token Refresh Provider Pure Component
 * 
 * Renders a token refresh provider without internal state management.
 * All business logic is handled by container component.
 */
export class TokenRefreshProvider extends PureComponent<ITokenRefreshProviderProps> {
  static displayName = 'TokenRefreshProvider';

  static defaultProps: Partial<ITokenRefreshProviderProps> = {
    enabled: true,
    refreshInterval: 540000, // 9 minutes default
    enableMultiTabSync: true,
    enableSecurityMonitoring: true,
    showDebug: false
  };

  /**
   * Handle provider click (for debug purposes)
   */
  private handleProviderClick = (): void => {
    const { showDebug = false } = this.props;
    if (showDebug) {
      console.log('TokenRefreshProvider clicked - debug mode enabled');
    }
  };

  /**
   * Render debug information
   */
  private renderDebugInfo = (): ReactNode => {
    const { theme, showDebug = false } = this.props;
    
    if (!showDebug) return null;

    const debugStyles = css`
      position: fixed;
      top: 10px;
      right: 10px;
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      padding: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.primary};
      z-index: 9999;
      box-shadow: ${theme.shadows.md};
    `;

    return (
      <div className={debugStyles}>
        <div>TokenRefreshProvider Debug</div>
        <div>Enabled: {String(this.props.enabled)}</div>
        <div>Interval: {this.props.refreshInterval}ms</div>
        <div>Multi-tab: {String(this.props.enableMultiTabSync)}</div>
        <div>Security: {String(this.props.enableSecurityMonitoring)}</div>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      children,
      theme,
      className,
      testId,
      showDebug = false
    } = this.props;

    if (!theme) {
      throw new Error('TokenRefreshProvider component requires a theme prop');
    }

    const providerStyles = css`
      position: relative;
      display: contents;
    `;

    return (
      <div 
        className={cx(providerStyles, className)} 
        data-testid={testId || 'token-refresh-provider'}
        onClick={this.handleProviderClick}
      >
        {children}
        {this.renderDebugInfo()}
      </div>
    );
  }
}

export default TokenRefreshProvider;
