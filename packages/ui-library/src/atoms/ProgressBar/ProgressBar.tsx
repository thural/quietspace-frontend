/**
 * ProgressBar Component
 * 
 * Enterprise-grade progress indicator with customizable styles,
 * animations, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Progress Variant
 */
export type ProgressVariant = 'default' | 'success' | 'warning' | 'error';

/**
 * Progress Size
 */
export type ProgressSize = 'sm' | 'md' | 'lg';

/**
 * Progress Shape
 */
export type ProgressShape = 'line' | 'circle' | 'dashboard';

/**
 * ProgressBar Props Interface
 */
export interface IProgressBarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Progress value (0-100) */
  value?: number;
  
  /** Default value */
  defaultValue?: number;
  
  /** Progress variant */
  variant?: ProgressVariant;
  
  /** Progress size */
  size?: ProgressSize;
  
  /** Progress shape */
  shape?: ProgressShape;
  
  /** Show progress text */
  showText?: boolean;
  
  /** Custom text format */
  format?: (value: number) => string;
  
  /** Progress stroke width */
  strokeWidth?: number;
  
  /** Progress trail color */
  trailColor?: string;
  
  /** Progress stroke color */
  strokeColor?: string | string[];
  
  /** Is animated */
  animated?: boolean;
  
  /** Is striped */
  striped?: boolean;
  
  /** Progress direction (for line shape) */
  direction?: 'ltr' | 'rtl';
  
  /** Circle/dash gap (for circle shape) */
  gapDegree?: number;
  
  /** Circle/dash gap position (for circle shape) */
  gapPosition?: 'top' | 'bottom' | 'left' | 'right';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On change handler */
  onChange?: (value: number) => void;
}

