/**
 * Divider Component
 * 
 * Enterprise-grade visual separator with customizable styles,
 * orientations, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Divider Props Interface
 */
export interface IDividerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Divider orientation */
  orientation?: 'horizontal' | 'vertical';
  
  /** Divider variant */
  variant?: 'solid' | 'dashed' | 'dotted' | 'double';
  
  /** Divider thickness */
  thickness?: number;
  
  /** Divider length */
  length?: string | number;
  
  /** Divider color */
  color?: string;
  
  /** Show label/text */
  label?: string;
  
  /** Label position */
  labelPosition?: 'center' | 'left' | 'right';
  
  /** Label spacing */
  labelSpacing?: string | number;
  
  /** Divider size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Is decorative only */
  decorative?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

/**
 * Divider Component
 * 
 * A comprehensive visual separator that provides customizable styles,
 * orientations, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class Divider extends React.PureComponent<IDividerProps> {
  static defaultProps: Partial<IDividerProps> = {
    orientation: 'horizontal',
    variant: 'solid',
    thickness: 1,
    size: 'md',
    decorative: true,
    testId: 'divider'
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IDividerProps): boolean => {
    if (!props.theme) {
      console.warn('Divider: theme prop is required');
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
   * Get divider styles
   */
  private getDividerStyles = (): React.CSSProperties => {
    const { theme, orientation, variant, thickness, color, size } = this.props;
    
    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: {
        margin: orientation === 'horizontal' ? `${theme.spacing.sm} 0` : `0 ${theme.spacing.sm}`
      },
      md: {
        margin: orientation === 'horizontal' ? `${theme.spacing.md} 0` : `0 ${theme.spacing.md}`
      },
      lg: {
        margin: orientation === 'horizontal' ? `${theme.spacing.lg} 0` : `0 ${theme.spacing.lg}`
      }
    };
    
    const variantStyles: Record<string, React.CSSProperties> = {
      solid: {
        borderStyle: 'solid'
      },
      dashed: {
        borderStyle: 'dashed'
      },
      dotted: {
        borderStyle: 'dotted'
      },
      double: {
        borderStyle: 'double'
      }
    };
    
    const baseStyles: React.CSSProperties = {
      ...sizeStyles[size || 'md'],
      ...variantStyles[variant || 'solid'],
      borderWidth: `${thickness}px`,
      borderColor: color || theme.colors.border.primary,
      backgroundColor: 'transparent',
      outline: 'none',
      flexShrink: 0
    };
    
    if (orientation === 'horizontal') {
      baseStyles.width = '100%';
      baseStyles.height = 0;
      baseStyles.borderTopWidth = `${thickness}px`;
      baseStyles.borderBottomWidth = '0';
      baseStyles.borderLeftWidth = '0';
      baseStyles.borderRightWidth = '0';
    } else {
      baseStyles.width = 0;
      baseStyles.height = '100%';
      baseStyles.borderTopWidth = '0';
      baseStyles.borderBottomWidth = '0';
      baseStyles.borderLeftWidth = `${thickness}px`;
      baseStyles.borderRightWidth = '0';
    }
    
    return baseStyles;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, orientation, length } = this.props;
    
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      width: orientation === 'horizontal' ? '100%' : 'auto',
      height: orientation === 'vertical' ? '100%' : 'auto'
    };
    
    if (length && typeof length === 'number') {
      if (orientation === 'horizontal') {
        baseStyles.width = `${length}px`;
      } else {
        baseStyles.height = `${length}px`;
      }
    } else if (length && typeof length === 'string') {
      if (orientation === 'horizontal') {
        baseStyles.width = length;
      } else {
        baseStyles.height = length;
      }
    }
    
    return baseStyles;
  };

  /**
   * Get label container styles
   */
  private getLabelContainerStyles = (): React.CSSProperties => {
    const { theme, orientation, labelPosition, labelSpacing } = this.props;
    
    const spacing = labelSpacing || theme.spacing.md;
    
    if (orientation === 'horizontal') {
      const positionStyles: Record<string, React.CSSProperties> = {
        left: {
          justifyContent: 'flex-start'
        },
        center: {
          justifyContent: 'center'
        },
        right: {
          justifyContent: 'flex-end'
        }
      };
      
      return {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        ...positionStyles[labelPosition || 'center']
      };
    } else {
      // Vertical orientation - stack label and divider
      return {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        height: '100%',
        justifyContent: labelPosition === 'top' ? 'flex-start' : 
                       labelPosition === 'bottom' ? 'flex-end' : 'center'
      };
    }
  };

  /**
   * Get label styles
   */
  private getLabelStyles = (): React.CSSProperties => {
    const { theme, orientation, labelSpacing } = this.props;
    
    const spacing = labelSpacing || theme.spacing.md;
    
    const baseStyles: React.CSSProperties = {
      padding: orientation === 'horizontal' ? `0 ${spacing}` : `${spacing} 0`,
      backgroundColor: theme.colors.background.primary,
      zIndex: 1
    };
    
    return baseStyles;
  };

  /**
   * Get line styles
   */
  private getLineStyles = (hasLabel: boolean): React.CSSProperties => {
    const { theme, orientation, labelPosition } = this.props;
    
    const baseStyles: React.CSSProperties = {
      flex: hasLabel ? 1 : 'none',
      ...this.getDividerStyles()
    };
    
    if (hasLabel && orientation === 'horizontal') {
      // Adjust for label positioning
      if (labelPosition === 'left') {
        baseStyles.marginLeft = 0;
      } else if (labelPosition === 'right') {
        baseStyles.marginRight = 0;
      }
    }
    
    return baseStyles;
  };

  /**
   * Render divider with label
   */
  private renderDividerWithLabel = (): React.ReactNode => {
    const { theme, orientation, label, labelPosition } = this.props;
    
    if (orientation === 'horizontal') {
      return (
        <div style={this.getLabelContainerStyles()}>
          {/* Left line */}
          {labelPosition !== 'left' && (
            <div style={this.getLineStyles(true)} />
          )}
          
          {/* Label */}
          <div style={this.getLabelStyles()}>
            <Text
              theme={theme}
              variant="body2"
              color="secondary"
              weight="medium"
            >
              {label}
            </Text>
          </div>
          
          {/* Right line */}
          {labelPosition !== 'right' && (
            <div style={this.getLineStyles(true)} />
          )}
        </div>
      );
    } else {
      // Vertical orientation
      return (
        <div style={this.getLabelContainerStyles()}>
          {/* Top line */}
          {labelPosition !== 'top' && (
            <div style={this.getLineStyles(true)} />
          )}
          
          {/* Label */}
          <div style={this.getLabelStyles()}>
            <Text
              theme={theme}
              variant="body2"
              color="secondary"
              weight="medium"
              style={{ writingMode: 'vertical-rl' }}
            >
              {label}
            </Text>
          </div>
          
          {/* Bottom line */}
          {labelPosition !== 'bottom' && (
            <div style={this.getLineStyles(true)} />
          )}
        </div>
      );
    }
  };

  /**
   * Render simple divider
   */
  private renderSimpleDivider = (): React.ReactNode => {
    return <div style={this.getDividerStyles()} />;
  };

  /**
   * Handle click
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { onClick } = this.props;
    
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      label,
      decorative,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const dividerTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={containerStyles}
        onClick={this.handleClick}
        role={decorative ? 'presentation' : 'separator'}
        aria-orientation={this.props.orientation}
      >
        {label ? this.renderDividerWithLabel() : this.renderSimpleDivider()}
      </div>
    );
  }
}

export default Divider;
