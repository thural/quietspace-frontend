/**
 * Slider Component
 * 
 * Enterprise-grade slider component with single, range,
 * volume, and price slider variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ISliderProps, 
  ISliderState,
  SliderType,
  SliderOrientation,
  SliderSize,
  SliderVariant,
  SliderHandleType,
  SliderMark,
  RangeValue
} from './interfaces/Sliders.types';
import {
  createSliderStyles,
  createSliderTrackStyles,
  createSliderHandleStyles,
  createSliderMarksStyles,
  createSliderValueStyles,
  createRangeSliderStyles
} from './styles/Sliders.styles';

// Import atoms for composition
import Text from '../Text';

/**
 * Slider Component
 * 
 * A comprehensive slider component that provides single value,
 * range, volume, and price slider functionality with
 * comprehensive theming and accessibility support.
 * Follows atomic design principles as an atom component.
 */
export class Slider extends React.PureComponent<ISliderProps, ISliderState> {
  static defaultProps: Partial<ISliderProps> = {
    type: 'single',
    orientation: 'horizontal',
    variant: 'default',
    size: 'md',
    handleType: 'thumb',
    min: 0,
    max: 100,
    step: 1,
    precision: 0,
    showValue: true,
    showTooltip: false,
    showTrack: true,
    showMarks: false,
    disabled: false,
    readonly: false,
    animationDuration: 200,
    debounceTime: 16,
    testId: 'slider'
  };

  private sliderRef = React.createRef<HTMLDivElement>();
  private trackRef = React.createRef<HTMLDivElement>();
  private handleRef = React.createRef<HTMLDivElement>();
  private isDragging = false;
  private dragStartValue = 0;
  private dragStartPosition = { x: 0, y: 0 };
  private animationFrame: number | null = null;
  private debounceTimeout: NodeJS.Timeout | null = null;

  constructor(props: ISliderProps) {
    super(props);
    
    // Initialize state
    const initialValue = props.value !== undefined ? props.value : props.defaultValue || 0;
    
    this.state = {
      value: initialValue,
      isDragging: false,
      isFocused: false,
      isHovered: false,
      dragStartValue: initialValue,
      percentage: this.calculatePercentage(initialValue),
      handlePosition: { x: 0, y: 0 },
      trackBounds: { left: 0, top: 0, width: 0, height: 0 },
      isMuted: false
    };
  }

  /**
   * Component did mount - initialize slider
   */
  public componentDidMount(): void {
    this.updateTrackBounds();
    this.updateHandlePosition();
    
    // Add event listeners
    document.addEventListener('mousemove', this.handleMouseMove);
    document.addEventListener('mouseup', this.handleMouseUp);
    document.addEventListener('touchmove', this.handleTouchMove);
    document.addEventListener('touchend', this.handleTouchEnd);
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: ISliderProps): void {
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.setState({ 
        value: this.props.value,
        percentage: this.calculatePercentage(this.props.value)
      }, this.updateHandlePosition);
    }
    
