/**
 * Enhanced Range Input Component
 * 
 * Enterprise-grade range slider with value display,
 * marks, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import atoms for composition
import Text from '../Text';

/**
 * Range Mark
 */
export interface IRangeMark {
  /** Mark value */
  value: number;
  /** Mark label */
  label?: string;
}

/**
 * Enhanced Range Input Props
 */
export interface IEnhancedRangeInputProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Current value */
  value?: number;
  
  /** Default value */
  defaultValue?: number;
  
  /** Minimum value */
  min?: number;
  
  /** Maximum value */
  max?: number;
  
  /** Step increment */
  step?: number;
  
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Show value display */
  showValue?: boolean;
  
  /** Value display position */
  valuePosition?: 'top' | 'bottom' | 'inline';
  
  /** Show marks */
  showMarks?: boolean;
  
  /** Range marks */
  marks?: IRangeMark[];
  
  /** Show track */
  showTrack?: boolean;
  
  /** Track color */
  trackColor?: string;
  
  /** Thumb color */
  thumbColor?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Show tooltip */
  showTooltip?: boolean;
  
  /** Tooltip format */
  tooltipFormat?: (value: number) => string;
  
  /** Value format */
  valueFormat?: (value: number) => string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On change handler */
  onChange?: (value: number) => void;
  
  /** On change complete handler */
  onChangeComplete?: (value: number) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** ARIA label for accessibility */
  ariaLabel?: string;
}

