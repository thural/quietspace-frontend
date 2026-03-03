/**
 * Icon Button Component
 * 
 * Enterprise-grade icon-only button with various sizes,
 * positioning options, and accessibility features.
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
 * Icon Button Props
 */
export interface IIconButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Icon to display */
  icon: React.ReactNode;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Button size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Button shape */
  shape?: 'rounded' | 'square' | 'circle';
  
  /** Tooltip text */
  tooltip?: string;
  
  /** Tooltip position */
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  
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
 * Icon Button Component
 * 
 * A comprehensive icon-only button that provides various sizes,
 * positioning options, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class IconButton extends React.PureComponent<IIconButtonProps, { 
  showTooltip: boolean;
  focused: boolean;
}> {
  static defaultProps: Partial<IIconButtonProps> = {
    variant: 'primary',
    size: 'md',
    shape: 'rounded',
    tooltipPosition: 'top',
    loading: false,
    disabled: false,
    type: 'button',
    testId: 'icon-button'
  };

  /**
   * Component state
   */
  public state = {
    showTooltip: false,
    focused: false
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    if (this.props.tooltip) {
      this.setState({ showTooltip: true });
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ showTooltip: false });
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
  private validateProps = (props: IIconButtonProps): boolean => {
    if (!props.theme) {
      console.warn('IconButton: theme prop is required');
      return false;
    }
    
    if (!props.icon) {
      console.warn('IconButton: icon prop is required');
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
   * Get icon size based on button size
   */
  private getIconSize = (): string => {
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
   * Get button dimensions based on size
   */
  private getButtonDimensions = (): { width: string; height: string } => {
    const { size } = this.props;
    const theme = this.getTheme();
    
    const sizeMap: Record<string, { width: string; height: string }> = {
      xs: { width: '24px', height: '24px' },
      sm: { width: '32px', height: '32px' },
      md: { width: '40px', height: '40px' },
      lg: { width: '48px', height: '48px' },
      xl: { width: '56px', height: '56px' }
    };
    
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Get border radius based on shape
   */
  private getBorderRadius = (): string => {
    const { shape } = this.props;
    const theme = this.getTheme();
    
    switch (shape) {
      case 'square':
        return '0';
      case 'circle':
        return '50%';
      case 'rounded':
      default:
        return theme.radius.md;
    }
  };

  /**
   * Render loading spinner
   */
  private renderLoadingSpinner = (): React.ReactNode => {
    const { theme } = this.props;
    const iconSize = this.getIconSize();
    
    return (
      <div
        style={{
          width: iconSize,
          height: iconSize,
          border: `2px solid ${theme.colors.background.primary}`,
          borderTop: `2px solid transparent`,
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      />
    );
  };

  /**
   * Render tooltip
   */
  private renderTooltip = (): React.ReactNode => {
    const { theme, tooltip, tooltipPosition } = this.props;
    const { showTooltip } = this.state;
    
    if (!tooltip || !showTooltip) return null;
    
    const positionStyles: Record<string, React.CSSProperties> = {
      top: {
        bottom: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        marginBottom: theme.spacing.xs
      },
      bottom: {
        top: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        marginTop: theme.spacing.xs
      },
      left: {
        right: '100%',
        top: '50%',
        transform: 'translateY(-50%)',
        marginRight: theme.spacing.xs
      },
      right: {
        left: '100%',
        top: '50%',
        transform: 'translateY(-50%)',
        marginLeft: theme.spacing.xs
      }
    };
    
    return (
      <div
        style={{
          position: 'absolute',
          ...positionStyles[tooltipPosition || 'top'],
          background: theme.colors.text.primary,
          color: theme.colors.text.inverse,
          padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
          borderRadius: theme.radius.sm,
          fontSize: theme.typography.fontSize.xs,
          whiteSpace: 'nowrap',
          zIndex: 1000,
          pointerEvents: 'none'
        }}
      >
        {tooltip}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      icon,
      variant,
      size,
      shape,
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
    const { width, height } = this.getButtonDimensions();
    const iconSize = this.getIconSize();
    const borderRadius = this.getBorderRadius();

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
      width,
      height,
      borderRadius,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      position: 'relative',
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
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
        disabled={disabled || loading}
        aria-label={ariaLabel || this.props.tooltip}
        aria-busy={loading}
        style={combinedStyles}
        onClick={onClick}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
      >
        {/* Icon or Loading Spinner */}
        <div
          style={{
            fontSize: iconSize,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {loading ? this.renderLoadingSpinner() : icon}
        </div>
        
        {/* Tooltip */}
        {this.renderTooltip()}
        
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

export default IconButton;
