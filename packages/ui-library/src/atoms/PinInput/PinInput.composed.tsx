/**
 * Composed PinInput Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Container, Input)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import * as React from 'react';
import { ClipboardEvent, forwardRef, KeyboardEvent, PureComponent, ReactNode, RefObject } from 'react';
import type { BaseComponentProps, ComponentSize } from '../../utils/types';
import Input from '../Input/Input';

/**
 * PinInput type for input validation
 */
export type PinInputType = 'text' | 'number';

/**
 * Composed PinInput component props interface
 */
export interface IComposedPinInputProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onChange'> {
  /** Number of PIN input fields */
  length?: number;

  /** Current PIN value */
  value?: string;

  /** Change handler */
  onChange?: (value: string) => void;

  /** Input type for validation */
  type?: PinInputType;

  /** Disabled state */
  disabled?: boolean;

  /** Size variant */
  size?: ComponentSize;

  /** Auto-focus first input */
  autoFocus?: boolean;

  /** Placeholder text */
  placeholder?: string;

  /** Error state */
  error?: boolean;

  /** Error message */
  errorMessage?: string;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed PinInput Component State
 */
interface IComposedPinInputState {
  /** Current PIN values for each input field */
  pinValues: string[];

  /** Whether component has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Composed PinInput Component - Forward Ref Wrapper
 */
const ComposedPinInput = forwardRef<HTMLDivElement, IComposedPinInputProps>(
  (props, ref) => {
    return <ComposedPinInputComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed PinInput Component Class
 * 
 * Demonstrates atomic composition by using Container and Input atoms
 * instead of implementing everything in one large component.
 */
class ComposedPinInputComponent extends PureComponent<IComposedPinInputProps, IComposedPinInputState> {
  static displayName = 'ComposedPinInput';

  static defaultProps: Partial<IComposedPinInputProps> = {
    length: 6,
    value: '',
    type: 'text',
    disabled: false,
    size: 'md',
    autoFocus: false,
    placeholder: '',
    error: false,
    className: '',
    testId: 'composed-pininput'
  };

  private inputRefs = Array.from({ length: 6 }, () => React.createRef<HTMLInputElement>());

  constructor(props: IComposedPinInputProps) {
    super(props);

    this.state = {
      pinValues: Array(props.length || 6).fill(''),
      hasError: props.error || false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  componentDidMount(): void {
    this.validateProps();

    // Auto-focus first input if autoFocus is true
    if (this.props.autoFocus) {
      this.inputRefs[0].current?.focus();
    }
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IComposedPinInputProps): void {
    // Update error state if error prop changed
    if (prevProps.error !== this.props.error) {
      this.setState({ hasError: this.props.error || false });
    }

    // Update PIN values if value prop changed
    if (prevProps.value !== this.props.value) {
      const newValue = this.props.value || '';
      const newPinValues = newValue.split('').concat(Array(this.props.length || 6).fill('')).slice(0, this.props.length || 6);
      this.setState({ pinValues: newPinValues });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('PinInput component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('PinInput component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: '2.5rem',
      sm: '3rem',
      md: '3rem',
      lg: '3.5rem',
      xl: '4rem'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Gets container styles
   * @returns {React.CSSProperties} Container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { size = 'md', disabled } = this.props;
    const { hasError } = this.state;

    return {
      display: 'flex',
      flexDirection: 'row',
      gap: theme.spacing?.sm || '8px',
      alignItems: 'center',
      opacity: disabled ? 0.6 : 1,
      ...(hasError && {
        color: theme.colors?.semantic?.error || '#dc3545'
      })
    };
  };

  /**
   * Gets input field styles
   * @returns {React.CSSProperties} Input field styles
   */
  private getInputFieldStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { size = 'md', disabled } = this.props;

    const sizeValue = this.getSizeValue(size);

    return {
      width: sizeValue,
      height: sizeValue,
      textAlign: 'center',
      fontSize: theme.typography?.fontSize?.lg || '18px',
      fontWeight: theme.typography?.fontWeight?.medium || '500',
      border: `1px solid ${theme.colors?.border?.medium || '#dee2e6'}`,
      borderRadius: theme.radius?.md || '8px',
      backgroundColor: theme.colors?.background?.primary || '#ffffff',
      color: theme.colors?.text?.primary || '#212529',
      transition: `all ${theme.animation?.duration?.fast || '0.2s'} ${theme.animation?.easing?.ease || 'ease'}`,
      outline: 'none',
      ...(disabled && {
        backgroundColor: theme.colors?.background?.tertiary || '#f8f9fa',
        color: theme.colors?.text?.secondary || '#6c757d',
        cursor: 'not-allowed'
      })
    };
  };

  /**
   * Gets focused input styles
   * @returns {React.CSSProperties} Focused input styles
   */
  private getFocusedInputStyles = (): React.CSSProperties => {
    const theme = this.getTheme();

    return {
      borderColor: theme.colors?.brand?.[500] || '#007bff',
      boxShadow: `0 0 0 3px ${theme.colors?.brand?.[200] || '#b3d9ff'}33`
    };
  };

  /**
   * Gets error input styles
   * @returns {React.CSSProperties} Error input styles
   */
  private getErrorInputStyles = (): React.CSSProperties => {
    const theme = this.getTheme();

    return {
      borderColor: theme.colors?.semantic?.error || '#dc3545',
      boxShadow: `0 0 0 3px ${theme.colors?.semantic?.error}33`
    };
  };

  /**
   * Gets error message styles
   * @returns {React.CSSProperties} Error message styles
   */
  private getErrorMessageStyles = (): React.CSSProperties => {
    const theme = this.getTheme();

    return {
      fontSize: theme.typography?.fontSize?.sm || '13px',
      fontWeight: theme.typography?.fontWeight?.medium || '500',
      color: theme.colors?.semantic?.error || '#dc3545',
      marginTop: theme.spacing?.xs || '4px',
      fontFamily: theme.typography?.fontFamily?.sans?.join(', ') || 'system-ui, -apple-system, sans-serif'
    };
  };

  /**
   * Handles input change events
   * @param {number} index - Input field index
   * @param {string} value - Input value
   */
  private handleInputChange = (index: number, value: string): void => {
    const { length = 6, onChange, type = 'text' } = this.props;

    // Only allow single character
    if (value.length > 1) return;

    // Only allow numbers if type is number
    if (type === 'number' && !/^\d*$/.test(value)) return;

    const newPinValues = [...(this.state.pinValues || [])];
    newPinValues[index] = value;

    this.setState({ pinValues: newPinValues });

    // Auto-focus next input
    if (value && index < length - 1) {
      this.inputRefs[index + 1].current?.focus();
    }

    // Call onChange with complete PIN
    if (onChange && newPinValues.every(val => val !== '')) {
      onChange(newPinValues.join(''));
    }
  };

  /**
   * Handles keyboard navigation
   * @param {number} index - Input field index
   * @param {KeyboardEvent} event - Keyboard event
   */
  private handleKeyDown = (index: number, event: KeyboardEvent): void => {
    const { length = 6 } = this.props;
    const pinValues = this.state.pinValues || [];

    // Handle backspace
    if (event.key === 'Backspace' && !pinValues[index] && index > 0) {
      this.inputRefs[index - 1].current?.focus();
    }

    // Handle arrow keys
    if (event.key === 'ArrowLeft' && index > 0) {
      this.inputRefs[index - 1].current?.focus();
    }
    if (event.key === 'ArrowRight' && index < length - 1) {
      this.inputRefs[index + 1].current?.focus();
    }
  };

  /**
   * Handles paste events
   * @param {ClipboardEvent} event - Clipboard event
   */
  private handlePaste = (event: ClipboardEvent): void => {
    event.preventDefault();
    const { length = 6, onChange, type = 'text' } = this.props;

    const pastedData = event.clipboardData.getData('text');

    // Filter based on type
    const filteredData = type === 'number'
      ? pastedData.replace(/\D/g, '').slice(0, length)
      : pastedData.slice(0, length);

    const newPinValues = filteredData.split('').concat(Array(length - filteredData.length).fill(''));

    this.setState({ pinValues: newPinValues });

    if (onChange) {
      onChange(filteredData);
    }
  };

  /**
   * Renders input fields
   * @returns {ReactNode} Input fields
   */
  private renderInputFields = (): ReactNode => {
    const {
      length = 6,
      disabled = false,
      placeholder = '',
      type = 'text'
    } = this.props;

    const { pinValues, hasError } = this.state;

    return Array.from({ length }, (_, index) => {
      const inputStyles = {
        ...this.getInputFieldStyles(),
        ...(hasError && this.getErrorInputStyles())
      };

      return (
        <Input
          key={index}
          type={type || 'text'}
          value={pinValues[index] || ''}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={1}
          inputMode={type === 'number' ? 'numeric' : 'text'}
          autoComplete="off"
          theme={this.getTheme()}
          onChange={(e) => this.handleInputChange(index, e.target.value)}
          onKeyDown={(e) => this.handleKeyDown(index, e)}
          style={inputStyles}
        />
      );
    });
  };

  /**
   * Renders error message
   * @returns {ReactNode} Error message
   */
  private renderErrorMessage = (): ReactNode => {
    const { errorMessage } = this.props;
    const { hasError } = this.state;

    if (!errorMessage || !hasError) return null;

    return (
      <div style={this.getErrorMessageStyles()}>
        {errorMessage}
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered PinInput element
   */
  public render(): React.ReactNode {
    const {
      className = '',
      testId = 'composed-pininput',
      theme,
      ...rest
    } = this.props;

    return (
      <div
        ref={this.props.forwardedRef}
        className={cx('composed-pininput', className)}
        style={this.getContainerStyles()}
        data-testid={testId}
        onPaste={this.handlePaste}
      >
        {/* Input fields */}
        {this.renderInputFields()}

        {/* Error message */}
        {this.renderErrorMessage()}
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedPinInput.displayName = 'ComposedPinInput';

export default ComposedPinInput;
export { ComposedPinInput as PinInput };