/**
 * Enhanced Range Input Component
 * 
 * A comprehensive range slider that provides value display,
 * marks, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class EnhancedRangeInput extends React.PureComponent<IEnhancedRangeInputProps, { 
  isDragging: boolean;
  showTooltip: boolean;
  focused: boolean;
}> {
  static defaultProps: Partial<IEnhancedRangeInputProps> = {
    min: 0,
    max: 100,
    step: 1,
    size: 'md',
    showValue: true,
    valuePosition: 'top',
    showMarks: false,
    showTrack: true,
    showTooltip: false,
    testId: 'enhanced-range-input'
  };

  /**
   * Component state
   */
  public state = {
    isDragging: false,
    showTooltip: false,
    focused: false
  };

  private inputRef = React.createRef<HTMLInputElement>();
  private trackRef = React.createRef<HTMLDivElement>();

  /**
   * Handle input change
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    const value = Number(event.target.value);
    
    if (onChange) {
      onChange(value);
    }
  };

  /**
   * Handle mouse down on track
   */
  private handleMouseDown = (event: React.MouseEvent): void => {
    if (this.props.disabled) return;
    
    this.setState({ isDragging: true });
    
    // Add global mouse up listener
    document.addEventListener('mouseup', this.handleMouseUp);
    document.addEventListener('mousemove', this.handleMouseMove);
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (): void => {
    const { onChangeComplete, value, defaultValue } = this.props;
    
    this.setState({ isDragging: false, showTooltip: false });
    
    // Remove global listeners
    document.removeEventListener('mouseup', this.handleMouseUp);
    document.removeEventListener('mousemove', this.handleMouseMove);
    
    if (onChangeComplete && value !== undefined) {
      onChangeComplete(value);
    }
  };

  /**
   * Handle mouse move
   */
  private handleMouseMove = (event: MouseEvent): void => {
    if (!this.state.isDragging || !this.trackRef.current) return;
    
    const { min, max, step } = this.props;
    const track = this.trackRef.current;
    const rect = track.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const rawValue = percentage * ((max || 100) - (min || 0)) + (min || 0);
    const steppedValue = step ? Math.round(rawValue / step) * step : rawValue;
    const clampedValue = Math.max(min || 0, Math.min(max || 100, steppedValue));
    
    if (this.props.onChange) {
      this.props.onChange(clampedValue);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ focused: true, showTooltip: true });
    
    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ focused: false, showTooltip: false });
    
    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IEnhancedRangeInputProps): boolean => {
    if (!props.theme) {
      console.warn('EnhancedRangeInput: theme prop is required');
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
   * Get current value
   */
  private getCurrentValue = (): number => {
    return this.props.value ?? this.props.defaultValue ?? 0;
  };

  /**
   * Get percentage for current value
   */
  private getPercentage = (): number => {
    const { min, max } = this.props;
    const value = this.getCurrentValue();
    const range = (max || 100) - (min || 0);
    return range === 0 ? 0 : ((value - (min || 0)) / range) * 100;
  };

  /**
   * Format value for display
   */
  private formatValue = (value: number): string => {
    const { valueFormat } = this.props;
    return valueFormat ? valueFormat(value) : value.toString();
  };

  /**
   * Get track styles
   */
  private getTrackStyles = (): React.CSSProperties => {
    const { theme, size, showTrack, trackColor } = this.props;
    
    if (!showTrack) return { display: 'none' };
    
    const sizeMap: Record<string, { height: string }> = {
      sm: { height: '4px' },
      md: { height: '6px' },
      lg: { height: '8px' }
    };
    
    return {
      ...sizeMap[size || 'md'],
      width: '100%',
      backgroundColor: trackColor || theme.colors.border.primary,
      borderRadius: theme.radius.full,
      position: 'relative',
      cursor: this.props.disabled ? 'not-allowed' : 'pointer'
    };
  };

  /**
   * Get progress styles
   */
  private getProgressStyles = (): React.CSSProperties => {
    const { theme, trackColor } = this.props;
    const percentage = this.getPercentage();
    
    return {
      position: 'absolute',
      top: 0,
      left: 0,
      height: '100%',
      width: `${percentage}%`,
      backgroundColor: theme.colors.brand?.['500'] || '#3b82f6',
      borderRadius: theme.radius.full,
      transition: this.state.isDragging ? 'none' : 'width 0.2s ease'
    };
  };

  /**
   * Get thumb styles
   */
  private getThumbStyles = (): React.CSSProperties => {
    const { theme, size, thumbColor, disabled } = this.props;
    
    const sizeMap: Record<string, { width: string; height: string }> = {
      sm: { width: '16px', height: '16px' },
      md: { width: '20px', height: '20px' },
      lg: { width: '24px', height: '24px' }
    };
    
    const thumbSize = sizeMap[size || 'md'] || sizeMap.md;
    const percentage = this.getPercentage();
    
    return {
      ...thumbSize,
      position: 'absolute',
      top: '50%',
      left: `${percentage}%`,
      transform: 'translate(-50%, -50%)',
      backgroundColor: thumbColor || theme.colors.brand?.['500'] || '#3b82f6',
      border: '2px solid white',
      borderRadius: '50%',
      cursor: disabled ? 'not-allowed' : 'grab',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
      transition: this.state.isDragging ? 'none' : 'all 0.2s ease',
      ':hover': {
        transform: 'translate(-50%, -50%) scale(1.2)'
      },
      ':active': {
        cursor: 'grabbing',
        transform: 'translate(-50%, -50%) scale(1.1)'
      }
    };
  };

  /**
   * Render value display
   */
  private renderValueDisplay = (): React.ReactNode => {
    const { theme, showValue, valuePosition, valueFormat } = this.props;
    
    if (!showValue) return null;
    
    const value = this.getCurrentValue();
    const formattedValue = valueFormat ? valueFormat(value) : value.toString();
    
    const positionStyles: Record<string, React.CSSProperties> = {
      top: {
        position: 'absolute',
        top: '-30px',
        left: '50%',
        transform: 'translateX(-50%)'
      },
      bottom: {
        position: 'absolute',
        bottom: '-30px',
        left: '50%',
        transform: 'translateX(-50%)'
      },
      inline: {
        marginLeft: theme.spacing.md
      }
    };
    
    return (
      <div style={positionStyles[valuePosition || 'top']}>
        <Text
          theme={theme}
          variant="body2"
          weight="medium"
          color="primary"
        >
          {formattedValue}
        </Text>
      </div>
    );
  };

  /**
   * Render tooltip
   */
  private renderTooltip = (): React.ReactNode => {
    const { theme, showTooltip, tooltipFormat } = this.props;
    const { showTooltip: show } = this.state;
    
    if (!showTooltip || !show) return null;
    
    const value = this.getCurrentValue();
    const formattedValue = tooltipFormat ? tooltipFormat(value) : value.toString();
    const percentage = this.getPercentage();
    
    return (
      <div
        style={{
          position: 'absolute',
          top: '-40px',
          left: `${percentage}%`,
          transform: 'translateX(-50%)',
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
        {formattedValue}
      </div>
    );
  };

  /**
   * Render marks
   */
  private renderMarks = (): React.ReactNode => {
    const { theme, showMarks, marks, min, max } = this.props;
    
    if (!showMarks || !marks || marks.length === 0) return null;
    
    const range = (max || 100) - (min || 0);
    
    return (
      <div style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        marginTop: theme.spacing.xs
      }}>
        {marks.map((mark, index) => {
          const percentage = range === 0 ? 0 : ((mark.value - (min || 0)) / range) * 100;
          
          return (
            <div
              key={index}
              style={{
                position: 'absolute',
                left: `${percentage}%`,
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              <div
                style={{
                  width: '2px',
                  height: '4px',
                  backgroundColor: theme.colors.border.primary,
                  borderRadius: theme.radius.xs
                }}
              />
              {mark.label && (
                <Text
                  theme={theme}
                  variant="caption"
                  color="tertiary"
                  style={{ marginTop: theme.spacing.xs }}
                >
                  {mark.label}
                </Text>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      min,
      max,
      step,
      disabled,
      className,
      testId,
      ariaLabel
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const rangeTheme = this.getTheme();
    const value = this.getCurrentValue();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={{
          position: 'relative',
          width: '100%',
          padding: theme.spacing.md
        }}
      >
        {/* Value Display */}
        {this.renderValueDisplay()}
        
        {/* Range Input Container */}
        <div style={{ position: 'relative' }}>
          {/* Hidden Input */}
          <input
            ref={this.inputRef}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            disabled={disabled}
            style={{
              position: 'absolute',
              opacity: 0,
              pointerEvents: 'none',
              width: '100%',
              height: '100%'
            }}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            aria-label={ariaLabel}
          />
          
          {/* Visual Track */}
          <div
            ref={this.trackRef}
            style={this.getTrackStyles()}
            onMouseDown={this.handleMouseDown}
          >
            {/* Progress */}
            <div style={this.getProgressStyles()} />
            
            {/* Thumb */}
            <div style={this.getThumbStyles()} />
            
            {/* Tooltip */}
            {this.renderTooltip()}
          </div>
          
          {/* Marks */}
          {this.renderMarks()}
        </div>
      </div>
    );
  }
}

export default EnhancedRangeInput;
