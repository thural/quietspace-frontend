/**
 * TextInput Styled Container Component
 * 
 * Enterprise container component that manages text input state and business logic.
 * Handles validation, debouncing, and user interactions while keeping the
 * TextInputStyled component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import TextInputStyled, { ITextInputStyledProps } from './TextInputStyled';

/**
 * TextInput Styled Container Props Interface
 */
export interface ITextInputStyledContainerProps extends Omit<ITextInputStyledProps, 'theme'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable debouncing */
  enableDebouncing?: boolean;
  /** Debounce delay in milliseconds */
  debounceMs?: number;
  /** Enable validation */
  enableValidation?: boolean;
  /** Validation function */
  onValidation?: (value: string) => { isValid: boolean; error?: string };
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Form integration handler */
  onFormChange?: (name: string, value: string) => void;
  /** Field name for form integration */
  fieldName?: string;
  /** Auto-focus on mount */
  autoFocus?: boolean;
  /** Select text on focus */
  selectOnFocus?: boolean;
  /** Character counter */
  showCharCount?: boolean;
  /** Maximum characters warning threshold */
  charWarningThreshold?: number;
}

/**
 * TextInput Styled Container State Interface
 */
interface ITextInputStyledContainerState {
  /** Internal value state */
  value: string;
  /** Is focused */
  isFocused: boolean;
  /** Validation error */
  validationError?: string;
  /** Character count */
  charCount: number;
  /** Is debouncing */
  isDebouncing: boolean;
}

/**
 * TextInput Styled Container Component
 * 
 * Enterprise container with comprehensive text input management:
 * - Debounced input handling
 * - Real-time validation
 * - Character counting
 * - Focus management
 * - Form integration
 * - Analytics tracking
 */
export class TextInputStyledContainer extends PureComponent<ITextInputStyledContainerProps, ITextInputStyledContainerState> {
  static displayName = 'TextInputStyledContainer';
  
  private debounceTimer: NodeJS.Timeout | null = null;

  static defaultProps: Partial<ITextInputStyledContainerProps> = {
    enableDebouncing: false,
    debounceMs: 300,
    enableValidation: false,
    autoFocus: false,
    selectOnFocus: false,
    showCharCount: false,
    charWarningThreshold: 0.9
  };

  constructor(props: ITextInputStyledContainerProps) {
    super(props);
    
    this.state = {
      value: props.value || '',
      isFocused: false,
      validationError: undefined,
      charCount: (props.value || '').length,
      isDebouncing: false
    };
  }

  /**
   * Component did mount - handle auto-focus
   */
  componentDidMount(): void {
    const { autoFocus, selectOnFocus, onAnalytics } = this.props;
    
    if (autoFocus) {
      // Auto-focus logic would be handled by the pure component
      onAnalytics?.('text_input_auto_focus', { fieldName: this.props.fieldName });
    }
    
    if (selectOnFocus && this.state.value) {
      onAnalytics?.('text_input_select_on_focus', { 
        fieldName: this.props.fieldName,
        textLength: this.state.value.length 
      });
    }
  }

  /**
   * Component will unmount - cleanup debounce timer
   */
  componentWillUnmount(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
  }

  /**
   * Handle input change with debouncing and validation
   */
  private handleChange = (value: string): void => {
    const { 
      enableDebouncing, 
      debounceMs, 
      enableValidation, 
      onValidation,
      onChange,
      onFormChange,
      fieldName,
      onAnalytics,
      maxLength,
      showCharCount,
      charWarningThreshold
    } = this.props;

    // Update character count
    const charCount = value.length;
    
    // Validation
    let validationError: string | undefined;
    if (enableValidation && onValidation) {
      const validationResult = onValidation(value);
      validationError = validationResult.isValid ? undefined : validationResult.error;
    }

    // Analytics tracking
    onAnalytics?.('text_input_change', { 
      fieldName,
      charCount,
      hasError: !!validationError 
    });

    // Form integration
    if (onFormChange && fieldName) {
      onFormChange(fieldName, value);
    }

    // Character warning
    if (showCharCount && maxLength && charCount > maxLength * charWarningThreshold) {
      onAnalytics?.('text_input_char_warning', { 
        fieldName,
        charCount,
        maxLength,
        threshold: maxLength * charWarningThreshold
      });
    }

    if (enableDebouncing) {
      // Debounced change handling
      this.setState({ isDebouncing: true });
      
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }
      
      this.debounceTimer = setTimeout(() => {
        this.setState({ 
          value, 
          charCount, 
          validationError,
          isDebouncing: false 
        });
        
        if (onChange) {
          onChange(value);
        }
      }, debounceMs);
    } else {
      // Immediate change handling
      this.setState({ 
        value, 
        charCount, 
        validationError,
        isDebouncing: false 
      });
      
      if (onChange) {
        onChange(value);
      }
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (): void => {
    const { selectOnFocus, onAnalytics, fieldName } = this.props;
    
    this.setState({ isFocused: true });
    
    if (selectOnFocus) {
      // Select text logic would be handled by the pure component
      onAnalytics?.('text_input_select_text', { fieldName });
    }
    
    onAnalytics?.('text_input_focus', { fieldName });
  };

  /**
   * Handle blur event
   */
  private handleBlur = (): void => {
    const { onAnalytics, fieldName } = this.props;
    
    this.setState({ isFocused: false });
    onAnalytics?.('text_input_blur', { fieldName });
  };

  /**
   * Get current error state
   */
  public getErrorState = () => {
    return {
      hasError: !!this.state.validationError,
      error: this.state.validationError,
      charCount: this.state.charCount,
      isDebouncing: this.state.isDebouncing
    };
  };

  /**
   * Clear input value
   */
  public clearInput = (): void => {
    this.setState({ 
      value: '', 
      charCount: 0, 
      validationError: undefined 
    });
    
    this.props.onAnalytics?.('text_input_clear', { 
      fieldName: this.props.fieldName 
    });
  };

  /**
   * Set input value programmatically
   */
  public setValue = (value: string): void => {
    const charCount = value.length;
    this.setState({ 
      value, 
      charCount,
      validationError: undefined 
    });
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const { theme, ...restProps } = this.props;
    const { value, validationError, isFocused, charCount, isDebouncing } = this.state;

    if (!theme) {
      throw new Error('TextInputStyledContainer requires a theme prop');
    }

    return (
      <TextInputStyled
        {...restProps}
        theme={theme}
        value={value}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={restProps.disabled || isDebouncing}
      />
    );
  }
}

export default TextInputStyledContainer;
