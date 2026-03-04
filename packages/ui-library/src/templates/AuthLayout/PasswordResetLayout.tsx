/**
 * Password Reset Layout Component
 * 
 * Enterprise-grade password reset layout with email verification,
  * multi-step process, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createAuthLayoutStyles,
  createResponsiveStyles,
  createAuthLayoutAnimations
} from './styles/AuthLayout.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Input from '../../atoms/Input';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Reset Step
 */
export type ResetStep = 'email' | 'verification' | 'reset' | 'success';

/**
 * Password Reset Layout Props
 */
export interface IPasswordResetLayoutProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Company logo */
  logo?: React.ReactNode;
  
  /** Current step */
  currentStep?: ResetStep;
  
  /** Email step title */
  emailTitle?: string;
  
  /** Email step subtitle */
  emailSubtitle?: string;
  
  /** Verification step title */
  verificationTitle?: string;
  
  /** Verification step subtitle */
  verificationSubtitle?: string;
  
  /** Reset step title */
  resetTitle?: string;
  
  /** Reset step subtitle */
  resetSubtitle?: string;
  
  /** Success step title */
  successTitle?: string;
  
  /** Success step subtitle */
  successSubtitle?: string;
  
  /** Email value */
  emailValue?: string;
  
  /** Verification code */
  verificationCode?: string;
  
  /** New password */
  newPassword?: string;
  
  /** Confirm password */
  confirmPassword?: string;
  
  /** Email placeholder */
  emailPlaceholder?: string;
  
  /** Verification placeholder */
  verificationPlaceholder?: string;
  
  /** New password placeholder */
  newPasswordPlaceholder?: string;
  
  /** Confirm password placeholder */
  confirmPasswordPlaceholder?: string;
  
  /** Show back to login */
  showBackToLogin?: boolean;
  
  /** Back to login link */
  backToLoginLink?: string;
  
  /** Back to login text */
  backToLoginText?: string;
  
  /** Layout variant */
  variant?: 'centered' | 'split' | 'card' | 'minimal';
  
  /** Background pattern */
  background?: React.ReactNode;
  
  /** Loading state */
  loading?: boolean;
  
  /** Form errors */
  formErrors?: Record<string, string>;
  
  /** Success message */
  successMessage?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On email submit */
  onEmailSubmit?: (email: string) => void;
  
  /** On verification submit */
  onVerificationSubmit?: (code: string) => void;
  
  /** On password reset submit */
  onPasswordResetSubmit?: (newPassword: string) => void;
  
  /** On field change */
  onFieldChange?: (field: string, value: string) => void;
  
  /** On resend code */
  onResendCode?: () => void;
  
  /** On back to login */
  onBackToLogin?: () => void;
}

