import React, { PureComponent } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../base/BaseClassComponent';
import { ITwoFactorAuthProps, ITwoFactorAuthState } from './interfaces/ITwoFactorAuth';
import {
  createTwoFactorAuthContainerStyles,
  createTwoFactorAuthInputStyles,
  createTwoFactorAuthButtonStyles
} from './styles/TwoFactorAuth.styles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Two Factor Auth Component State
 */
interface ITwoFactorAuthComponentState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
}

/**
 * Enterprise TwoFactorAuth Component
 * 
 * Two-factor authentication component with enterprise-grade architecture,
 * theme integration, and proper lifecycle management.
 */
export class TwoFactorAuth extends BaseClassComponent<ITwoFactorAuthProps, ITwoFactorAuthComponentState> {
  static displayName = 'TwoFactorAuth';

  /**
   * Get initial state for component
   */
  protected getInitialState(): Partial<ITwoFactorAuthComponentState> {
    return {};
  }

  /**
   * Handle verification with error handling
   */
  private handleVerify = (): void => {
    const { onVerify } = this.props;

    if (onVerify) {
      try {
        onVerify();
      } catch (error) {
        this.safeSetState({
          hasError: true,
          error: error instanceof Error ? error : new Error('Verification failed')
        });
      }
    }
  };

  /**
   * Main render method using BaseClassComponent pattern
   */
  protected renderContent(): React.ReactNode {
    const { theme } = this.props;
    const { hasError } = this.state;

    if (!theme) {
      throw new Error('TwoFactorAuth component requires a theme prop');
    }

    const containerStyles = createTwoFactorAuthContainerStyles(theme);
    const inputStyles = createTwoFactorAuthInputStyles(theme);
    const buttonStyles = createTwoFactorAuthButtonStyles(theme);

    return (
      <div className={cx(containerStyles)}>
        <h2>Two-Factor Authentication</h2>
        <p>
          This component has been refactored with proper interface/style separation.
          <br />
          Full implementation will be completed in the next phase.
        </p>
        <button
          className={cx(buttonStyles)}
          onClick={this.handleVerify}
          disabled={hasError}
        >
          {hasError ? 'Retry Verification' : 'Verify'}
        </button>
      </div>
    );
  }
}

export default TwoFactorAuth;
