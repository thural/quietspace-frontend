/**
 * Loading Button Component
 * 
 * Enterprise-grade button with loading states, spinners,
 * and progress indicators.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createButtonStyles,
  createBaseButtonStyles,
  createVariantStyles,
  createSizeStyles,
  createModifierStyles
} from './Button.styles';

// Import atoms for composition
import Text from '../Text';

/**
 * Loading Button Props
 */
export interface ILoadingButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Button content */
  children?: React.ReactNode;
  
  /** Button icon */
  icon?: React.ReactNode;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Button size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Loading state */
  loading?: boolean;
  
  /** Loading text */
  loadingText?: string;
  
  /** Loading spinner position */
  spinnerPosition?: 'left' | 'right' | 'center';
  
  /** Loading spinner type */
  spinnerType?: 'default' | 'dots' | 'pulse' | 'bounce';
  
  /** Progress percentage (0-100) */
  progress?: number;
  
  /** Show progress bar */
  showProgress?: boolean;
  
  /** Disable button during loading */
  disableOnLoading?: boolean;
  
  /** Hide content during loading */
  hideContentOnLoading?: boolean;
  
  /** Loading animation duration */
  loadingDuration?: number;
  
  /** Success state */
  success?: boolean;
  
  /** Success icon */
  successIcon?: React.ReactNode;
  
  /** Success text */
  successText?: string;
  
  /** Error state */
  error?: boolean;
  
  /** Error icon */
  errorIcon?: React.ReactNode;
  
  /** Error text */
  errorText?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  
  /** ARIA label for accessibility */
  ariaLabel?: string;
}