/**
 * ProgressBar Component
 * 
 * A comprehensive progress indicator that provides customizable styles,
 * animations, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class ProgressBar extends React.PureComponent<IProgressBarProps, { 
  value: number;
  animatedValue: number;
}> {
  static defaultProps: Partial<IProgressBarProps> = {
    value: 0,
    defaultValue: 0,
    variant: 'default',
    size: 'md',
    shape: 'line',
    showText: true,
    strokeWidth: 8,
    animated: true,
    striped: false,
    direction: 'ltr',
    gapDegree: 0,
    gapPosition: 'bottom',
    testId: 'progress-bar'
  };

  private animationTimer: NodeJS.Timeout | null = null;

  /**
   * Component state
   */
  public state = {
    value: this.props.value || this.props.defaultValue || 0,
    animatedValue: this.props.value || this.props.defaultValue || 0
  };

  /**
   * Component did mount - start animation
   */
  public componentDidMount(): void {
    if (this.props.animated) {
      this.startAnimation();
    }
  }

  /**
   * Component did update - handle value changes
   */
  public componentDidUpdate(prevProps: IProgressBarProps): void {
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.setState({ value: this.props.value });
      
      if (this.props.animated) {
        this.startAnimation();
      } else {
        this.setState({ animatedValue: this.props.value });
      }
    }
  }

  /**
   * Component will unmount - cleanup timer
   */
  public componentWillUnmount(): void {
    if (this.animationTimer) {
      clearTimeout(this.animationTimer);
    }
  }

  /**
   * Start animation
   */
  private startAnimation = (): void => {
    if (this.animationTimer) {
      clearTimeout(this.animationTimer);
    }
    
    const { value } = this.state;
    const targetValue = this.props.value || 0;
    const step = (targetValue - value) / 20;
    
    let currentValue = value;
    
    const animate = () => {
      currentValue += step;
      
      if ((step > 0 && currentValue >= targetValue) || (step < 0 && currentValue <= targetValue)) {
        this.setState({ animatedValue: targetValue });
        return;
      }
      
      this.setState({ animatedValue: currentValue });
      this.animationTimer = setTimeout(animate, 16);
    };
    
    animate();
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IProgressBarProps): boolean => {
    if (!props.theme) {
      console.warn('ProgressBar: theme prop is required');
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
   * Get progress color
   */
  private getProgressColor = (): string => {
    const { theme, variant, strokeColor } = this.props;
    
    if (strokeColor) {
      return typeof strokeColor === 'string' ? strokeColor : strokeColor[0] || '';
    }
    
    const variantColors: Record<ProgressVariant, string> = {
      default: theme.colors.brand?.['500'] || '#3b82f6',
      success: theme.colors.semantic?.success || '#10b981',
      warning: theme.colors.semantic?.warning || '#f59e0b',
      error: theme.colors.semantic?.error || '#ef4444'
    };
    
    return variantColors[variant || 'default'];
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, shape, size } = this.props;
    
    const sizeStyles: Record<ProgressSize, React.CSSProperties> = {
      sm: {
        width: shape === 'line' ? '100%' : '60px',
        height: shape === 'line' ? '4px' : '60px'
      },
      md: {
        width: shape === 'line' ? '100%' : '80px',
        height: shape === 'line' ? '8px' : '80px'
      },
      lg: {
        width: shape === 'line' ? '100%' : '120px',
        height: shape === 'line' ? '12px' : '120px'
      }
    };
    
    return {
      ...sizeStyles[size || 'md'],
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: shape === 'line' ? 'flex-start' : 'center'
    };
  };

  /**
   * Get line progress styles
   */
  private getLineProgressStyles = (): React.CSSProperties => {
    const { theme, strokeWidth, striped, direction } = this.props;
    const { animatedValue } = this.state;
    
    const baseStyles: React.CSSProperties = {
      width: '100%',
      height: `${strokeWidth}px`,
      backgroundColor: this.props.trailColor || theme.colors.background.secondary,
      borderRadius: `${strokeWidth / 2}px`,
      overflow: 'hidden',
      position: 'relative'
    };
    
    return baseStyles;
  };

  /**
   * Get line fill styles
   */
  private getLineFillStyles = (): React.CSSProperties => {
    const { theme, striped, direction } = this.props;
    const { animatedValue } = this.state;
    
    const baseStyles: React.CSSProperties = {
      height: '100%',
      backgroundColor: this.getProgressColor(),
      borderRadius: 'inherit',
      transition: this.props.animated ? 'width 0.3s ease' : 'none',
      width: `${Math.min(Math.max(animatedValue, 0), 100)}%`,
      position: 'relative'
    };
    
    if (direction === 'rtl') {
      baseStyles.marginRight = 'auto';
      baseStyles.marginLeft = '0';
    }
    
    if (striped) {
      baseStyles.backgroundImage = `linear-gradient(45deg, rgba(255, 255, 255, 0.15) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.15) 75%, transparent 75%, transparent)`;
      baseStyles.backgroundSize = '10px 10px';
      
      if (this.props.animated) {
        baseStyles.animation = 'progress-bar-stripes 1s linear infinite';
      }
    }
    
    return baseStyles;
  };

  /**
   * Get circle container styles
   */
  private getCircleContainerStyles = (): React.CSSProperties => {
    const { size } = this.props;
    
    const sizeValue = size === 'sm' ? 60 : size === 'md' ? 80 : 120;
    
    return {
      position: 'relative',
      display: 'inline-block',
      width: sizeValue,
      height: sizeValue
    };
  };

  /**
   * Get circle SVG styles
   */
  private getCircleSvgStyles = (): React.CSSProperties => {
    return {
      transform: 'rotate(-90deg)',
      width: '100%',
      height: '100%'
    };
  };

  /**
   * Get circle path
   */
  private getCirclePath = (): string => {
    const { gapDegree, gapPosition } = this.props;
    const size = this.props.size === 'sm' ? 60 : this.props.size === 'md' ? 80 : 120;
    const radius = (size - (this.props.strokeWidth || 8)) / 2;
    const circumference = 2 * Math.PI * radius;
    
    // Calculate gap position
    let startAngle = 0;
    switch (gapPosition) {
      case 'top':
        startAngle = -90;
        break;
      case 'right':
        startAngle = 0;
        break;
      case 'bottom':
        startAngle = 90;
        break;
      case 'left':
        startAngle = 180;
        break;
    }
    
    const startAngleRad = (startAngle * Math.PI) / 180;
    const gapAngleRad = (gapDegree * Math.PI) / 180;
    
    const x1 = radius + radius * Math.cos(startAngleRad);
    const y1 = radius + radius * Math.sin(startAngleRad);
    const x2 = radius + radius * Math.cos(startAngleRad + 2 * Math.PI - gapAngleRad);
    const y2 = radius + radius * Math.sin(startAngleRad + 2 * Math.PI - gapAngleRad);
    
    const largeArcFlag = gapDegree > 180 ? 0 : 1;
    
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };

  /**
   * Get text styles
   */
  private getTextStyles = (): React.CSSProperties => {
    const { theme, shape, size } = this.props;
    
    const sizeStyles: Record<ProgressSize, React.CSSProperties> = {
      sm: {
        fontSize: theme.typography.fontSize.sm,
        marginLeft: theme.spacing.sm
      },
      md: {
        fontSize: theme.typography.fontSize.md,
        marginLeft: theme.spacing.md
      },
      lg: {
        fontSize: theme.typography.fontSize.lg,
        marginLeft: theme.spacing.lg
      }
    };
    
    const baseStyles: React.CSSProperties = {
      ...sizeStyles[size || 'md'],
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text.primary,
      minWidth: '45px',
      textAlign: 'center'
    };
    
    if (shape === 'circle' || shape === 'dashboard') {
      baseStyles.position = 'absolute';
      baseStyles.top = '50%';
      baseStyles.left = '50%';
      baseStyles.transform = 'translate(-50%, -50%)';
      baseStyles.marginLeft = 0;
    }
    
    return baseStyles;
  };

  /**
   * Format progress text
   */
  private formatProgressText = (): string => {
    const { format } = this.props;
    const { animatedValue } = this.state;
    
    if (format) {
      return format(animatedValue);
    }
    
    return `${Math.round(animatedValue)}%`;
  };

  /**
   * Render line progress
   */
  private renderLineProgress = (): React.ReactNode => {
    const { showText, direction } = this.props;
    
    return (
      <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <div style={this.getLineProgressStyles()}>
          <div style={this.getLineFillStyles()} />
        </div>
        
        {showText && (
          <Text
            theme={this.getTheme()}
            variant="body2"
            weight="semibold"
            style={this.getTextStyles()}
          >
            {this.formatProgressText()}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render circle progress
   */
  private renderCircleProgress = (): React.ReactNode => {
    const { strokeWidth, showText } = this.props;
    const { animatedValue } = this.state;
    const size = this.props.size === 'sm' ? 60 : this.props.size === 'md' ? 80 : 120;
    const radius = (size - (strokeWidth || 8)) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (animatedValue / 100) * circumference;
    
    return (
      <div style={this.getCircleContainerStyles()}>
        <svg style={this.getCircleSvgStyles()}>
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={this.props.trailColor || this.getTheme().colors.background.secondary}
            strokeWidth={strokeWidth}
          />
          
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={this.getProgressColor()}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: this.props.animated ? 'stroke-dashoffset 0.3s ease' : 'none'
            }}
          />
        </svg>
        
        {showText && (
          <Text
            theme={this.getTheme()}
            variant="body2"
            weight="semibold"
            style={this.getTextStyles()}
          >
            {this.formatProgressText()}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      shape,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const progressTheme = this.getTheme();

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
      >
        {shape === 'line' && this.renderLineProgress()}
        {(shape === 'circle' || shape === 'dashboard') && this.renderCircleProgress()}
      </div>
    );
  }
}

export default ProgressBar;
