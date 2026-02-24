/**
 * TitleInput Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for title input that follows enterprise patterns:
 * - React.PureComponent for performance optimization
 * - Direct theme token access (zero utility function overhead)
 * - Comprehensive prop interface with full TypeScript support
 * - Accessibility features with ARIA support
 * - Title-specific styling with larger font size
 * - Character counting and length validation
 * - Error states and validation support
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
 * Props for TitleInput component
 */
export interface ITitleInputProps {
  /** Current input value */
  value: string;
  /** Input name/identifier */
  name?: string;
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
  /** Input type */
  type?: 'text' | 'search';
}

/**
 * State for TitleInput component
 */
interface ITitleInputState {
  isFocused: boolean;
  characterCount: number;
}

/**
 * TitleInput class component with enterprise patterns
 */
class TitleInput extends PureComponent<ITitleInputProps, ITitleInputState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ITitleInputProps> = {
    name: 'title',
    maxLength: 100,
    minLength: 1,
    placeholder: 'Add a title...',
    disabled: false,
    showCharacterCount: true,
    hasError: false,
    required: true,
    autoFocus: false,
    type: 'text',
    testId: 'title-input'
  };

  /**
   * Constructor with proper initialization
   * @param {ITitleInputProps} props - Component props
   */
  constructor(props: ITitleInputProps) {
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
   * @param {ITitleInputProps} prevProps - Previous props
   */
  componentDidUpdate(prevProps: ITitleInputProps): void {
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
      throw new Error('TitleInput: theme prop is required for enterprise consistency');
    }

    if (!handleChange || typeof handleChange !== 'function') {
      throw new Error('TitleInput: handleChange prop is required and must be a function');
    }
  }

  /**
   * Creates styles for the component based on props and state
   * @returns {Object} Style object for component elements
   */
  private createStyles = () => {
    const { theme, hasError, disabled } = this.props;
    const { isFocused } = this.state;

    // Container styles
    const containerStyles = css`
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
    `;

    // Input wrapper styles
    const wrapperStyles = css`
      position: relative;
      width: 100%;
    `;

    // Title input styles
    const inputStyles = css`
      width: 100%;
      outline: none;
      box-sizing: border-box;
      border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.light};
      border-radius: ${theme.radius.md};
      padding: ${theme.spacing.md} ${theme.spacing.sm};
      background-color: theme.colors.background.primary;
      color: theme.colors.text.primary;
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      font-family: ${theme.typography.fontFamily.sans[0]};
      transition: all 0.2s ease;
      line-height: 1.3;
      
      &::placeholder {
        color: ${theme.colors.text.secondary};
        opacity: 0.7;
        font-weight: ${theme.typography.fontWeight.normal};
      }
      
      &:focus {
        border-color: ${hasError ? theme.colors.semantic.error : theme.colors.brand[500]};
        outline-offset: 2px;
        background-color: ${hasError ? theme.colors.background.secondary : theme.colors.background.primary};
        box-shadow: 0 0 0 3px ${hasError ? 'rgba(220, 38, 38, 0.1)' : 'rgba(59, 130, 246, 0.1)'};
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
      position: absolute;
      bottom: ${theme.spacing.xs};
      right: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      opacity: 0.8;
      font-weight: ${theme.typography.fontWeight.medium};
      background-color: ${theme.colors.background.primary};
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
      pointer-events: none;
    `;

    // Error message styles
    const errorStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.semantic.error};
      margin-top: ${theme.spacing.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
    `;

    return {
      container: containerStyles,
      wrapper: wrapperStyles,
      input: inputStyles,
      characterCount: characterCountStyles,
      error: errorStyles
    };
  };

  /**
   * Handles input changes with validation
   * @param {ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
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
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    // Validate props
    this.validateProps();

    const {
      name,
      value,
      placeholder,
      disabled,
      className,
      testId,
      ariaLabel,
      required,
      autoFocus,
      type
    } = this.props;

    const styles = this.createStyles();

    return (
      <div
        className={cx(styles.container, className)}
        data-component="title-input"
      >
        <div className={styles.wrapper}>
          <input
            name={name}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            onChange={this.handleInputChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            className={styles.input}
            maxLength={this.props.maxLength}
            minLength={this.props.minLength}
            data-testid={testId}
            aria-label={ariaLabel}
            aria-invalid={this.props.hasError}
            aria-describedby={this.props.hasError ? `${testId}-error` : undefined}
            required={required}
            autoFocus={autoFocus}
            type={type}
          />
          {this.renderCharacterCount()}
        </div>
        {this.renderErrorMessage()}
      </div>
    );
  }
}

export default TitleInput;