/**
 * Loading Button Component
 * 
 * A comprehensive button with loading states, spinners,
 * and progress indicators for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class LoadingButton extends React.PureComponent<ILoadingButtonProps, { 
  showSuccess: boolean;
  showError: boolean;
}> {
  static defaultProps: Partial<ILoadingButtonProps> = {
    variant: 'primary',
    size: 'md',
    loading: false,
    spinnerPosition: 'left',
    spinnerType: 'default',
    disableOnLoading: true,
    hideContentOnLoading: false,
    loadingDuration: 0,
    success: false,
    error: false,
    disabled: false,
    type: 'button',
    testId: 'loading-button'
  };

  /**
   * Component state
   */
  public state = {
    showSuccess: false,
    showError: false
  };

  /**
   * Handle success state change
   */
  public componentDidUpdate(prevProps: ILoadingButtonProps): void {
    const { success, error, loadingDuration } = this.props;
    
    // Handle success state
    if (success && !prevProps.success) {
      this.setState({ showSuccess: true, showError: false });
      if (loadingDuration > 0) {
        setTimeout(() => {
          this.setState({ showSuccess: false });
        }, loadingDuration);
      }
    }
    
    // Handle error state
    if (error && !prevProps.error) {
      this.setState({ showError: true, showSuccess: false });
      if (loadingDuration > 0) {
        setTimeout(() => {
          this.setState({ showError: false });
        }, loadingDuration);
      }
    }
  }

  /**
   * Handle click
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onClick, loading, disableOnLoading } = this.props;
    
    if (loading && disableOnLoading) {
      return;
    }
    
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ILoadingButtonProps): boolean => {
    if (!props.theme) {
      console.warn('LoadingButton: theme prop is required');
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
   * Get spinner size based on button size
   */
  private getSpinnerSize = (): string => {
    const { size } = this.props;
    const theme = this.getTheme();
    
    const sizeMap: Record<string, string> = {
      xs: theme.typography.fontSize.sm,
      sm: theme.typography.fontSize.md,
      md: theme.typography.fontSize.lg,
      lg: theme.typography.fontSize.xl,
      xl: theme.typography.fontSize['2xl']
    };
    
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Render loading spinner
   */
  private renderLoadingSpinner = (): React.ReactNode => {
    const { theme, spinnerType } = this.props;
    const spinnerSize = this.getSpinnerSize();
    
    switch (spinnerType) {
      case 'dots':
        return (
          <div style={{ display: 'flex', gap: '2px' }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'currentColor',
                  animation: `bounce 1.4s infinite ease-in-out both`,
                  animationDelay: `${i * 0.16}s`
                }}
              />
            ))}
          </div>
        );
      
      case 'pulse':
        return (
          <div
            style={{
              width: spinnerSize,
              height: spinnerSize,
              borderRadius: '50%',
              backgroundColor: 'currentColor',
              animation: 'pulse 1.5s ease-in-out infinite'
            }}
          />
        );
      
      case 'bounce':
        return (
          <div
            style={{
              width: spinnerSize,
              height: spinnerSize,
              borderRadius: '50%',
              backgroundColor: 'currentColor',
              animation: 'bounce 1s infinite'
            }}
          />
        );
      
      case 'default':
      default:
        return (
          <div
            style={{
              width: spinnerSize,
              height: spinnerSize,
              border: `2px solid currentColor`,
              borderTop: '2px solid transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}
          />
        );
    }
  };

  /**
   * Render progress bar
   */
  private renderProgressBar = (): React.ReactNode => {
    const { theme, progress, showProgress } = this.props;
    
    if (!showProgress || progress === undefined) return null;
    
    return (
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          backgroundColor: theme.colors.background.secondary,
          borderRadius: theme.radius.sm
        }}
      >
        <div
          style={{
            height: '100%',
            backgroundColor: 'currentColor',
            borderRadius: theme.radius.sm,
            transition: 'width 0.3s ease',
            width: `${Math.min(100, Math.max(0, progress))}%`
          }}
        />
      </div>
    );
  };

  /**
   * Get button content
   */
  private getButtonContent = (): React.ReactNode => {
    const { 
      children, 
      icon, 
      loading, 
      loadingText, 
      spinnerPosition, 
      hideContentOnLoading,
      success,
      successIcon,
      successText,
      error,
      errorIcon,
      errorText
    } = this.props;
    
    const { showSuccess, showError } = this.state;
    
    // Success state
    if (showSuccess || success) {
      return (
        <>
          {successIcon || '✓'}
          {(successText || children) && (
            <Text theme={this.getTheme()} variant="body2" color="inherit" style={{ marginLeft: '8px' }}>
              {successText || children}
            </Text>
          )}
        </>
      );
    }
    
    // Error state
    if (showError || error) {
      return (
        <>
          {errorIcon || '✕'}
          {(errorText || children) && (
            <Text theme={this.getTheme()} variant="body2" color="inherit" style={{ marginLeft: '8px' }}>
              {errorText || children}
            </Text>
          )}
        </>
      );
    }
    
    // Loading state
    if (loading) {
      const spinner = this.renderLoadingSpinner();
      const content = hideContentOnLoading ? null : (
        <Text theme={this.getTheme()} variant="body2" color="inherit">
          {loadingText || children}
        </Text>
      );
      
      if (spinnerPosition === 'center') {
        return spinner;
      } else if (spinnerPosition === 'right') {
        return (
          <>
            {content}
            {spinner}
          </>
        );
      } else {
        // left (default)
        return (
          <>
            {spinner}
            {content}
          </>
        );
      }
    }
    
    // Normal state
    return (
      <>
        {icon}
        {children && (
          <Text theme={this.getTheme()} variant="body2" color="inherit">
            {children}
          </Text>
        )}
      </>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      variant,
      size,
      loading,
      disableOnLoading,
      disabled,
      className,
      testId,
      onClick,
      type,
      ariaLabel
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const buttonTheme = this.getTheme();

    // Generate base styles
    const baseStyles = createBaseButtonStyles(buttonTheme);
    const variantStyles = createVariantStyles(buttonTheme, variant || 'primary');
    const sizeStyles = createSizeStyles(buttonTheme, size || 'md');
    const modifierStyles = createModifierStyles(buttonTheme, {
      disabled: disabled || (loading && disableOnLoading),
      loading,
      focused: false
    });

    // Combine styles
    const combinedStyles: React.CSSProperties = {
      ...baseStyles,
      ...variantStyles,
      ...sizeStyles,
      ...modifierStyles,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
      position: 'relative',
      cursor: (disabled || (loading && disableOnLoading)) ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      transition: 'all 0.2s ease'
    };

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        className={combinedClassName}
        data-testid={testId}
        type={type}
        disabled={disabled || (loading && disableOnLoading)}
        aria-label={ariaLabel}
        aria-busy={loading}
        style={combinedStyles}
        onClick={this.handleClick}
      >
        {/* Button Content */}
        {this.getButtonContent()}
        
        {/* Progress Bar */}
        {this.renderProgressBar()}
      </button>
    );
  }
}

export default LoadingButton;
