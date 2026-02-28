/**
 * Refactored Input Component - DRY Principle Implementation
 * 
 * Consolidates all input variants using BaseEnterpriseComponent to eliminate
 * code duplication and provide consistent enterprise patterns.
 * 
 * Replaces: Input.tsx, Input.unified.tsx
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - DRY Refactored
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent, FocusEvent, MouseEvent, KeyboardEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import { BaseEnterpriseComponent, IBaseEnterpriseProps, IBaseEnterpriseState } from '../base/BaseEnterpriseComponent';
import { SizeUtils } from '../utils/SizeUtils';
import { ThemeValidator } from '../../molecules/validation/ThemeValidator';
import { DefaultPropsFactory } from '../props/DefaultPropsFactory';
import { createInputStyles } from './styles/Input.styles';

/**
 * Input variant options
 */
export type InputVariant = 'default' | 'outlined' | 'filled' | 'underlined';

/**
 * Input type options
 */
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time' | 'datetime-local';

/**
 * Refactored Input Props Interface
 */
export interface IRefactoredInputProps extends IBaseEnterpriseProps {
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

  /** Forwarded ref */
  forwardedRef?: RefObject<HTMLInputElement | HTMLTextAreaElement>;

  /** Change handler */
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Value change handler (convenience) */
  handleChange?: (value: string | number) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Click handler */
  onClick?: (event: MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Key down handler */
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Ctrl+Enter handler for multiline inputs */
  onCtrlEnter?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;

  /** Mouse enter handler */
  onMouseEnter?: (event: MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

  /** Mouse leave handler */
  onMouseLeave?: (event: MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

/**
 * Refactored Input State Interface
 */
export interface IRefactoredInputState extends IBaseEnterpriseState {
  /** Whether input is focused */
  isFocused?: boolean;

  /** Current character count */
  characterCount?: number;

  /** Whether input is loading */
  isLoading?: boolean;
}

/**
 * Refactored Input Component - Forward Ref Wrapper
 */
const RefactoredInput = forwardRef<HTMLInputElement | HTMLTextAreaElement, IRefactoredInputProps>(
  (props, ref) => {
    return <RefactoredInputComponent {...props} forwardedRef={ref as RefObject<HTMLInputElement | HTMLTextAreaElement>} />;
  }
);

/**
 * Refactored Input Component Class
 * 
 * Enterprise-grade input component that extends BaseEnterpriseComponent
 * to eliminate DRY violations and provide consistent patterns.
 */
class RefactoredInputComponent extends BaseEnterpriseComponent<
  IRefactoredInputProps,
  IRefactoredInputState
> {
  static displayName = 'RefactoredInput';

  static defaultProps = DefaultPropsFactory.createInputDefaults({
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
    showCharacterCount: false
  });

  constructor(props: IRefactoredInputProps) {
    super(props);
    this.state = {
      mounted: false,
      hasError: props.error || false,
      error: null,
      errorInfo: null,
      isFocused: false,
      characterCount: props.value?.toString().length || 0,
      isLoading: props.loading || false
    };
  }

  /**
   * Validate component props
   */
  protected validateProps(): void {
    const { variant, size, type } = this.props;

    // Validate theme
    this.getTheme();

    // Validate variant
    const allowedVariants: InputVariant[] = ['default', 'outlined', 'filled', 'underlined'];
    if (variant && !allowedVariants.includes(variant as InputVariant)) {
      throw new Error(`RefactoredInput: Invalid variant "${variant}". Allowed: ${allowedVariants.join(', ')}`);
    }

    // Validate size
    const allowedSizes: ComponentSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
    if (size && !allowedSizes.includes(size)) {
      throw new Error(`RefactoredInput: Invalid size "${size}". Allowed: ${allowedSizes.join(', ')}`);
    }

    // Validate type
    const allowedTypes: InputType[] = ['text', 'email', 'password', 'number', 'tel', 'url', 'search', 'date', 'time', 'datetime-local'];
    if (type && !allowedTypes.includes(type as InputType)) {
      throw new Error(`RefactoredInput: Invalid type "${type}". Allowed: ${allowedTypes.join(', ')}`);
    }
  }

  /**
   * Called after component mounts
   */
  protected onComponentMounted(): void {
    // Initialize any component-specific logic
  }

  /**
   * Component did update lifecycle
   */
  public componentDidUpdate(prevProps: IRefactoredInputProps): void {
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
   * Handle focus events
   */
  private handleFocus = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handle blur events
   */
  private handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handle change events
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const newValue = event.target.value;
    this.setState({ characterCount: newValue.length });
    this.props.onChange?.(event);
    this.props.handleChange?.(newValue);
  };

  /**
   * Handle click events
   */
  private handleClick = (event: MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.props.onClick?.(event);
  };

  /**
   * Handle key down events
   */
  private handleKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { multiline, onKeyDown } = this.props;

    // Handle Ctrl+Enter for form submission in multiline inputs
    if (multiline && event.key === 'Enter' && event.ctrlKey) {
      event.preventDefault();
      this.props.onCtrlEnter?.(event as KeyboardEvent<HTMLTextAreaElement>);
    }

    onKeyDown?.(event);
  };

  /**
   * Handle mouse enter events
   */
  private handleMouseEnter = (event: MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.props.onMouseEnter?.(event);
  };

  /**
   * Handle mouse leave events
   */
  private handleMouseLeave = (event: MouseEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.props.onMouseLeave?.(event);
  };

  /**
   * Get input styles
   */
  private getInputStyles = (): string => {
    const { variant, size, error, disabled } = this.props;
    const { isFocused } = this.state;

    const inputTheme = this.getTheme();

    return createInputStyles(
      inputTheme,
      size || 'md',
      {
        variant: variant || 'default',
        error: error || false,
        disabled: disabled || false,
        focused: isFocused || false
      }
    );
  };

  /**
   * Get label styles
   */
  private getLabelStyles = (): string => {
    const { required, error } = this.props;
    const theme = this.getTheme();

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
   * Get helper text styles
   */
  private getHelperTextStyles = (): string => {
    const { error } = this.props;
    const theme = this.getTheme();

    return css`
      font-size: ${theme.typography.fontSize.xs};
      margin-top: ${theme.spacing.xs};
      color: ${error ? theme.colors.semantic.error : theme.colors.text.secondary};
    `;
  };

  /**
   * Get adornment styles
   */
  private getAdornmentStyles = (position: 'start' | 'end'): string => {
    const theme = this.getTheme();
    const margin = position === 'start' ? 'margin-right' : 'margin-left';

    return css`
      display: flex;
      align-items: center;
      ${margin}: ${theme.spacing.sm};
      color: ${theme.colors.text.secondary};
    `;
  };

  /**
   * Renders the input element or textarea
   */
  private renderInputElement = (): ReactNode => {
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

    const inputStyles = this.getInputStyles();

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
      />
    );
  };

  /**
   * Renders character count if enabled
   */
  private renderCharacterCount = (): ReactNode => {
    const { showCharacterCount = false, maxLength } = this.props;
    const { characterCount } = this.state;

    if (!showCharacterCount || !maxLength) return null;

    const theme = this.getTheme();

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
   * Render component content
   */
  protected renderContent(): ReactNode {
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
      forwardedRef,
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
      ...containerProps
    } = this.props;

    const inputTheme = this.getTheme();
    const labelStyles = this.getLabelStyles();
    const helperTextStyles = this.getHelperTextStyles();
    const startAdornmentStyles = this.getAdornmentStyles('start');
    const endAdornmentStyles = this.getAdornmentStyles('end');

    // Filter out ref from containerProps to avoid type conflicts
    const { ref: containerRef, ...filteredContainerProps } = containerProps as any;

    // Combine class names
    const combinedClassName = [
      this.createClassName(),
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

        <div className={this.createClassName('wrapper')}>
          {startAdornment && (
            <span className={startAdornmentStyles}>
              {startAdornment}
            </span>
          )}

          {this.renderInputElement()}

          {endAdornment && (
            <span className={endAdornmentStyles}>
              {endAdornment}
            </span>
          )}
        </div>

        {(helperText || errorText) && (
          <div className={helperTextStyles}>
            {errorText || helperText}
          </div>
        )}

        {this.renderCharacterCount()}
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
RefactoredInput.displayName = 'RefactoredInput';

export default RefactoredInput;
export { RefactoredInputComponent as Input };
