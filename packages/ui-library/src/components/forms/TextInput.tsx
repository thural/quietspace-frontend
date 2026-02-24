/**
 * TextInput Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for text input that follows enterprise patterns:
 * - React.PureComponent for performance optimization
 * - Direct theme token access (zero utility function overhead)
 * - Comprehensive prop interface with full TypeScript support
 * - Accessibility features with ARIA support
 * - Multiple variants (textarea, input, title)
 * - Error states and validation support
 * - Character counting and length validation
 * 
 * @author QuietSpace Frontend Team
 * @version 3.0.0
 * @since 2026-02-23
 */

import React, { PureComponent, ReactNode, ChangeEvent } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for TextInput component
 */
export interface ITextInputProps {
  /** Current input value */
  value: string;
  /** Input name/identifier */
  name?: string;
  /** Minimum height for textarea inputs */
  minHeight?: string;
  /** Maximum character length */
  maxLength?: number;
  /** Minimum character length */
  minLength?: number;
  /** Placeholder text */
  placeholder?: string;
  /** Function to handle input changes */
  handleChange: (value: string) => void;
  /** Whether input is disabled */
  disabled?: boolean;
  /** CSS class name */
  className?: string;
  /** Layout variant */
  variant?: 'default' | 'textarea' | 'title' | 'input';
  /** Theme tokens object */
  theme: ThemeTokens;
  /** Whether to show character count */
  showCharacterCount?: boolean;
  /** Whether input has error */
  hasError?: boolean;
  /** Error message to display */
  errorMessage?: string;
  /** Test ID for testing */
  testId?: string;
  /** ARIA label for accessibility */
  ariaLabel?: string;
  /** Whether input is required */
  required?: boolean;
  /** Whether to auto-focus */
  autoFocus?: boolean;
  /** Input type for input variant */
  type?: 'text' | 'email' | 'password' | 'search';
}

/**
 * State for TextInput component
 */
interface ITextInputState {
  isFocused: boolean;
  characterCount: number;
}

/**
 * TextInput class component with enterprise patterns
 */
