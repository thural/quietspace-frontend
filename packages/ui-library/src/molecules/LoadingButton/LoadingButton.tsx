import * as React from 'react';
import { PureComponent } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import atoms for composition
import Button from '../../atoms/Button';
import LoadingSpinner from '../../atoms/LoadingSpinner';
import Progress from '../../atoms/Progress';
import StatusIndicator from '../../atoms/StatusIndicator';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Loading Button Props
 * Maintains backward compatibility with original LoadingButton interface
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
 * Loading Button Component State
 */
interface ILoadingButtonState {
  showSuccess: boolean;
  showError: boolean;
}

/**
 * Loading Button Component
 * 
 * Refactored as a molecule that composes atomic components.
 * Follows atomic design principles with clear separation of concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class LoadingButton extends PureComponent<ILoadingButtonProps, ILoadingButtonState> {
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

  private statusTimeoutId: NodeJS.Timeout | null = null;

  constructor(props: ILoadingButtonProps) {
    super(props);
    
    this.state = {
      showSuccess: false,
      showError: false
    };
  }

  /**
   * Component did update - handle success/error state changes
   */
  public componentDidUpdate(prevProps: ILoadingButtonProps): void {
    const { success, error, loadingDuration } = this.props;
    
    // Handle success state
    if (success && !prevProps.success) {
      this.setState({ showSuccess: true, showError: false });
      if (loadingDuration && loadingDuration > 0) {
        this.clearStatusTimeout();
        this.statusTimeoutId = setTimeout(() => {
          this.setState({ showSuccess: false });
        }, loadingDuration);
      }
    }
    
    // Handle error state
    if (error && !prevProps.error) {
      this.setState({ showError: true, showSuccess: false });
      if (loadingDuration && loadingDuration > 0) {
        this.clearStatusTimeout();
        this.statusTimeoutId = setTimeout(() => {
          this.setState({ showError: false });
        }, loadingDuration);
      }
    }
  }

  /**
   * Component will unmount - cleanup timeout
   */
  public componentWillUnmount(): void {
    this.clearStatusTimeout();
  }

  /**
   * Clear status timeout
   */
  private clearStatusTimeout = (): void => {
    if (this.statusTimeoutId) {
      clearTimeout(this.statusTimeoutId);
      this.statusTimeoutId = null;
    }
  };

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
   * Get button content based on state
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
      errorText,
      theme,
      spinnerType
    } = this.props;
    
    const { showSuccess, showError } = this.state;
    
    // Success state
    if (showSuccess || success) {
      return (
        <Container variant="default" className="loading-button-content">
          {successIcon || '✓'}
          {(successText || children) && (
            <Text 
              theme={theme} 
              variant="body2" 
              color="inherit" 
              style={{ marginLeft: '8px' }}
            >
              {successText || children}
            </Text>
          )}
        </Container>
      );
    }
    
    // Error state
    if (showError || error) {
      return (
        <Container variant="default" className="loading-button-content">
          {errorIcon || '✕'}
          {(errorText || children) && (
            <Text 
              theme={theme} 
              variant="body2" 
              color="inherit" 
              style={{ marginLeft: '8px' }}
            >
              {errorText || children}
            </Text>
          )}
        </Container>
      );
    }
    
    // Loading state
    if (loading) {
      const spinner = (
        <LoadingSpinner
          theme={theme}
          type={spinnerType}
          size={this.getSpinnerSize()}
          color="currentColor"
        />
      );
      
      const content = hideContentOnLoading ? null : (
        <Text 
          theme={theme} 
          variant="body2" 
          color="inherit"
        >
          {loadingText || children}
        </Text>
      );
      
      if (spinnerPosition === 'center') {
        return (
          <Container variant="default" className="loading-button-content">
            {spinner}
          </Container>
        );
      } else if (spinnerPosition === 'right') {
        return (
          <Container variant="default" className="loading-button-content">
            {content}
            {spinner}
          </Container>
        );
      } else {
        // left (default)
        return (
          <Container variant="default" className="loading-button-content">
            {spinner}
            {content}
          </Container>
        );
      }
    }
    
    // Normal state
    return (
      <Container variant="default" className="loading-button-content">
        {icon}
        {children && (
          <Text theme={theme} variant="body2" color="inherit">
            {children}
          </Text>
        )}
      </Container>
    );
  };

  /**
   * Get spinner size based on button size
   */
  private getSpinnerSize = (): string => {
    const { size, theme } = this.props;
    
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
   * Main render method
   */
  public render(): React.ReactNode {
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
      ariaLabel,
      progress,
      showProgress,
      success,
      error
    } = this.props;

    const { showSuccess, showError } = this.state;

    const isDisabled = disabled || (loading && disableOnLoading);
    const shouldShowProgress = showProgress && progress !== undefined && !success && !error;

    return (
      <Container variant="default" className="loading-button-wrapper">
        {/* Main Button */}
        <Button
          theme={theme}
          variant={variant}
          size={size}
          disabled={isDisabled}
          className={className}
          testId={testId}
          onClick={this.handleClick}
          type={type}
          ariaLabel={ariaLabel}
          ariaBusy={loading}
        >
          {this.getButtonContent()}
        </Button>
        
        {/* Progress Bar */}
        {shouldShowProgress && (
          <Progress
            theme={theme}
            value={progress}
            max={100}
            size="xs"
            color="currentColor"
            showLabel={false}
            position="absolute"
            className="loading-button-progress"
          />
        )}
        
        {/* Status Indicator for success/error states */}
        {(showSuccess || showError) && (
          <StatusIndicator
            theme={theme}
            status={showSuccess ? 'success' : 'error'}
            position="absolute"
            size="sm"
            variant="solid"
            className="loading-button-status"
          />
        )}
      </Container>
    );
  }
}

export default LoadingButton;
