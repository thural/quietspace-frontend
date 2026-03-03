/**
 * Textarea Component
 * 
 * Enterprise-grade multi-line text input with validation,
 * auto-resizing, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Textarea Props Interface
 */
export interface ITextareaProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Input value */
  value?: string;
  
  /** Default value */
  defaultValue?: string;
  
  /** Input placeholder */
  placeholder?: string;
  
  /** Input is disabled */
  disabled?: boolean;
  
  /** Input is read-only */
  readonly?: boolean;
  
  /** Input is required */
  required?: boolean;
  
  /** Input name */
  name?: string;
  
  /** Input ID */
  id?: string;
  
  /** Minimum rows */
  minRows?: number;
  
  /** Maximum rows */
  maxRows?: number;
  
  /** Auto-resize */
  autoResize?: boolean;
  
  /** Show character count */
  showCount?: boolean;
  
  /** Maximum characters */
  maxLength?: number;
  
  /** Minimum characters */
  minLength?: number;
  
  /** Textarea size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Textarea variant */
  variant?: 'default' | 'filled' | 'unstyled';
  
  /** Textarea state */
  state?: 'default' | 'success' | 'warning' | 'error';
  
  /** Resize option */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On change handler */
  onChange?: (value: string, event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
  
  /** On key press handler */
  onKeyPress?: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  
  /** On input handler */
  onInput?: (value: string, event: React.FormEvent<HTMLTextAreaElement>) => void;
  
  /** Validation function */
  validate?: (value: string) => string | null;
}

