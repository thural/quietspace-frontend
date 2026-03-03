/**
 * Number Input Component
 * 
 * Enterprise-grade numeric input with validation, controls,
 * and comprehensive theming.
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
  createSizeStyles
} from '../Button/Button.styles';

// Import atoms for composition
import Text from '../Text';
import Button from '../Button';

/**
 * Number Input Props
 */
export interface INumberInputProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Input value */
  value?: number;
  
  /** Default value */
  defaultValue?: number;
  
  /** Minimum value */
  min?: number;
  
  /** Maximum value */
  max?: number;
  
  /** Step increment */
  step?: number;
  
  /** Precision (decimal places) */
  precision?: number;
  
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Input variant */
  variant?: 'outline' | 'filled' | 'unstyled';
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Read-only state */
  readOnly?: boolean;
  
  /** Show controls */
  showControls?: boolean;
  
  /** Control position */
  controlsPosition?: 'left' | 'right' | 'both';
  
  /** Format value for display */
  format?: (value: number) => string;
  
  /** Parse value from input */
  parse?: (value: string) => number;
  
  /** Show prefix */
  prefix?: string;
  
  /** Show suffix */
  suffix?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On change handler */
  onChange?: (value: number | null) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** On increment handler */
  onIncrement?: (value: number) => void;
  
  /** On decrement handler */
  onDecrement?: (value: number) => void;
  
  /** Validation function */
  validate?: (value: number) => string | null;
  
  /** ARIA label for accessibility */
  ariaLabel?: string;
}

