/**
 * Unified Input Component - Consolidated Implementation
 * 
 * Consolidates all input implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Input.tsx (atoms/Input) - Main unified implementation with multiline support
 * - InputStyled.tsx (components/forms) - Enhanced form input with styling
 * - Input.tsx (components/interactive) - Interactive input with BaseClassComponent
 * - InputBoxStyled.tsx (molecules) - Input container wrapper
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Input variant type for visual styling
 */
export type InputVariant = 'default' | 'outlined' | 'filled' | 'underlined';

/**
 * Input type for HTML input element
 */
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time' | 'datetime-local';

/**
 * Enhanced Input component props interface
 * Consolidated from all implementations
 */
export interface IInputProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Input type */
  type?: InputType;

  /** Input value */
  value?: string | number;

  /** Default value */
  defaultValue?: string | number;

  /** Placeholder text */
  placeholder?: string;

  /** Input name */
  name?: string;

  /** Input ID */
  id?: string;

  /** Whether input is required */
  required?: boolean;

  /** Whether input is read-only */
  readOnly?: boolean;

  /** Maximum length */
  maxLength?: number;

  /** Minimum length */
  minLength?: number;

  /** Validation pattern */
  pattern?: string;

  /** Autocomplete attribute */
  autoComplete?: string;

  /** Whether to auto-focus */
  autoFocus?: boolean;

  /** Whether input is disabled */
  disabled?: boolean;

  /** Whether input has error */
  error?: boolean;

  /** Error message text */
  errorText?: string;

  /** Helper text */
  helperText?: string;

  /** Label text */
  label?: string;

  /** Input variant */
  variant?: InputVariant;

  /** Input size */
  size?: ComponentSize;

  /** Whether input is full width */
  fullWidth?: boolean;

  /** Whether input is multiline (textarea) */
  multiline?: boolean;

  /** Number of rows for multiline input */
  rows?: number;

  /** Minimum height for multiline input */
  minHeight?: string;

  /** Whether to show character count */
  showCharacterCount?: boolean;

  /** Whether input is in loading state */
  loading?: boolean;

  /** Start adornment */
  startAdornment?: ReactNode;

  /** End adornment */
  endAdornment?: ReactNode;

  /** Additional input props */
  inputProps?: Record<string, any>;

  /** Ref for component */
  ref?: RefObject<HTMLInputElement | HTMLTextAreaElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Value change handler (convenience) */
  handleChange?: (value: string | number) => void;

  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Key down handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Ctrl+Enter handler for multiline inputs */
  onCtrlEnter?: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;

  /** Mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Input load handler */
  onLoad?: (event: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Input error handler */
  onError?: (event: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

/**
 * Input component state interface
 */
export interface IInputState {
  /** Whether input is focused */
  isFocused?: boolean;

  /** Current character count */
  characterCount?: number;

  /** Whether input has error */
  hasError?: boolean;

  /** Whether input is loading */
  isLoading?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Input Component - Forward Ref Wrapper
 */
const UnifiedInput = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, IInputProps>(
  (
    {
      type = 'text',
      value,
      defaultValue,
      placeholder,
      name,
      id,
      required = false,
      readOnly = false,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus = false,
      disabled = false,
      error = false,
      errorText,
      helperText,
      label,
      variant = 'default',
      size = 'md',
      fullWidth = false,
      multiline = false,
      rows = 4,
      minHeight,
      showCharacterCount = false,
      loading = false,
      startAdornment,
      endAdornment,
      inputProps,
      className = '',
      testId = 'input',
      onChange,
      handleChange,
      onFocus,
      onBlur,
      onClick,
      onKeyDown,
      onCtrlEnter,
      onMouseEnter,
      onMouseLeave,
      onLoad,
      onError,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <InputComponent
        ref={ref as any}
        type={type as any}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        name={name}
        id={id}
        required={required}
        readOnly={readOnly}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        disabled={disabled}
        error={error}
        errorText={errorText}
        helperText={helperText}
        label={label}
        variant={variant as any}
        size={size as any}
        fullWidth={fullWidth}
        multiline={multiline}
        rows={rows}
        minHeight={minHeight}
        showCharacterCount={showCharacterCount}
        loading={loading}
        startAdornment={startAdornment}
        endAdornment={endAdornment}
        inputProps={inputProps}
        className={className}
        testId={testId}
        onChange={onChange}
        handleChange={handleChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onCtrlEnter={onCtrlEnter}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onLoad={onLoad}
        onError={onError}
        theme={theme}
        {...rest}
      />
    );
  }
);

/**
 * Unified Input Component Class
 * 
 * Enterprise-grade input component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class InputComponent extends PureComponent<IInputProps, IInputState> {
  static displayName = 'Input';

  static defaultProps: Partial<IInputProps> = {
    type: 'text',
    variant: 'default',
    size: 'md',
    fullWidth: false,
    required: false,
    readOnly: false,
    disabled: false,
    error: false,
    autoFocus: false,
    loading: false,
    multiline: false,
    showCharacterCount: false,
    className: '',
    testId: 'input'
  };

  constructor(props: IInputProps) {
    super(props);
    this.state = {
      isFocused: false,
      characterCount: props.value?.toString().length || 0,
      hasError: props.error || false,
      isLoading: props.loading || false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle with validation
   */
  componentDidMount(): void {
    this.validateProps();
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IInputProps): void {
    // Update character count if value changed
    if (prevProps.value !== this.props.value) {
      this.setState({ characterCount: this.props.value?.toString().length || 0 });
    }

    // Update error state if error prop changed
    if (prevProps.error !== this.props.error) {
      this.setState({ hasError: this.props.error || false });
    }

    // Update loading state if loading prop changed
    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Input component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Input component requires a theme prop');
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
      xs: '0.75rem',
      sm: '0.875rem',
      md: '1rem',
      lg: '1.125rem',
      xl: '1.25rem'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Handles focus events
   * @param {React.FocusEvent} event - Focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handles blur events
   * @param {React.FocusEvent} event - Blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handles change events
   * @param {React.ChangeEvent} event - Change event
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const newValue = event.target.value;
    this.setState({ characterCount: newValue.length });
    this.props.onChange?.(event);
    this.props.handleChange?.(newValue);
  };

  /**
   * Handles click events
   * @param {React.MouseEvent} event - Click event
   */
  private handleClick = (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.props.onClick?.(event);
  };

  /**
   * Handles key down events
   * @param {React.KeyboardEvent} event - Keyboard event
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { multiline, onKeyDown } = this.props;

    // Handle Ctrl+Enter for form submission in multiline inputs
    if (multiline && event.key === 'Enter' && event.ctrlKey) {
      event.preventDefault();
      this.props.onCtrlEnter?.(event as React.KeyboardEvent<HTMLTextAreaElement>);
    }

    onKeyDown?.(event);
  };

  /**
   * Handles mouse enter events
   * @param {React.MouseEvent} event - Mouse event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.props.onMouseEnter?.(event);
  };

  /**
   * Handles mouse leave events
   * @param {React.MouseEvent} event - Mouse event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.props.onMouseLeave?.(event);
  };

  /**
   * Handles input load success
   * @param {React.SyntheticEvent} event - Load event
   */
  private handleLoad = (event: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ isLoading: false });
    this.props.onLoad?.(event);
  };

  /**
   * Handles input load error
   * @param {React.SyntheticEvent} event - Error event
   */
  private handleError = (event: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ hasError: true, isLoading: false, error: new Error('Failed to load input') });
    this.props.onError?.(event);
  };

  /**
   * Creates container styles using theme tokens
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createContainerStyles = (theme: ThemeTokens): string => {
    const { fullWidth, size = 'md', error, disabled } = this.props;
    const { isFocused, hasError } = this.state;

    return css`
      display: flex;
      flex-direction: column;
      width: ${fullWidth ? '100%' : 'auto'};
      font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
      
      ${error && css`
        color: ${theme.colors.semantic.error};
      `}
      
      ${disabled && css`
        opacity: 0.6;
        pointer-events: none;
      `}
    `;
  };

  /**
   * Creates input wrapper styles
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createInputWrapperStyles = (theme: ThemeTokens): string => {
    const { variant = 'default', error, disabled } = this.props;
    const { isFocused } = this.state;

    const baseStyles = css`
      display: flex;
      align-items: center;
      position: relative;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    `;

    const variantStyles = {
      default: css`
        border: 1px solid ${error ? theme.colors.semantic.error : theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.primary};
        
        ${isFocused && css`
          border-color: ${theme.colors.brand[500]};
          box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
        `}
      `,

      outlined: css`
        border: 2px solid ${error ? theme.colors.semantic.error : theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background-color: transparent;
        
        ${isFocused && css`
          border-color: ${theme.colors.brand[500]};
          box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
        `}
      `,

      filled: css`
        border: 1px solid transparent;
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.secondary};
        
        ${isFocused && css`
          background-color: ${theme.colors.background.tertiary};
          border-color: ${theme.colors.brand[500]};
        `}
      `,

      underlined: css`
        border: none;
        border-bottom: 2px solid ${error ? theme.colors.semantic.error : theme.colors.border.medium};
        border-radius: 0;
        background-color: transparent;
        
        ${isFocused && css`
          border-bottom-color: ${theme.colors.brand[500]};
        `}
      `
    };

    return css`
      ${baseStyles}
      ${variantStyles[variant] || variantStyles.default}
    `;
  };

  /**
   * Creates input element styles
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createInputStyles = (theme: ThemeTokens): string => {
    const { size = 'md', multiline } = this.props;
    const fontSize = this.getSizeValue(size);

    return css`
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-size: ${fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      padding: ${multiline ? theme.spacing.sm : `${theme.spacing.sm} ${theme.spacing.md}`};
      
      &::placeholder {
        color: ${theme.colors.text.secondary};
      }
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      
      &:focus {
        outline: none;
      }
    `;
  };

  /**
   * Creates label styles
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createLabelStyles = (theme: ThemeTokens): string => {
    const { required, error } = this.props;

    return css`
      display: block;
      margin-bottom: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${error ? theme.colors.semantic.error : theme.colors.text.primary};
      
      ${required && css`
        &::after {
          content: ' *';
          color: ${theme.colors.semantic.error};
        }
      `}
    `;
  };

  /**
   * Creates helper text styles
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createHelperTextStyles = (theme: ThemeTokens): string => {
    const { error } = this.props;

    return css`
      font-size: ${theme.typography.fontSize.xs};
      margin-top: ${theme.spacing.xs};
      color: ${error ? theme.colors.semantic.error : theme.colors.text.secondary};
    `;
  };

  /**
   * Creates adornment styles
   * @param {ThemeTokens} theme - Theme tokens
   * @param {string} position - Start or end position
   * @returns {string} CSS styles
   */
  private createAdornmentStyles = (theme: ThemeTokens, position: 'start' | 'end'): string => {
    const margin = position === 'start' ? 'margin-right' : 'margin-left';

    return css`
      display: flex;
      align-items: center;
      ${margin}: ${theme.spacing.sm};
      color: ${theme.colors.text.secondary};
    `;
  };

  /**
   * Creates loading spinner styles
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createLoadingStyles = (theme: ThemeTokens): string => {
    return css`
      position: absolute;
      right: ${theme.spacing.sm};
      animation: spin 1s linear infinite;
      color: ${theme.colors.brand[500]};
      
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `;
  };

  /**
   * Renders the input element or textarea
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {ReactNode} Input element
   */
  private renderInputElement = (theme: ThemeTokens): ReactNode => {
    const {
      type = 'text',
      value,
      defaultValue,
      placeholder,
      name,
      id,
      required = false,
      readOnly = false,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus = false,
      disabled = false,
      multiline = false,
      rows = 4,
      minHeight,
      inputProps
    } = this.props;

    const inputStyles = this.createInputStyles(theme);

    if (multiline) {
      return (
        <textarea
          {...inputProps}
          className={inputStyles}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder}
          name={name}
          id={id}
          required={required}
          readOnly={readOnly}
          maxLength={maxLength}
          minLength={minLength}
          rows={rows}
          disabled={disabled}
          autoFocus={autoFocus}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onClick={this.handleClick}
          onKeyDown={this.handleKeyDown}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          onLoad={this.handleLoad}
          onError={this.handleError}
          style={{ minHeight }}
        />
      );
    }

    return (
      <input
        {...inputProps}
        className={inputStyles}
        type={type}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        name={name}
        id={id}
        required={required}
        readOnly={readOnly}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        disabled={disabled}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onClick={this.handleClick}
        onKeyDown={this.handleKeyDown}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onLoad={this.handleLoad}
        onError={this.handleError}
      />
    );
  };

  /**
   * Renders character count if enabled
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {ReactNode} Character count element
   */
  private renderCharacterCount = (theme: ThemeTokens): ReactNode => {
    const { showCharacterCount = false, maxLength } = this.props;
    const { characterCount } = this.state;

    if (!showCharacterCount || !maxLength) return null;

    const characterCountStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      margin-top: ${theme.spacing.xs};
      text-align: right;
    `;

    return (
      <div className={characterCountStyles}>
        {characterCount}/{maxLength}
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered input component
   */
  render(): React.ReactNode {
    const {
      label,
      helperText,
      errorText,
      startAdornment,
      endAdornment,
      loading = false,
      fullWidth = false,
      className = '',
      testId = 'input',
      theme,
      // Filter out input-specific props that shouldn't go on the container div
      type,
      value,
      defaultValue,
      placeholder,
      name,
      id,
      required,
      readOnly,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus,
      disabled,
      multiline,
      rows,
      minHeight,
      showCharacterCount,
      inputProps,
      onChange,
      handleChange,
      onFocus,
      onBlur,
      onClick,
      onKeyDown,
      onCtrlEnter,
      onMouseEnter,
      onMouseLeave,
      onLoad,
      onError,
      ...containerProps
    } = this.props;

    // Get theme for styling
    const inputTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.createContainerStyles(inputTheme);
    const inputWrapperStyles = this.createInputWrapperStyles(inputTheme);
    const labelStyles = this.createLabelStyles(inputTheme);
    const helperTextStyles = this.createHelperTextStyles(inputTheme);
    const startAdornmentStyles = this.createAdornmentStyles(inputTheme, 'start');
    const endAdornmentStyles = this.createAdornmentStyles(inputTheme, 'end');
    const loadingStyles = this.createLoadingStyles(inputTheme);

    // Filter out ref from containerProps to avoid type conflicts
    const { ref: containerRef, ...filteredContainerProps } = containerProps as any;

    // Combine class names
    const combinedClassName = [
      containerStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        {...filteredContainerProps}
      >
        {label && (
          <label
            htmlFor={this.props.id}
            className={labelStyles}
          >
            {label}
          </label>
        )}

        <div className={inputWrapperStyles}>
          {startAdornment && (
            <span className={startAdornmentStyles}>
              {startAdornment}
            </span>
          )}

          {this.renderInputElement(inputTheme)}

          {endAdornment && (
            <span className={endAdornmentStyles}>
              {endAdornment}
            </span>
          )}

          {loading && (
            <span className={loadingStyles}>
              ⟳
            </span>
          )}
        </div>

        {(helperText || errorText) && (
          <div className={helperTextStyles}>
            {errorText || helperText}
          </div>
        )}

        {this.renderCharacterCount(inputTheme)}
      </div>
    );
  }
}

// Set display names for debugging
UnifiedInput.displayName = 'Input';
InputComponent.displayName = 'Input';

export default UnifiedInput;
export { UnifiedInput as Input };
