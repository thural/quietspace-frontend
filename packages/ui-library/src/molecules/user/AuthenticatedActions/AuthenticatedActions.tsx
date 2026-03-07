/**
 * Authenticated Actions Component
 * 
 * Enterprise-grade class-based component for authenticated user actions
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';
import { BaseClassComponent } from '../../base/BaseClassComponent';
import { IAuthenticatedActionsProps, IAuthenticatedActionsState } from './interfaces/IAuthenticatedActions';
import {
  authenticatedActionsContainerStyles,
  actionButtonStyles,
  actionIconStyles,
  actionLabelStyles,
  loadingStyles,
  responsiveStyles
} from './styles/AuthenticatedActions.styles';

/**
 * Authenticated Actions Component Class
 * 
 * Provides common actions for authenticated users like refresh token,
 * check session, logout, profile, and settings.
 * Follows enterprise patterns with theme integration and accessibility support.
 */
export class AuthenticatedActions extends BaseClassComponent<IAuthenticatedActionsProps, IAuthenticatedActionsState> {
  static defaultProps: Partial<IAuthenticatedActionsProps> = {
    variant: 'default',
    showLabels: true,
    disabled: false
  };

  protected override getInitialState(): Partial<IAuthenticatedActionsState> {
    return {
      isRefreshing: false,
      isCheckingSession: false,
      isLoggingOut: false,
      lastAction: null
    };
  }

  /**
   * Handle refresh token action
   */
  private handleRefreshToken = async (): Promise<void> => {
    const { onRefreshToken } = this.props;

    if (onRefreshToken) {
      this.safeSetState({ isRefreshing: true });
      try {
        await onRefreshToken();
      } finally {
        this.safeSetState({ isRefreshing: false });
      }
    }
  };

  /**
   * Handle check session action
   */
  private handleCheckSession = async (): Promise<void> => {
    const { onCheckSession } = this.props;

    if (onCheckSession) {
      this.safeSetState({ isCheckingSession: true });
      try {
        await onCheckSession();
      } finally {
        this.safeSetState({ isCheckingSession: false });
      }
    }
  };

  /**
   * Handle logout action
   */
  private handleLogout = async (): Promise<void> => {
    const { onLogout } = this.props;

    if (onLogout) {
      this.safeSetState({ isLoggingOut: true });
      try {
        await onLogout();
      } finally {
        this.safeSetState({ isLoggingOut: false });
      }
    }
  };

  /**
   * Render action button with loading state
   */
  private renderActionButton = (
    theme: ThemeTokens,
    action: string,
    icon: React.ReactNode,
    label: string,
    onClick: () => void,
    isLoading: boolean,
    disabled?: boolean
  ): React.ReactNode => {
    const { showLabels } = this.props;

    return (
      <button
        className={[
          actionButtonStyles(theme, disabled || isLoading),
          isLoading && loadingStyles(theme)
        ].join(' ')}
        onClick={onClick}
        disabled={disabled || isLoading}
        aria-label={label}
        title={label}
      >
        <span className={actionIconStyles(theme)}>{icon}</span>
        {showLabels && (
          <span className={actionLabelStyles(theme)}>{label}</span>
        )}
      </button>
    );
  };

  /**
   * Main render method with theme integration
   */
  protected override renderContent(): React.ReactNode {
    const { variant = 'default', className = '', testId, theme, disabled } = this.props;
    const { isRefreshing, isCheckingSession, isLoggingOut } = this.state;

    if (!theme) {
      throw new Error('AuthenticatedActions component requires a theme prop');
    }

    const containerStyles = [
      authenticatedActionsContainerStyles(theme, variant),
      responsiveStyles(theme)
    ];

    return (
      <div
        className={[...containerStyles, className].join(' ')}
        data-testid={testId || 'authenticated-actions'}
        role="toolbar"
        aria-label="User actions"
      >
        {this.renderActionButton(
          theme,
          'refreshToken',
          <RefreshIcon />,
          'Refresh Token',
          this.handleRefreshToken,
          isRefreshing,
          disabled
        )}

        {this.renderActionButton(
          theme,
          'checkSession',
          <CheckIcon />,
          'Check Session',
          this.handleCheckSession,
          isCheckingSession,
          disabled
        )}

        {this.renderActionButton(
          theme,
          'profile',
          <ProfileIcon />,
          'Profile',
          () => this.props.onProfile?.(),
          false,
          disabled
        )}

        {this.renderActionButton(
          theme,
          'settings',
          <SettingsIcon />,
          'Settings',
          () => this.props.onSettings?.(),
          false,
          disabled
        )}

        {this.renderActionButton(
          theme,
          'logout',
          <LogoutIcon />,
          'Logout',
          this.handleLogout,
          isLoggingOut,
          disabled
        )}
      </div>
    );
  }
}

// Simple icon components (in a real implementation, these would be imported from an icon library)
const RefreshIcon = () => <span>↻</span>;
const CheckIcon = () => <span>✓</span>;
const ProfileIcon = () => <span>👤</span>;
const SettingsIcon = () => <span>⚙</span>;
const LogoutIcon = () => <span>🚪</span>;

export default AuthenticatedActions;