    if (prevProps.disabled !== this.props.disabled || 
        prevProps.readonly !== this.props.readonly) {
      this.updateTrackBounds();
      this.updateHandlePosition();
    }
  }

  /**
   * Component will unmount - cleanup
   */
  public componentWillUnmount(): void {
    // Remove event listeners
    document.removeEventListener('mousemove', this.handleMouseMove);
    document.removeEventListener('mouseup', this.handleMouseUp);
    document.removeEventListener('touchmove', this.handleTouchMove);
    document.removeEventListener('touchend', this.handleTouchEnd);
    
    // Clear timeouts and animations
    if (this.debounceTimeout) {
      clearTimeout(this.debounceTimeout);
    }
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }

  /**
   * Update track bounds
   */
  private updateTrackBounds = (): void => {
    if (this.trackRef.current) {
      const rect = this.trackRef.current.getBoundingClientRect();
      this.setState({
        trackBounds: {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height
        }
      });
    }
  };

  /**
   * Update handle position
   */
  private updateHandlePosition = (): void => {
    const { orientation, size } = this.props;
    const { percentage, trackBounds } = this.state;
    
    if (!trackBounds.width || !trackBounds.height) return;
    
    const handleSize = this.getHandleSize(size || 'md');
    const trackSize = orientation === 'horizontal' ? trackBounds.width : trackBounds.height;
    const position = (percentage / 100) * (trackSize - handleSize);
    
    this.setState({
      handlePosition: orientation === 'horizontal' 
        ? { x: position, y: 0 }
        : { x: 0, y: position }
    });
  };

  /**
   * Calculate percentage from value
   */
  private calculatePercentage = (value: number | number[] | RangeValue): number | number[] => {
    const { min, max } = this.props;
    const range = (max || 100) - (min || 0);
    
    if (Array.isArray(value)) {
      if ('values' in value) {
        return value.values.map(v => ((v - min) / range) * 100);
      }
      return value.map(v => ((v - min) / range) * 100);
    }
    
    if (typeof value === 'object' && 'values' in value) {
      return value.values.map(v => ((v - min) / range) * 100);
    }
    
    return ((value as number) - min) / range * 100;
  };

  /**
   * Calculate value from position
   */
  private calculateValueFromPosition = (position: number): number => {
    const { min, max, step, precision } = this.props;
    const { trackBounds } = this.state;
    
    const trackSize = this.props.orientation === 'horizontal' ? trackBounds.width : trackBounds.height;
    const handleSize = this.getHandleSize(this.props.size || 'md');
    const availableSize = trackSize - handleSize;
    const percentage = Math.max(0, Math.min(100, (position / availableSize) * 100));
    const range = (max || 100) - (min || 0);
    const value = (percentage / 100) * range + (min || 0);
    
    // Apply step and precision
    const steppedValue = Math.round(value / (step || 1)) * (step || 1);
    return parseFloat(steppedValue.toFixed(precision || 0));
  };

  /**
   * Get handle size
   */
  private getHandleSize = (size: SliderSize): number => {
    const sizeMap: Record<SliderSize, number> = {
      sm: 16,
      md: 20,
      lg: 24
    };
    return sizeMap[size] || sizeMap.md;
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (event: React.MouseEvent): void => {
    const { disabled, readonly } = this.props;
    
    if (disabled || readonly) return;
    
    event.preventDefault();
    this.startDrag(event.clientX, event.clientY);
  };

  /**
   * Handle touch start
   */
  private handleTouchStart = (event: React.TouchEvent): void => {
    const { disabled, readonly } = this.props;
    
    if (disabled || readonly) return;
    
    const touch = event.touches[0];
    this.startDrag(touch.clientX, touch.clientY);
  };

  /**
   * Start drag operation
   */
  private startDrag = (clientX: number, clientY: number): void => {
    const { value } = this.state;
    
    this.isDragging = true;
    this.dragStartValue = value as number;
    this.dragStartPosition = { x: clientX, y: clientY };
    
    this.setState({
      isDragging: true,
      dragStartValue: value as number
    });
    
    if (this.props.onChangeStart) {
      this.props.onChangeStart(value);
    }
  };

  /**
   * Handle mouse move
   */
  private handleMouseMove = (event: MouseEvent): void => {
    if (!this.isDragging) return;
    
    this.updateDrag(event.clientX, event.clientY);
  };

  /**
   * Handle touch move
   */
  private handleTouchMove = (event: TouchEvent): void => {
    if (!this.isDragging) return;
    
    const touch = event.touches[0];
    this.updateDrag(touch.clientX, touch.clientY);
  };

  /**
   * Update drag position
   */
  private updateDrag = (clientX: number, clientY: number): void => {
    const { orientation } = this.props;
    const { trackBounds } = this.state;
    
    let newPosition: number;
    
    if (orientation === 'horizontal') {
      const deltaX = clientX - this.dragStartPosition.x;
      const trackWidth = trackBounds.width - this.getHandleSize(this.props.size || 'md');
      newPosition = deltaX + this.calculatePositionFromValue(this.dragStartValue);
    } else {
      const deltaY = clientY - this.dragStartPosition.y;
      const trackHeight = trackBounds.height - this.getHandleSize(this.props.size || 'md');
      newPosition = deltaY + this.calculatePositionFromValue(this.dragStartValue);
    }
    
    const newValue = this.calculateValueFromPosition(newPosition);
    
    this.setState({
      value: newValue,
      percentage: this.calculatePercentage(newValue)
    });
    
    this.updateHandlePosition();
    
    // Debounced onChange callback
    if (this.debounceTimeout) {
      clearTimeout(this.debounceTimeout);
    }
    
    this.debounceTimeout = setTimeout(() => {
      if (this.props.onChange) {
        this.props.onChange(newValue);
      }
    }, this.props.debounceTime || 16);
  };

  /**
   * Calculate position from value
   */
  private calculatePositionFromValue = (value: number): number => {
    const { min, max } = this.props;
    const { trackBounds } = this.state;
    
    const range = (max || 100) - (min || 0);
    const percentage = ((value - (min || 0)) / range) * 100;
    const trackSize = this.props.orientation === 'horizontal' ? trackBounds.width : trackBounds.height;
    const handleSize = this.getHandleSize(this.props.size || 'md');
    
    return (percentage / 100) * (trackSize - handleSize);
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (event: MouseEvent): void => {
    this.endDrag();
  };

  /**
   * Handle touch end
   */
  private handleTouchEnd = (event: TouchEvent): void => {
    this.endDrag();
  };

  /**
   * End drag operation
   */
  private endDrag = (): void => {
    if (!this.isDragging) return;
    
    this.isDragging = false;
    
    this.setState({
      isDragging: false
    });
    
    if (this.props.onChangeEnd) {
      this.props.onChangeEnd(this.state.value);
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    const { disabled, readonly, step } = this.props;
    const { value } = this.state;
    
    if (disabled || readonly) return;
    
    let newValue = value as number;
    const stepValue = step || 1;
    
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        newValue = Math.max(this.props.min || 0, (value as number) - stepValue);
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        newValue = Math.min(this.props.max || 100, (value as number) + stepValue);
        break;
      case 'Home':
      case 'PageUp':
        newValue = this.props.max || 100;
        break;
      case 'End':
      case 'PageDown':
        newValue = this.props.min || 0;
        break;
      default:
        return;
    }
    
    event.preventDefault();
    
    this.setState({
      value: newValue,
      percentage: this.calculatePercentage(newValue)
    });
    
    this.updateHandlePosition();
    
    if (this.props.onChange) {
      this.props.onChange(newValue);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { disabled, readonly } = this.props;
    
    if (disabled || readonly) return;
    
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ISliderProps): boolean => {
    const { min, max, step } = props;
    
    if (min !== undefined && max !== undefined && min > max) {
      console.warn('Slider: min value cannot be greater than max value');
      return false;
    }
    
    if (step !== undefined && step <= 0) {
      console.warn('Slider: step value must be greater than 0');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('Slider component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Render single slider
   */
  private renderSingleSlider = (): React.ReactNode => {
    const { theme, size, variant, handleType, showValue, showTooltip, showTrack, showMarks, marks, disabled, readonly, className, testId } = this.props;
    const { value, isDragging, isFocused, isHovered, percentage, handlePosition, trackBounds } = this.state;
    
    const sliderStyles = createSliderStyles(theme, {
      orientation: this.props.orientation,
      size,
      variant,
      disabled,
      readonly,
      isDragging,
      isFocused,
      isHovered
    });
    
    const trackStyles = createSliderTrackStyles(theme, {
      orientation: this.props.orientation,
      variant,
      showTrack,
      disabled,
      percentage: percentage as number
    });
    
    const handleStyles = createSliderHandleStyles(theme, {
      orientation: this.props.orientation,
      size,
      variant,
      handleType,
      disabled,
      isDragging,
      position: handlePosition
    });
    
    const valueStyles = showValue ? createSliderValueStyles(theme, {
      orientation: this.props.orientation,
      size,
      variant,
      showTooltip,
      position: handlePosition,
      value: this.formatValue(value as number)
    }) : '';
    
    const marksStyles = showMarks ? createSliderMarksStyles(theme, {
      orientation: this.props.orientation,
      marks,
      disabled
    }) : '';
    
    return (
      <div
        ref={this.sliderRef}
        className={`${sliderStyles} ${className || ''}`}
        data-testid={testId}
        tabIndex={disabled ? -1 : 0}
        role="slider"
        aria-valuemin={this.props.min}
        aria-valuemax={this.props.max}
        aria-valuenow={value as number}
        aria-disabled={disabled}
        aria-readonly={readonly}
        onKeyDown={this.handleKeyDown}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
      >
        {/* Track */}
        {showTrack !== false && (
          <div
            ref={this.trackRef}
            className={trackStyles}
            onMouseDown={this.handleMouseDown}
            onTouchStart={this.handleTouchStart}
          />
        )}
        
        {/* Handle */}
        <div
          ref={this.handleRef}
          className={handleStyles}
          onMouseDown={this.handleMouseDown}
          onTouchStart={this.handleTouchStart}
          style={{
            ...(this.props.orientation === 'horizontal' 
              ? { left: `${handlePosition.x}px` } 
              : { top: `${handlePosition.y}px` }
            )
          }}
        />
        
        {/* Value Display */}
        {showValue && (
          <div className={valueStyles}>
            {this.formatValue(value as number)}
          </div>
        )}
        
        {/* Marks */}
        {showMarks && marks && (
          <div className={marksStyles}>
            {marks.map((mark, index) => (
              <div
                key={index}
                className="mark"
                data-value={mark.value}
                data-type={mark.type || 'tick'}
              >
                {mark.label && <span>{mark.label}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render range slider
   */
  private renderRangeSlider = (): React.ReactNode => {
    const { theme, size, variant, disabled, readonly, className, testId } = this.props;
    const { value } = this.state;
    
    const rangeValue = value as RangeValue;
    const values = rangeValue?.values || [0, 100];
    
    const sliderStyles = createSliderStyles(theme, {
      orientation: this.props.orientation,
      size,
      variant,
      disabled,
      readonly
    });
    
    const rangeStyles = createRangeSliderStyles(theme, {
      orientation: this.props.orientation,
      size,
      variant,
      values,
      min: this.props.min,
      max: this.props.max
    });
    
    return (
      <div
        ref={this.sliderRef}
        className={`${sliderStyles} ${rangeStyles} ${className || ''}`}
        data-testid={testId}
        role="group"
        aria-disabled={disabled}
        aria-readonly={readonly}
      >
        {/* Range Values Display */}
        <div className="range-values">
          {values.map((val, index) => (
            <div key={index} className="range-value">
              {this.formatValue(val)}
            </div>
          ))}
        </div>
        
        {/* Render individual sliders for range */}
        {values.map((val, index) => (
          <Slider
            key={index}
            theme={theme}
            value={val}
            min={this.props.min}
            max={index === values.length - 1 ? val : this.props.max}
            step={this.props.step}
            size={size}
            variant={variant}
            orientation={this.props.orientation}
            disabled={disabled}
            readonly={readonly}
            onChange={(newValue) => {
              const newValues = [...values];
              newValues[index] = newValue;
              
              if (this.props.onChange) {
                this.props.onChange({
                  min: Math.min(...newValues),
                  max: Math.max(...newValues),
                  values: newValues
                });
              }
            }}
          />
        ))}
      </div>
    );
  };

  /**
   * Format value display
   */
  private formatValue = (value: number): string => {
    const { formatter } = this.props;
    
    if (formatter) {
      return formatter(value);
    }
    
    return value.toString();
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const { type } = this.props;
    
    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Render based on slider type
    switch (type) {
      case 'range':
        return this.renderRangeSlider();
      case 'multi':
        // Multi-slider implementation would go here
        return this.renderSingleSlider();
      case 'single':
      default:
        return this.renderSingleSlider();
    }
  }
}

export default Slider;