class TextInput extends PureComponent<ITextInputProps, ITextInputState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ITextInputProps> = {
    name: 'text',
    minHeight: '120px',
    maxLength: 999,
    minLength: 1,
    placeholder: "What's on your mind?",
    disabled: false,
    variant: 'textarea',
    showCharacterCount: false,
    hasError: false,
    required: false,
    autoFocus: false,
    type: 'text',
    testId: 'text-input'
  };

  /**
   * Constructor with proper initialization
   * @param {ITextInputProps} props - Component props
   */
  constructor(props: ITextInputProps) {
    super(props);

    this.state = {
      isFocused: false,
      characterCount: props.value?.length || 0
    };

    // Explicit method binding for enterprise patterns
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleFocus = this.handleFocus.bind(this);
    this.handleBlur = this.handleBlur.bind(this);
  }

  /**
   * Update character count when value changes
   * @param {ITextInputProps} prevProps - Previous props
   */
  componentDidUpdate(prevProps: ITextInputProps): void {
    if (prevProps.value !== this.props.value) {
      this.setState({
        characterCount: this.props.value?.length || 0
      });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme, handleChange } = this.props;

    if (!theme) {
      throw new Error('TextInput: theme prop is required for enterprise consistency');
    }

    if (!handleChange || typeof handleChange !== 'function') {
      throw new Error('TextInput: handleChange prop is required and must be a function');
    }
  }

  /**
   * Creates styles for the component based on props and state
   * @returns {Object} Style object for component elements
   */
  private createStyles = () => {
    const { theme, variant, minHeight, hasError, disabled } = this.props;
    const { isFocused } = this.state;

    // Base container styles
    const containerStyles = css`
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
    `;

    // Input/textarea styles
    const inputStyles = css`
      width: 100%;
      outline: none;
      box-sizing: border-box;
      border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.light};
      border-radius: ${theme.radius.md};
      padding: ${theme.spacing.sm};
      background-color: theme.colors.background.primary;
      color: theme.colors.text.primary;
      font-size: ${theme.typography.fontSize.base};
      font-family: ${theme.typography.fontFamily.primary};
      transition: all 0.2s ease;
      resize: vertical;
      
      ${variant === 'textarea' && `min-height: ${minHeight};`}
      ${variant === 'title' && `
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.semibold};
        min-height: ${minHeight};
      `}
      
      &::placeholder {
        color: ${theme.colors.text.secondary};
        opacity: 0.7;
      }
      
      &:focus {
        border-color: ${hasError ? theme.colors.semantic.error : theme.colors.brand[500]};
        outline-offset: 2px;
        background-color: ${hasError ? theme.colors.background.secondary : theme.colors.background.primary};
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.secondary};
      }
    `;

    // Character count styles
    const characterCountStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      text-align: right;
      margin-top: ${theme.spacing.xs};
      opacity: 0.8;
    `;

    // Error message styles
    const errorStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.semantic.error};
      margin-top: ${theme.spacing.xs};
      font-weight: ${theme.typography.fontWeight.medium};
    `;

    return {
      container: containerStyles,
      input: inputStyles,
      characterCount: characterCountStyles,
      error: errorStyles
    };
  };

  /**
   * Handles input changes with validation
   * @param {ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} event - Input change event
   */
  private handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const newValue = event.target.value;
    const { handleChange, maxLength } = this.props;

    // Enforce max length if specified
    const truncatedValue = maxLength && newValue.length > maxLength 
      ? newValue.substring(0, maxLength) 
      : newValue;

    this.setState({
      characterCount: truncatedValue.length
    });

    handleChange(truncatedValue);
  };

  /**
   * Handles input focus
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handles input blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Renders character count if enabled
   * @returns {ReactNode | null} Character count component
   */
  private renderCharacterCount = (): ReactNode | null => {
    const { showCharacterCount, maxLength } = this.props;
    const { characterCount } = this.state;

    if (!showCharacterCount || !maxLength) {
      return null;
    }

    const styles = this.createStyles();

    return (
      <div className={styles.characterCount}>
        {characterCount}/{maxLength}
      </div>
    );
  };

  /**
   * Renders error message if present
   * @returns {ReactNode | null} Error message component
   */
  private renderErrorMessage = (): ReactNode | null => {
    const { hasError, errorMessage } = this.props;

    if (!hasError || !errorMessage) {
      return null;
    }

    const styles = this.createStyles();

    return (
      <div className={styles.error} role="alert">
        {errorMessage}
      </div>
    );
  };

  /**
   * Renders the input element based on variant
   * @returns {ReactNode} Input element
   */
  private renderInput = (): ReactNode => {
    const {
      name,
      value,
      placeholder,
      disabled,
      variant,
      testId,
      ariaLabel,
      required,
      autoFocus,
      type
    } = this.props;

    const styles = this.createStyles();
    const commonProps = {
      name,
      value,
      placeholder,
      disabled,
      onChange: this.handleInputChange,
      onFocus: this.handleFocus,
      onBlur: this.handleBlur,
      className: styles.input,
      'data-testid': testId,
      'aria-label': ariaLabel,
      'aria-invalid': this.props.hasError,
      'aria-describedby': this.props.hasError ? `${testId}-error` : undefined,
      required,
      autoFocus
    };

    if (variant === 'textarea') {
      return (
        <textarea
          {...commonProps}
          maxLength={this.props.maxLength}
          minLength={this.props.minLength}
        />
      );
    }

    return (
      <input
        {...commonProps}
        type={type}
        maxLength={this.props.maxLength}
        minLength={this.props.minLength}
      />
    );
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    // Validate props
    this.validateProps();

    const { className } = this.props;
    const styles = this.createStyles();

    return (
      <div 
        className={cx(styles.container, className)}
        data-component="text-input"
      >
        {this.renderInput()}
        {this.renderCharacterCount()}
        {this.renderErrorMessage()}
      </div>
    );
  }
}

export default TextInput;
export type { ITextInputProps };