/**
 * Password Reset Layout Component
 * 
 * A comprehensive password reset layout that provides email verification,
 * multi-step process, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class PasswordResetLayout extends React.PureComponent<IPasswordResetLayoutProps, { 
  showPassword: boolean;
  showConfirmPassword: boolean;
  countdown: number;
}> {
  static defaultProps: Partial<IPasswordResetLayoutProps> = {
    currentStep: 'email',
    emailTitle: 'Reset Your Password',
    emailSubtitle: 'Enter your email address and we\'ll send you a code to reset your password.',
    verificationTitle: 'Enter Verification Code',
    verificationSubtitle: 'We\'ve sent a verification code to your email. Please enter it below.',
    resetTitle: 'Create New Password',
    resetSubtitle: 'Your new password must be different from previous used passwords.',
    successTitle: 'Password Reset Successful',
    successSubtitle: 'Your password has been successfully reset. You can now login with your new password.',
    emailPlaceholder: 'Enter your email address',
    verificationPlaceholder: 'Enter 6-digit code',
    newPasswordPlaceholder: 'Enter new password',
    confirmPasswordPlaceholder: 'Confirm new password',
    showBackToLogin: true,
    backToLoginText: 'Back to login',
    variant: 'centered',
    loading: false
  };

  private countdownTimer: NodeJS.Timeout | null = null;

  /**
   * Component state
   */
  public state = {
    showPassword: false,
    showConfirmPassword: false,
    countdown: 60
  };

  /**
   * Component did mount - start countdown for verification step
   */
  public componentDidMount(): void {
    if (this.props.currentStep === 'verification') {
      this.startCountdown();
    }
  }

  /**
   * Component did update - handle step changes
   */
  public componentDidUpdate(prevProps: IPasswordResetLayoutProps): void {
    if (prevProps.currentStep !== this.props.currentStep) {
      if (this.props.currentStep === 'verification') {
        this.startCountdown();
      } else {
        this.stopCountdown();
      }
    }
  }

  /**
   * Component will unmount - cleanup timer
   */
  public componentWillUnmount(): void {
    this.stopCountdown();
  }

  /**
   * Start countdown timer
   */
  private startCountdown = (): void => {
    this.setState({ countdown: 60 });
    
    this.countdownTimer = setInterval(() => {
      this.setState(prevState => {
        if (prevState.countdown <= 1) {
          this.stopCountdown();
          return { countdown: 0 };
        }
        return { countdown: prevState.countdown - 1 };
      });
    }, 1000);
  };

  /**
   * Stop countdown timer
   */
  private stopCountdown = (): void => {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
  };

  /**
   * Handle email submit
   */
  private handleEmailSubmit = (event: React.FormEvent): void => {
    event.preventDefault();
    
    const { onEmailSubmit, emailValue } = this.props;
    
    if (onEmailSubmit && emailValue) {
      onEmailSubmit(emailValue);
    }
  };

  /**
   * Handle verification submit
   */
  private handleVerificationSubmit = (event: React.FormEvent): void => {
    event.preventDefault();
    
    const { onVerificationSubmit, verificationCode } = this.props;
    
    if (onVerificationSubmit && verificationCode) {
      onVerificationSubmit(verificationCode);
    }
  };

  /**
   * Handle password reset submit
   */
  private handlePasswordResetSubmit = (event: React.FormEvent): void => {
    event.preventDefault();
    
    const { onPasswordResetSubmit, newPassword } = this.props;
    
    if (onPasswordResetSubmit && newPassword) {
      onPasswordResetSubmit(newPassword);
    }
  };

  /**
   * Handle field change
   */
  private handleFieldChange = (field: string, value: string): void => {
    const { onFieldChange } = this.props;
    
    if (onFieldChange) {
      onFieldChange(field, value);
    }
  };

  /**
   * Handle resend code
   */
  private handleResendCode = (): void => {
    const { onResendCode } = this.props;
    
    if (onResendCode) {
      onResendCode();
      this.startCountdown();
    }
  };

  /**
   * Toggle password visibility
   */
  private togglePasswordVisibility = (): void => {
    this.setState(prevState => ({
      showPassword: !prevState.showPassword
    }));
  };

  /**
   * Toggle confirm password visibility
   */
  private toggleConfirmPasswordVisibility = (): void => {
    this.setState(prevState => ({
      showConfirmPassword: !prevState.showConfirmPassword
    }));
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IPasswordResetLayoutProps): boolean => {
    if (!props.theme) {
      console.warn('PasswordResetLayout: theme prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get layout styles
   */
  private getLayoutStyles = (): React.CSSProperties => {
    const { theme, variant, background } = this.props;
    
    const baseStyles = createAuthLayoutStyles(theme, {
      variant: variant || 'centered'
    });
    
    return {
      ...baseStyles,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    };
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, variant } = this.props;
    
    const variantStyles: Record<string, React.CSSProperties> = {
      centered: {
        width: '100%',
        maxWidth: '480px',
        padding: theme.spacing.lg
      },
      split: {
        width: '50%',
        maxWidth: '600px',
        padding: theme.spacing.xl
      },
      card: {
        width: '100%',
        maxWidth: '520px',
        backgroundColor: theme.colors.background.primary,
        borderRadius: theme.radius.xl,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        padding: theme.spacing.xl
      },
      minimal: {
        width: '100%',
        maxWidth: '400px',
        padding: theme.spacing.lg
      }
    };
    
    return variantStyles[variant || 'centered'] || variantStyles.centered;
  };

  /**
   * Render logo
   */
  private renderLogo = (): React.ReactNode => {
    const { theme, logo } = this.props;
    
    if (!logo) return null;
    
    return (
      <Container variant="default" style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: theme.spacing.xl
      }}>
        {logo}
      </Container>
    );
  };

  /**
   * Render header
   */
  private renderHeader = (title?: string, subtitle?: string): React.ReactNode => {
    const { theme } = this.props;
    
    return (
      <Container variant="default" style={{
        textAlign: 'center',
        marginBottom: theme.spacing.xl
      }}>
        {title && (
          <Text
            theme={theme}
            variant="h3"
            weight="bold"
            color="primary"
            style={{ marginBottom: theme.spacing.sm }}
          >
            {title}
          </Text>
        )}
        {subtitle && (
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ lineHeight: 1.6 }}
          >
            {subtitle}
          </Text>
        )}
      </Container>
    );
  };

  /**
   * Render email step
   */
  private renderEmailStep = (): React.ReactNode => {
    const { theme, emailValue, emailPlaceholder, loading, formErrors } = this.props;
    const error = formErrors?.email;
    
    return (
      <Container variant="default" as="form" onSubmit={this.handleEmailSubmit}>
        {/* Email Input */}
        <Container variant="default" style={{ marginBottom: theme.spacing.lg }}>
          <Text
            theme={theme}
            variant="body2"
            weight="medium"
            color="primary"
            style={{ marginBottom: theme.spacing.sm }}
          >
            Email Address
          </Text>
          <Input
            theme={theme}
            type="email"
            value={emailValue || ''}
            placeholder={emailPlaceholder}
            onChange={(e) => this.handleFieldChange('email', e.target.value)}
            style={{
              width: '100%',
              borderColor: error ? theme.colors.semantic?.error || '#ef4444' : undefined
            }}
          />
          {error && (
            <Text
              theme={theme}
              variant="caption"
              color="error"
              style={{ marginTop: theme.spacing.xs }}
            >
              {error}
            </Text>
          )}
        </Container>
        
        {/* Submit Button */}
        <Button
          theme={theme}
          variant="primary"
          size="lg"
          type="submit"
          loading={loading}
          disabled={loading || !emailValue}
          style={{
            width: '100%',
            marginBottom: theme.spacing.lg
          }}
        >
          <Text variant="body2">Send Reset Code</Text>
        </Button>
      </Container>
    );
  };

  /**
   * Render verification step
   */
  private renderVerificationStep = (): React.ReactNode => {
    const { theme, verificationCode, verificationPlaceholder, loading, formErrors, emailValue } = this.props;
    const { countdown } = this.state;
    const error = formErrors?.verification;
    
    return (
      <form onSubmit={this.handleVerificationSubmit}>
        {/* Verification Code Input */}
        <div style={{ marginBottom: theme.spacing.lg }}>
          <Text
            theme={theme}
            variant="body2"
            weight="medium"
            color="primary"
            style={{ marginBottom: theme.spacing.sm }}
          >
            Verification Code
          </Text>
          <Input
            theme={theme}
            type="text"
            value={verificationCode || ''}
            placeholder={verificationPlaceholder}
            onChange={(e) => this.handleFieldChange('verificationCode', e.target.value)}
            maxLength={6}
            style={{
              width: '100%',
              borderColor: error ? theme.colors.semantic?.error || '#ef4444' : undefined,
              textAlign: 'center',
              fontSize: theme.typography.fontSize.lg,
              letterSpacing: '8px'
            }}
          />
          {error && (
            <Text
              theme={theme}
              variant="caption"
              color="error"
              style={{ marginTop: theme.spacing.xs }}
            >
              {error}
            </Text>
          )}
        </div>
        
        {/* Submit Button */}
        <Button
          theme={theme}
          variant="primary"
          size="lg"
          type="submit"
          loading={loading}
          disabled={loading || !verificationCode || verificationCode.length !== 6}
          style={{
            width: '100%',
            marginBottom: theme.spacing.lg
          }}
        >
          Verify Code
        </Button>
        
        {/* Resend Code */}
        <div style={{ textAlign: 'center' }}>
          <Button
            theme={theme}
            variant="ghost"
            size="sm"
            onClick={this.handleResendCode}
            disabled={countdown > 0}
            style={{
              color: theme.colors.brand?.['500'] || '#3b82f6'
            }}
          >
            {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend code'}
          </Button>
        </div>
      </form>
    );
  };

  /**
   * Render reset step
   */
  private renderResetStep = (): React.ReactNode => {
    const { 
      theme, 
      newPassword, 
      confirmPassword, 
      newPasswordPlaceholder, 
      confirmPasswordPlaceholder, 
      loading, 
      formErrors 
    } = this.props;
    const { showPassword, showConfirmPassword } = this.state;
    
    const passwordError = formErrors?.newPassword;
    const confirmError = formErrors?.confirmPassword;
    
    return (
      <form onSubmit={this.handlePasswordResetSubmit}>
        {/* New Password Input */}
        <div style={{ marginBottom: theme.spacing.lg }}>
          <Text
            theme={theme}
            variant="body2"
            weight="medium"
            color="primary"
            style={{ marginBottom: theme.spacing.sm }}
          >
            New Password
          </Text>
          <div style={{ position: 'relative' }}>
            <Input
              theme={theme}
              type={showPassword ? 'text' : 'password'}
              value={newPassword || ''}
              placeholder={newPasswordPlaceholder}
              onChange={(e) => this.handleFieldChange('newPassword', e.target.value)}
              style={{
                width: '100%',
                borderColor: passwordError ? theme.colors.semantic?.error || '#ef4444' : undefined
              }}
            />
            <Button
              theme={theme}
              variant="ghost"
              size="sm"
              onClick={this.togglePasswordVisibility}
              style={{
                position: 'absolute',
                right: theme.spacing.sm,
                top: '50%',
                transform: 'translateY(-50%)',
                padding: theme.spacing.xs,
                minWidth: 'auto'
              }}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </Button>
          </div>
          {passwordError && (
            <Text
              theme={theme}
              variant="caption"
              color="error"
              style={{ marginTop: theme.spacing.xs }}
            >
              {passwordError}
            </Text>
          )}
        </div>
        
        {/* Confirm Password Input */}
        <div style={{ marginBottom: theme.spacing.lg }}>
          <Text
            theme={theme}
            variant="body2"
            weight="medium"
            color="primary"
            style={{ marginBottom: theme.spacing.sm }}
          >
            Confirm New Password
          </Text>
          <div style={{ position: 'relative' }}>
            <Input
              theme={theme}
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword || ''}
              placeholder={confirmPasswordPlaceholder}
              onChange={(e) => this.handleFieldChange('confirmPassword', e.target.value)}
              style={{
                width: '100%',
                borderColor: confirmError ? theme.colors.semantic?.error || '#ef4444' : undefined
              }}
            />
            <Button
              theme={theme}
              variant="ghost"
              size="sm"
              onClick={this.toggleConfirmPasswordVisibility}
              style={{
                position: 'absolute',
                right: theme.spacing.sm,
                top: '50%',
                transform: 'translateY(-50%)',
                padding: theme.spacing.xs,
                minWidth: 'auto'
              }}
            >
              {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
            </Button>
          </div>
          {confirmError && (
            <Text
              theme={theme}
              variant="caption"
              color="error"
              style={{ marginTop: theme.spacing.xs }}
            >
              {confirmError}
            </Text>
          )}
        </div>
        
        {/* Submit Button */}
        <Button
          theme={theme}
          variant="primary"
          size="lg"
          type="submit"
          loading={loading}
          disabled={loading || !newPassword || !confirmPassword}
          style={{
            width: '100%',
            marginBottom: theme.spacing.lg
          }}
        >
          Reset Password
        </Button>
      </form>
    );
  };

  /**
   * Render success step
   */
  private renderSuccessStep = (): React.ReactNode => {
    const { theme, successMessage, backToLoginText, backToLoginLink, onBackToLogin } = this.props;
    
    return (
      <div style={{ textAlign: 'center' }}>
        {/* Success Icon */}
        <div style={{
          fontSize: '64px',
          marginBottom: theme.spacing.lg
        }}>
          ✅
        </div>
        
        {/* Success Message */}
        {successMessage && (
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ marginBottom: theme.spacing.xl, lineHeight: 1.6 }}
          >
            {successMessage}
          </Text>
        )}
        
        {/* Back to Login Button */}
        <Button
          theme={theme}
          variant="primary"
          size="lg"
          onClick={onBackToLogin}
          href={backToLoginLink}
          style={{
            width: '100%'
          }}
        >
          {backToLoginText}
        </Button>
      </div>
    );
  };

  /**
   * Render footer
   */
  private renderFooter = (): React.ReactNode => {
    const { theme, showBackToLogin, backToLoginText, backToLoginLink, onBackToLogin, currentStep } = this.props;
    
    if (!showBackToLogin || currentStep === 'success') return null;
    
    return (
      <div style={{
        textAlign: 'center',
        marginTop: theme.spacing.lg
      }}>
        <Button
          theme={theme}
          variant="ghost"
          size="sm"
          onClick={onBackToLogin}
          href={backToLoginLink}
          style={{
            color: theme.colors.brand?.['500'] || '#3b82f6'
          }}
        >
          {backToLoginText}
        </Button>
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      currentStep,
      emailTitle,
      emailSubtitle,
      verificationTitle,
      verificationSubtitle,
      resetTitle,
      resetSubtitle,
      successTitle,
      successSubtitle,
      background,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const layoutTheme = this.getTheme();

    // Generate styles
    const layoutStyles = this.getLayoutStyles();
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        className={combinedClassName}
        testId={testId}
        style={layoutStyles}
      >
        {/* Background */}
        {background}
        
        {/* Container */}
        <Container variant="default" style={containerStyles}>
          {/* Logo */}
          {this.renderLogo()}
          
          {/* Header */}
          {currentStep === 'email' && this.renderHeader(emailTitle, emailSubtitle)}
          {currentStep === 'verification' && this.renderHeader(verificationTitle, verificationSubtitle)}
          {currentStep === 'reset' && this.renderHeader(resetTitle, resetSubtitle)}
          {currentStep === 'success' && this.renderHeader(successTitle, successSubtitle)}
          
          {/* Step Content */}
          {currentStep === 'email' && this.renderEmailStep()}
          {currentStep === 'verification' && this.renderVerificationStep()}
          {currentStep === 'reset' && this.renderResetStep()}
          {currentStep === 'success' && this.renderSuccessStep()}
          
          {/* Footer */}
          {this.renderFooter()}
        </Container>
      </Container>
    );
  }
}

export default PasswordResetLayout;
