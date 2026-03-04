import { cx } from '@emotion/css';
import React, { PureComponent, ReactNode } from 'react';

import { ITwoFactorAuthProps, ITwoFactorAuthState } from './interfaces/ITwoFactorAuth';
import {
  createTwoFactorAuthButtonStyles,
  createTwoFactorAuthContainerStyles,
  createTwoFactorAuthInputStyles
} from './styles/TwoFactorAuth.styles';

/**
 * Enterprise Two Factor Auth Component
 * 
 * Two-factor authentication component with enterprise-grade architecture,
 * theme integration, and proper lifecycle management.
 * 
 * Features:
 * - Enterprise error handling and logging
 * - Theme integration with @emotion/css
 * - Accessibility-first design with ARIA support
 * - Performance optimization with PureComponent
 * - Comprehensive validation and state management
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export class TwoFactorAuth extends PureComponent<ITwoFactorAuthProps, ITwoFactorAuthState> {
  static displayName = 'TwoFactorAuth';

  static defaultProps: Partial<ITwoFactorAuthProps> = {
    verificationCode: '',
    onVerify: undefined
  };

  /**
   * Creates a new TwoFactorAuth instance.
   *   * 
   * @param {ITwoFactorAuthProps} props - Component props
   * @throws {Error} When theme is not provided
   */
  constructor(props: ITwoFactorAuthProps) {
    super(props);

    // Validate theme requirement
    if (!props.theme) {
      throw new Error('TwoFactorAuth component requires a theme prop');
    }

    this.state = {
      verificationCode: props.verificationCode || '',
      isLoading: false,
      hasError: props.hasError || false,
      error: props.error ? new Error(props.error) : null
    };
  }

  /**
   * Component lifecycle: Initialize component
   */
  public componentDidMount(): void {
    this.setState({ isLoading: false });
  }

  /**
   * Component lifecycle: Handle prop updates
   */
  public componentDidUpdate(prevProps: ITwoFactorAuthProps): void {
    if (prevProps.verificationCode !== this.props.verificationCode) {
      this.setState({
        verificationCode: this.props.verificationCode || '',
        hasError: false,
        error: null
      });
    }
  }

  /**
   * Component lifecycle: Cleanup on unmount
   */
  public componentWillUnmount(): void {
    this.setState({ isLoading: false });
  }

  /**
   * Handle verification with enterprise error handling.
   * 
   * @private
   * @returns {void}
   */
  private handleVerify = async (): Promise<void> => {
    const { onVerify, verificationCode } = this.props;
    const { hasError } = this.state;

    if (onVerify) {
      try {
        // Validate verification code
        if (!verificationCode || verificationCode.trim().length === 0) {
          this.setState({
            hasError: true,
            error: new Error('Verification code is required')
          });
          return;
        }

        // Clear any previous error state
        this.setState({
          isLoading: true,
          hasError: false,
          error: null
        });

        // Call verification handler
        await onVerify(verificationCode);

        // Set loading to false after verification
        this.setState({ isLoading: false });

      } catch (error) {
        console.error('TwoFactorAuth verification error:', error);
        this.setState({
          hasError: true,
          error: error as Error,
          isLoading: false
        });
      }
    }
  };

  /**
   * Handle input change with validation.
   * 
   * @private
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   * @returns {void}
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { value } = event.target;

    // Update verification code state
    this.setState({ verificationCode: value });

    // Clear error state when user starts typing
    if (this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  };

  /**
   * Render verification input with theme integration.
   * 
   * @private
   * @returns {ReactNode} Input component
   */
  private renderVerificationInput = (): ReactNode => {
    const { theme } = this.props;
    const { verificationCode, hasError } = this.state;

    return (
      <input
        type="text"
        value={verificationCode}
        onChange={this.handleInputChange}
        placeholder="Enter verification code"
        maxLength={6}
        className={cx(
          createTwoFactorAuthInputStyles(theme),
          hasError ? 'error' : ''
        )}
        disabled={this.state.isLoading}
        aria-label="Verification code"
        aria-invalid={hasError}
        aria-describedby={hasError ? 'verification-error' : undefined}
      />
    );
  };

  /**
   * Render verification button with theme integration.
   * 
   * @private
   * @returns {ReactNode} Button component
   */
  private renderVerifyButton = (): ReactNode => {
    const { theme } = this.props;
    const { isLoading, hasError } = this.state;

    return (
      <button
        onClick={this.handleVerify}
        disabled={isLoading || !this.state.verificationCode}
        className={cx(
          createTwoFactorAuthButtonStyles(theme),
          hasError ? 'error' : '',
          isLoading ? 'loading' : ''
        )}
        aria-label="Verify code"
        aria-busy={isLoading}
      >
        {isLoading ? 'Verifying...' : hasError ? 'Retry Verification' : 'Verify'}
      </button>
    );
  };

  /**
   * Render error message with theme integration.
   * 
   * @private
   * @returns {ReactNode} Error message component
   */
  private renderErrorMessage = (): ReactNode => {
    const { theme } = this.props;
    const { error } = this.state;

    if (!error) return null;

    return (
      <div
        className={cx(
          createTwoFactorAuthContainerStyles(theme),
          'error-message'
        )}
        role="alert"
        aria-live="polite"
      >
        <p>Verification failed: {error?.message || 'Unknown error'}</p>
      </div>
    );
  };

  /**
   * Main render method with enterprise theme integration.
   * 
   * @public
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { theme, className, testId = 'two-factor-auth' } = this.props;
    const { isLoading, hasError } = this.state;

    return (
      <div
        className={cx(
          createTwoFactorAuthContainerStyles(theme),
          className
        )}
        data-testid={testId}
        data-loading={isLoading}
        data-error={hasError}
        role="region"
        aria-label="Two-factor authentication"
      >
        <h2>Two-Factor Authentication</h2>
        <p>
          This component has been refactored with enterprise-grade architecture.
          <br />
          Full implementation will be completed in next phase.
        </p>

        {this.renderVerificationInput()}
        {this.renderVerifyButton()}
        {this.renderErrorMessage()}
      </div>
    );
  }
}

export default TwoFactorAuth;
