/**
 * Floating Button Component
 * 
 * Enterprise-grade floating action button with positioning options,
 * animation effects, and comprehensive theming.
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
 * Floating Button Props
 */
export interface IFloatingButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Button content */
  children?: React.ReactNode;
  
  /** Button icon */
  icon?: React.ReactNode;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Button shape */
  shape?: 'rounded' | 'circle' | 'square';
  
  /** Position on screen */
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center';
  
  /** Distance from edges */
  distance?: 'sm' | 'md' | 'lg';
  
  /** Show shadow */
  shadow?: boolean;
  
  /** Animation on hover */
  hoverAnimation?: boolean;
  
  /** Animation on click */
  clickAnimation?: boolean;
  
  /** Extended state (for speed dial) */
  extended?: boolean;
  
  /** Extended text */
  extendedText?: string;
  
  /** Loading state */
  loading?: boolean;
  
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
 * Floating Button Component
 * 
 * A comprehensive floating action button that provides positioning options,
 * animation effects, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class FloatingButton extends React.PureComponent<IFloatingButtonProps, { 
  clicked: boolean;
  focused: boolean;
}> {
  static defaultProps: Partial<IFloatingButtonProps> = {
    variant: 'primary',
    size: 'md',
    shape: 'circle',
    position: 'bottom-right',
    distance: 'md',
    shadow: true,
    hoverAnimation: true,
    clickAnimation: true,
    extended: false,
    loading: false,
    disabled: false,
    type: 'button',
    testId: 'floating-button'
  };

  /**
   * Component state
   */
  public state = {
    clicked: false,
    focused: false
  };

  /**
   * Handle click with animation
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onClick, clickAnimation } = this.props;
    
    if (clickAnimation) {
      this.setState({ clicked: true });
      setTimeout(() => this.setState({ clicked: false }), 200);
    }
    
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ focused: true });
    
    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ focused: false });
    
    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IFloatingButtonProps): boolean => {
    if (!props.theme) {
      console.warn('FloatingButton: theme prop is required');
      return false;
    }
    
    if (!props.children && !props.icon) {
      console.warn('FloatingButton: either children or icon prop is required');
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
   * Get position styles
   */
  private getPositionStyles = (): React.CSSProperties => {
    const { theme, position, distance } = this.props;
    
    const distanceMap: Record<string, string> = {
      sm: theme.spacing.md,
      md: theme.spacing.lg,
      lg: theme.spacing.xl
    };
    
    const distanceValue = distanceMap[distance || 'md'] || distanceMap.md;
    
    const positionStyles: Record<string, React.CSSProperties> = {
      'bottom-right': {
        position: 'fixed',
        bottom: distanceValue,
        right: distanceValue
      },
      'bottom-left': {
        position: 'fixed',
        bottom: distanceValue,
        left: distanceValue
      },
      'top-right': {
        position: 'fixed',
        top: distanceValue,
        right: distanceValue
      },
      'top-left': {
        position: 'fixed',
        top: distanceValue,
        left: distanceValue
      },
      'center': {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)'
      }
    };
    
    return positionStyles[position || 'bottom-right'] || positionStyles['bottom-right'];
  };

  /**
   * Get button dimensions based on size
   */
  private getButtonDimensions = (): { width?: string; height?: string; minWidth?: string } => {
    const { size, extended, extendedText } = this.props;
    const theme = this.getTheme();
    
    if (extended && extendedText) {
      // Extended dimensions
      const sizeMap: Record<string, { height: string; minWidth: string }> = {
        sm: { height: '40px', minWidth: '120px' },
        md: { height: '48px', minWidth: '140px' },
        lg: { height: '56px', minWidth: '160px' },
        xl: { height: '64px', minWidth: '180px' }
      };
      return sizeMap[size || 'md'] || sizeMap.md;
    } else {
      // Circular dimensions
      const sizeMap: Record<string, { width: string; height: string }> = {
        sm: { width: '40px', height: '40px' },
        md: { width: '48px', height: '48px' },
        lg: { width: '56px', height: '56px' },
        xl: { width: '64px', height: '64px' }
      };
      return sizeMap[size || 'md'] || sizeMap.md;
    }
  };

  /**
   * Get border radius based on shape
   */
  private getBorderRadius = (): string => {
    const { shape } = this.props;
    const theme = this.getTheme();
    
    switch (shape) {
      case 'square':
        return theme.radius.md;
      case 'circle':
        return '50%';
      case 'rounded':
      default:
        return theme.radius.lg;
    }
  };

  /**
   * Get shadow styles
   */
  private getShadowStyles = (): React.CSSProperties => {
    const { theme, shadow } = this.props;
    
    if (!shadow) return {};
    
    return {
      boxShadow: `0 4px 12px ${theme.colors.shadow?.medium || 'rgba(0, 0, 0, 0.15)'}, 0 2px 4px ${theme.colors.shadow?.light || 'rgba(0, 0, 0, 0.1)'}`
    };
  };

  /**
   * Render loading spinner
   */
  private renderLoadingSpinner = (): React.ReactNode => {
    const { theme, size } = this.props;
    
    const spinnerSize = size === 'sm' ? '16px' : size === 'lg' ? '24px' : size === 'xl' ? '28px' : '20px';
    
    return (
      <div
        style={{
          width: spinnerSize,
          height: spinnerSize,
          border: `2px solid ${theme.colors.background.primary}`,
          borderTop: `2px solid transparent`,
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      />
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      children,
      icon,
      variant,
      size,
      shape,
      shadow,
      hoverAnimation,
      extended,
      extendedText,
      loading,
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
    const buttonDimensions = this.getButtonDimensions();
    const borderRadius = this.getBorderRadius();
    const positionStyles = this.getPositionStyles();
    const shadowStyles = this.getShadowStyles();

    // Generate base styles
    const baseStyles = createBaseButtonStyles(buttonTheme);
    const variantStyles = createVariantStyles(buttonTheme, variant || 'primary');
    const sizeStyles = createSizeStyles(buttonTheme, size || 'md');
    const modifierStyles = createModifierStyles(buttonTheme, {
      disabled,
      loading,
      focused: this.state.focused
    });

    // Combine styles
    const combinedStyles: React.CSSProperties = {
      ...baseStyles,
      ...variantStyles,
      ...sizeStyles,
      ...modifierStyles,
      ...positionStyles,
      ...shadowStyles,
      ...buttonDimensions,
      borderRadius,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
      padding: extended ? `${theme.spacing.sm} ${theme.spacing.lg}` : 0,
      position: 'fixed',
      zIndex: 1000,
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      transition: hoverAnimation ? 'all 0.3s ease' : 'none',
      transform: this.state.clicked ? 'scale(0.95)' : 'scale(1)'
    };

    // Hover effects
    const hoverStyles: React.CSSProperties = hoverAnimation ? {
      ':hover': {
        transform: 'scale(1.05)',
        boxShadow: `0 8px 24px ${buttonTheme.colors.shadow?.medium || 'rgba(0, 0, 0, 0.2)'}`
      }
    } : {};

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        className={combinedClassName}
        data-testid={testId}
        type={type}
        disabled={disabled || loading}
        aria-label={ariaLabel}
        aria-busy={loading}
        style={combinedStyles}
        onClick={this.handleClick}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
      >
        {/* Icon or Content */}
        {loading ? (
          this.renderLoadingSpinner()
        ) : (
          <>
            {icon && (
              <span style={{ fontSize: size === 'sm' ? '16px' : size === 'lg' ? '24px' : size === 'xl' ? '28px' : '20px' }}>
                {icon}
              </span>
            )}
            
            {extended && extendedText && (
              <Text
                theme={theme}
                variant="body2"
                weight="medium"
                color="inherit"
              >
                {extendedText}
              </Text>
            )}
            
            {children && !icon && (
              <Text
                theme={theme}
                variant="body2"
                weight="medium"
                color="inherit"
              >
                {children}
              </Text>
            )}
          </>
        )}
        
        {/* Focus indicator */}
        {this.state.focused && (
          <div
            style={{
              position: 'absolute',
              top: '-2px',
              left: '-2px',
              right: '-2px',
              bottom: '-2px',
              border: `2px solid ${buttonTheme.colors.brand?.['500'] || '#3b82f6'}`,
              borderRadius: borderRadius,
              pointerEvents: 'none'
            }}
          />
        )}
      </button>
    );
  }
}

export default FloatingButton;