/**
 * Textarea Component
 * 
 * A comprehensive multi-line text input that provides validation,
 * auto-resizing, character counting, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class Textarea extends React.PureComponent<ITextareaProps, { 
  value: string;
  isFocused: boolean;
  characterCount: number;
  error?: string;
}> {
  static defaultProps: Partial<ITextareaProps> = {
    value: '',
    placeholder: '',
    disabled: false,
    readonly: false,
    required: false,
    minRows: 3,
    maxRows: 10,
    autoResize: true,
    showCount: false,
    size: 'md',
    variant: 'default',
    state: 'default',
    resize: 'vertical',
    testId: 'textarea'
  };

  private textareaRef = React.createRef<HTMLTextAreaElement>();

  /**
   * Component state
   */
  public state = {
    value: this.props.value || this.props.defaultValue || '',
    isFocused: false,
    characterCount: (this.props.value || this.props.defaultValue || '').length,
    error: undefined
  };

  /**
   * Component did mount - set initial value
   */
  public componentDidMount(): void {
    if (this.props.value !== undefined) {
      this.setState({ value: this.props.value });
    }
    
    if (this.props.autoResize) {
      this.adjustHeight();
    }
  }

  /**
   * Component did update - handle value changes
   */
  public componentDidUpdate(prevProps: ITextareaProps): void {
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.setState({ 
        value: this.props.value,
        characterCount: this.props.value.length
      });
      
      if (this.props.autoResize) {
        this.adjustHeight();
      }
    }
  }

  /**
   * Handle change event
   */
  private handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    const { onChange, maxLength, validate } = this.props;
    const newValue = event.target.value;
    
    // Check max length
    if (maxLength && newValue.length > maxLength) {
      return;
    }
    
    // Validate input
    let error: string | undefined;
    if (validate) {
      error = validate(newValue) || undefined;
    }
    
    this.setState({ 
      value: newValue,
      characterCount: newValue.length,
      error
    });
    
    if (onChange) {
      onChange(newValue, event);
    }
    
    if (this.props.autoResize) {
      this.adjustHeight();
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLTextAreaElement>): void => {
    const { onFocus } = this.props;
    
    this.setState({ isFocused: true });
    
    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLTextAreaElement>): void => {
    const { onBlur, validate, minLength } = this.props;
    const { value } = this.state;
    
    this.setState({ isFocused: false });
    
    // Validate on blur
    let error: string | undefined;
    if (validate) {
      error = validate(value) || undefined;
    }
    
    if (minLength && value.length < minLength) {
      error = `Minimum ${minLength} characters required`;
    }
    
    this.setState({ error });
    
    if (onBlur) {
      onBlur(event);
    }
  };

  /**
   * Handle input event
   */
  private handleInput = (event: React.FormEvent<HTMLTextAreaElement>): void => {
    const { onInput } = this.props;
    const value = (event.target as HTMLTextAreaElement).value;
    
    if (onInput) {
      onInput(value, event);
    }
  };

  /**
   * Handle key press event
   */
  private handleKeyPress = (event: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    const { onKeyPress } = this.props;
    
    if (onKeyPress) {
      onKeyPress(event);
    }
  };

  /**
   * Adjust textarea height for auto-resize
   */
  private adjustHeight = (): void => {
    const textarea = this.textareaRef.current;
    if (!textarea) return;
    
    // Reset height to auto to calculate scroll height
    textarea.style.height = 'auto';
    
    // Calculate new height
    const scrollHeight = textarea.scrollHeight;
    const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 20;
    const minRows = this.props.minRows || 3;
    const maxRows = this.props.maxRows || 10;
    
    const minHeight = lineHeight * minRows;
    const maxHeight = lineHeight * maxRows;
    
    const newHeight = Math.max(minHeight, Math.min(scrollHeight, maxHeight));
    
    textarea.style.height = `${newHeight}px`;
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ITextareaProps): boolean => {
    if (!props.theme) {
      console.warn('Textarea: theme prop is required');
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
   * Get textarea styles
   */
  private getTextareaStyles = (): React.CSSProperties => {
    const { theme, size, variant, state, disabled, readonly, resize } = this.props;
    const { isFocused, error } = this.state;
    
    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: {
        padding: `${theme.spacing.sm} ${theme.spacing.md}`,
        fontSize: theme.typography.fontSize.sm,
        lineHeight: theme.typography.lineHeight.sm,
        borderRadius: theme.radius.sm
      },
      md: {
        padding: `${theme.spacing.md} ${theme.spacing.lg}`,
        fontSize: theme.typography.fontSize.md,
        lineHeight: theme.typography.lineHeight.md,
        borderRadius: theme.radius.md
      },
      lg: {
        padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
        fontSize: theme.typography.fontSize.lg,
        lineHeight: theme.typography.lineHeight.lg,
        borderRadius: theme.radius.lg
      }
    };
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {
        backgroundColor: theme.colors.background.primary,
        border: `1px solid ${error ? theme.colors.semantic?.error || '#ef4444' : 
                               state === 'success' ? theme.colors.semantic?.success || '#10b981' :
                               state === 'warning' ? theme.colors.semantic?.warning || '#f59e0b' :
                               theme.colors.border.primary}`,
        color: theme.colors.text.primary
      },
      filled: {
        backgroundColor: theme.colors.background.secondary,
        border: `1px solid ${error ? theme.colors.semantic?.error || '#ef4444' : 
                               state === 'success' ? theme.colors.semantic?.success || '#10b981' :
                               state === 'warning' ? theme.colors.semantic?.warning || '#f59e0b' :
                               'transparent'}`,
        color: theme.colors.text.primary
      },
      unstyled: {
        backgroundColor: 'transparent',
        border: 'none',
        color: theme.colors.text.primary
      }
    };
    
    const baseStyles: React.CSSProperties = {
      ...sizeStyles[size || 'md'],
      ...variantStyles[variant || 'default'],
      width: '100%',
      fontFamily: theme.typography.fontFamily.primary,
      fontWeight: theme.typography.fontWeight.normal,
      outline: 'none',
      transition: 'all 0.2s ease',
      resize: resize || 'vertical',
      opacity: disabled ? 0.6 : 1,
      cursor: disabled ? 'not-allowed' : readonly ? 'default' : 'text'
    };
    
    // Focus styles
    if (isFocused && !disabled && !readonly) {
      baseStyles.borderColor = theme.colors.brand?.['500'] || '#3b82f6';
      baseStyles.boxShadow = `0 0 0 2px ${theme.colors.brand?.['100'] || '#dbeafe'}`;
    }
    
    return baseStyles;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      position: 'relative',
      width: '100%'
    };
  };

  /**
   * Get character count styles
   */
  private getCharacterCountStyles = (): React.CSSProperties => {
    const { theme, maxLength } = this.props;
    const { characterCount, error } = this.state;
    
    const isOverLimit = maxLength && characterCount > maxLength;
    
    return {
      position: 'absolute',
      bottom: theme.spacing.xs,
      right: theme.spacing.sm,
      fontSize: theme.typography.fontSize.xs,
      color: isOverLimit || error ? 
        (theme.colors.semantic?.error || '#ef4444') : 
        theme.colors.text.tertiary,
      fontWeight: theme.typography.fontWeight.medium,
      pointerEvents: 'none'
    };
  };

  /**
   * Get error message styles
   */
  private getErrorStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      marginTop: theme.spacing.xs,
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.semantic?.error || '#ef4444',
      fontWeight: theme.typography.fontWeight.medium
    };
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      placeholder,
      disabled,
      readonly,
      required,
      name,
      id,
      minRows,
      maxLength,
      minLength,
      showCount,
      className,
      testId
    } = this.props;

    const { value, error } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const textareaTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();
    const textareaStyles = this.getTextareaStyles();
    const characterCountStyles = this.getCharacterCountStyles();
    const errorStyles = this.getErrorStyles();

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
        {/* Textarea */}
        <textarea
          ref={this.textareaRef}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readonly}
          required={required}
          name={name}
          id={id}
          rows={minRows}
          maxLength={maxLength}
          minLength={minLength}
          style={textareaStyles}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onInput={this.handleInput}
          onKeyPress={this.handleKeyPress}
        />
        
        {/* Character Count */}
        {showCount && (
          <div style={characterCountStyles}>
            {value.length}{maxLength ? `/${maxLength}` : ''}
          </div>
        )}
        
        {/* Error Message */}
        {error && (
          <div style={errorStyles}>
            {error}
          </div>
        )}
      </div>
    );
  }
}

export default Textarea;