/**
 * Number Input Component
 * 
 * A comprehensive numeric input that provides validation, controls,
 * and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class NumberInput extends React.PureComponent<INumberInputProps, { 
  inputValue: string;
  focused: boolean;
  error: string | null;
}> {
  static defaultProps: Partial<INumberInputProps> = {
    min: Number.MIN_SAFE_INTEGER,
    max: Number.MAX_SAFE_INTEGER,
    step: 1,
    precision: 0,
    size: 'md',
    variant: 'outline',
    showControls: true,
    controlsPosition: 'right',
    testId: 'number-input'
  };

  /**
   * Component state
   */
  public state = {
    inputValue: '',
    focused: false,
    error: null
  };

  private inputRef = React.createRef<HTMLInputElement>();

  /**
   * Component did mount - initialize input value
   */
  public componentDidMount(): void {
    this.updateInputValue(this.props.value ?? this.props.defaultValue ?? 0);
  }

  /**
   * Component did update - sync with props
   */
  public componentDidUpdate(prevProps: INumberInputProps): void {
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.updateInputValue(this.props.value);
    }
  }

  /**
   * Update input value
   */
  private updateInputValue = (value: number): void => {
    const { format, precision } = this.props;
    const displayValue = format ? format(value) : value.toFixed(precision || 0);
    this.setState({ inputValue: displayValue });
  };

  /**
   * Parse input value to number
   */
  private parseValue = (inputValue: string): number | null => {
    const { parse, precision } = this.props;
    
    try {
      const value = parse ? parse(inputValue) : parseFloat(inputValue);
      
      if (isNaN(value)) {
        return null;
      }
      
      return precision !== undefined ? Number(value.toFixed(precision)) : value;
    } catch {
      return null;
    }
  };

  /**
   * Validate value
   */
  private validateValue = (value: number): string | null => {
    const { min, max, validate } = this.props;
    
    // Check range
    if (min !== undefined && value < min) {
      return `Value must be at least ${min}`;
    }
    
    if (max !== undefined && value > max) {
      return `Value must be at most ${max}`;
    }
    
    // Custom validation
    if (validate) {
      return validate(value);
    }
    
    return null;
  };

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    const inputValue = event.target.value;
    
    this.setState({ inputValue });
    
    const parsedValue = this.parseValue(inputValue);
    
    if (parsedValue !== null) {
      const error = this.validateValue(parsedValue);
      this.setState({ error });
      
      if (!error && onChange) {
        onChange(parsedValue);
      }
    } else {
      this.setState({ error: 'Invalid number' });
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ focused: true });
    
    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ focused: false });
    
    const { onChange, defaultValue } = this.props;
    const parsedValue = this.parseValue(this.state.inputValue);
    
    if (parsedValue === null && defaultValue !== undefined) {
      this.updateInputValue(defaultValue);
      if (onChange) {
        onChange(defaultValue);
      }
    }
    
    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle increment
   */
  private handleIncrement = (): void => {
    const { step, max, onIncrement, onChange } = this.props;
    const currentValue = this.parseValue(this.state.inputValue) || 0;
    const newValue = currentValue + (step || 1);
    
    if (max === undefined || newValue <= max) {
      this.updateInputValue(newValue);
      this.setState({ error: this.validateValue(newValue) });
      
      if (onIncrement) {
        onIncrement(newValue);
      }
      
      if (onChange) {
        onChange(newValue);
      }
    }
  };

  /**
   * Handle decrement
   */
  private handleDecrement = (): void => {
    const { step, min, onDecrement, onChange } = this.props;
    const currentValue = this.parseValue(this.state.inputValue) || 0;
    const newValue = currentValue - (step || 1);
    
    if (min === undefined || newValue >= min) {
      this.updateInputValue(newValue);
      this.setState({ error: this.validateValue(newValue) });
      
      if (onDecrement) {
        onDecrement(newValue);
      }
      
      if (onChange) {
        onChange(newValue);
      }
    }
  };

  /**
   * Handle key press
   */
  private handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.handleIncrement();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.handleDecrement();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: INumberInputProps): boolean => {
    if (!props.theme) {
      console.warn('NumberInput: theme prop is required');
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
   * Get input styles
   */
  private getInputStyles = (): React.CSSProperties => {
    const { theme, size, variant, disabled, readOnly, showControls, controlsPosition } = this.props;
    const { focused, error } = this.state;
    
    const sizeMap: Record<string, { padding: string; fontSize: string }> = {
      sm: { padding: '8px 12px', fontSize: theme.typography.fontSize.sm },
      md: { padding: '12px 16px', fontSize: theme.typography.fontSize.md },
      lg: { padding: '16px 20px', fontSize: theme.typography.fontSize.lg }
    };
    
    const sizeStyles = sizeMap[size || 'md'] || sizeMap.md;
    
    const borderStyles = variant === 'outline' ? {
      border: `1px solid ${error ? theme.colors.semantic?.error : focused ? theme.colors.brand?.['500'] : theme.colors.border.primary}`,
      backgroundColor: theme.colors.background.primary
    } : variant === 'filled' ? {
      border: `1px solid ${error ? theme.colors.semantic?.error : focused ? theme.colors.brand?.['500'] : 'transparent'}`,
      backgroundColor: theme.colors.background.secondary
    } : {
      border: 'none',
      backgroundColor: 'transparent'
    };
    
    const controlPadding = showControls && controlsPosition === 'right' ? '32px' : '0';
    
    return {
      ...sizeStyles,
      ...borderStyles,
      width: '100%',
      borderRadius: theme.radius.md,
      outline: 'none',
      color: theme.colors.text.primary,
      opacity: disabled ? 0.6 : 1,
      cursor: disabled || readOnly ? 'not-allowed' : 'text',
      paddingRight: `calc(${sizeStyles.padding.split(' ')[1]} + ${controlPadding})`,
      transition: 'all 0.2s ease'
    };
  };

  /**
   * Get control button styles
   */
  private getControlButtonStyles = (position: 'up' | 'down'): React.CSSProperties => {
    const { theme, size } = this.props;
    
    const sizeMap: Record<string, { width: string; height: string }> = {
      sm: { width: '16px', height: '16px' },
      md: { width: '20px', height: '20px' },
      lg: { width: '24px', height: '24px' }
    };
    
    const buttonSize = sizeMap[size || 'md'] || sizeMap.md;
    
    return {
      ...buttonSize,
      border: 'none',
      background: 'transparent',
      color: theme.colors.text.secondary,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.radius.xs,
      transition: 'all 0.2s ease',
      ':hover': {
        backgroundColor: theme.colors.background.secondary,
        color: theme.colors.text.primary
      }
    };
  };

  /**
   * Render controls
   */
  private renderControls = (): React.ReactNode => {
    const { showControls, controlsPosition, disabled } = this.props;
    
    if (!showControls) return null;
    
    const { min, max, step } = this.props;
    const currentValue = this.parseValue(this.state.inputValue) || 0;
    
    const canIncrement = max === undefined || currentValue + (step || 1) <= max;
    const canDecrement = min === undefined || currentValue - (step || 1) >= min;
    
    if (controlsPosition === 'right') {
      return (
        <div style={{
          position: 'absolute',
          right: '8px',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px'
        }}>
          <button
            type="button"
            style={this.getControlButtonStyles('up')}
            disabled={disabled || !canIncrement}
            onClick={this.handleIncrement}
            aria-label="Increment"
          >
            ▲
          </button>
          <button
            type="button"
            style={this.getControlButtonStyles('down')}
            disabled={disabled || !canDecrement}
            onClick={this.handleDecrement}
            aria-label="Decrement"
          >
            ▼
          </button>
        </div>
      );
    }
    
    return null;
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      placeholder,
      disabled,
      readOnly,
      prefix,
      suffix,
      className,
      testId,
      ariaLabel
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const inputTheme = this.getTheme();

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
          display: 'flex',
          alignItems: 'center'
        }}
      >
        {/* Prefix */}
        {prefix && (
          <Text
            theme={theme}
            variant="body2"
            color="secondary"
            style={{ marginRight: theme.spacing.sm }}
          >
            {prefix}
          </Text>
        )}
        
        {/* Input */}
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            ref={this.inputRef}
            type="text"
            inputMode="numeric"
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            value={this.state.inputValue}
            style={this.getInputStyles()}
            onChange={this.handleInputChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            onKeyDown={this.handleKeyPress}
            aria-label={ariaLabel}
            role="spinbutton"
            aria-valuemin={this.props.min}
            aria-valuemax={this.props.max}
            aria-valuenow={this.parseValue(this.state.inputValue)}
          />
          
          {/* Controls */}
          {this.renderControls()}
        </div>
        
        {/* Suffix */}
        {suffix && (
          <Text
            theme={theme}
            variant="body2"
            color="secondary"
            style={{ marginLeft: theme.spacing.sm }}
          >
            {suffix}
          </Text>
        )}
        
        {/* Error message */}
        {this.state.error && (
          <Text
            theme={theme}
            variant="caption"
            color="error"
            style={{
              position: 'absolute',
              bottom: '-20px',
              left: 0,
              fontSize: theme.typography.fontSize.xs
            }}
          >
            {this.state.error}
          </Text>
        )}
      </div>
    );
  }
}

export default NumberInput;
