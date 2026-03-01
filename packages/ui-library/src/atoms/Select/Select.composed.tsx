/**
 * Composed Select Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Container, Button, Text)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent, FocusEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Button from '../Button';
import Container from '../Container/Container';
import {
  createComposedSelectContainerStyles,
  createComposedSelectDropdownStyles,
  createComposedSelectOptionStyles,
  createComposedSelectTriggerStyles,
  createComposedSelectValueStyles,
  createComposedSelectArrowStyles,
  createComposedSelectHelperTextStyles
} from './Select.composed.styles';

/**
 * Select option interface
 */
export interface ISelectOption {
  /** Option value */
  value: string;
  /** Option label */
  label: string;
  /** Whether option is disabled */
  disabled?: boolean;
}

/**
 * Composed Select component props interface
 */
export interface IComposedSelectProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Selected value */
  value?: string;

  /** Default selected value */
  defaultValue?: string;

  /** Available options */
  options: ISelectOption[];

  /** Placeholder text */
  placeholder?: string;

  /** Component size */
  size?: ComponentSize;

  /** Whether select is disabled */
  disabled?: boolean;

  /** Whether select is required */
  required?: boolean;

  /** Whether select has error */
  error?: boolean;

  /** Helper text */
  helperText?: string;

  /** Value change handler (enhanced) */
  onValueChange?: (value: string, selected: boolean) => void;

  /** Change handler */
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLSelectElement>) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLSelectElement>) => void;

  /** Additional select attributes */
  selectProps?: React.SelectHTMLAttributes<HTMLSelectElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed Select Component State
 */
interface IComposedSelectState {
  /** Current value */
  value: string;

  /** Whether select is focused */
  focused: boolean;

  /** Whether select has been touched */
  touched: boolean;

  /** Whether dropdown is open */
  isOpen: boolean;
}

/**
 * Composed Select Component - Forward Ref Wrapper
 */
const ComposedSelect = forwardRef<HTMLDivElement, IComposedSelectProps>(
  (props, ref) => {
    return <ComposedSelectComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed Select Component Class
 * 
 * Demonstrates atomic composition by using Container, Button, and Text atoms
 * instead of implementing everything in one large component.
 */
class ComposedSelectComponent extends PureComponent<IComposedSelectProps, IComposedSelectState> {
  static displayName = 'ComposedSelect';

  static defaultProps: Partial<IComposedSelectProps> = {
    options: [],
    size: 'md',
    disabled: false,
    required: false,
    error: false,
    className: '',
    testId: 'composed-select'
  };

  private selectRef = React.createRef<HTMLSelectElement>();

  constructor(props: IComposedSelectProps) {
    super(props);

    this.state = {
      value: props.value || props.defaultValue || '',
      focused: false,
      touched: false,
      isOpen: false
    };
  }

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): string => {
    const { theme, size = 'md', error = false, disabled = false } = this.props;
    const { isOpen } = this.state;

    return css`
      position: relative;
      display: inline-block;
      width: 100%;
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};
    `;
  };


  /**
   * Get dropdown container styles
   */
  private getDropdownStyles = (): string => {
    const { theme } = this.props;

    return css`
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      z-index: 1000;
      background-color: ${theme.colors?.background?.primary || '#ffffff'};
      border: 1px solid ${theme.colors?.border?.light || '#e0e0e0'};
      border-radius: ${theme.radius?.md || '6px'};
      box-shadow: ${theme.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      max-height: 200px;
      overflow-y: auto;
    `;
  };

  /**
   * Get option styles
   */
  private getOptionStyles = (disabled: boolean = false): string => {
    const { theme } = this.props;

    return css`
      padding: 8px 12px;
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      background-color: ${disabled ? theme.colors?.background?.secondary || '#f8f9fa' : 'transparent'};
      color: ${disabled ? theme.colors?.text?.secondary || '#666666' : theme.colors?.text?.primary || '#333333'};
      border-bottom: 1px solid ${theme.colors?.border?.light || '#e0e0e0'};

      &:hover {
        background-color: ${disabled ? 'transparent' : theme.colors?.background?.secondary || '#f8f9fa'};
      }

      &:selected {
        background-color: '#007bff';
        color: '#ffffff';
      }
    `;
  };

  /**
   * Get helper text styles
   */
  private getHelperTextStyles = (): string => {
    const { theme, error = false } = this.props;

    return css`
      margin-top: 4px;
      font-size: '12px';
      color: ${error ? '#dc3545' : theme.colors?.text?.secondary || '#666666'};
    `;
  };

  /**
   * Handle dropdown toggle
   */
  private handleDropdownToggle = (): void => {
    this.setState(prevState => ({ isOpen: !prevState.isOpen }));
    this.selectRef.current?.focus();
  };

  /**
   * Handle option click
   */
  private handleOptionClick = (option: ISelectOption): React.MouseEventHandler => {
    return (event: React.MouseEvent) => {
      if (option.disabled) {
        return;
      }

      this.setState({ value: option.value, isOpen: false });
      this.props.onValueChange?.(option.value, true);
      this.props.onChange?.(event as any);
    };
  };

  /**
   * Handle value change
   */
  private handleChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    const value = event.target.value;
    this.setState({ value, touched: true });
    this.props.onChange?.(event);
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: FocusEvent<HTMLSelectElement>): void => {
    this.setState({ focused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: FocusEvent<HTMLSelectElement>): void => {
    this.setState({ focused: false, isOpen: false });
    this.props.onBlur?.(event);
  };

  /**
   * Get current value
   */
  private getValue = (): string => {
    return this.props.value !== undefined ? this.props.value : this.state.value;
  };

  /**
   * Render option
   */
  private renderOption = (option: ISelectOption): ReactNode => {
    const { theme } = this.props;
    const value = this.getValue();
    const isSelected = value === option.value;

    return (
      <div
        key={option.value}
        className={createComposedSelectOptionStyles(theme, option.disabled, isSelected)}
        onClick={this.handleOptionClick(option)}
        role="option"
        aria-disabled={option.disabled}
        aria-selected={isSelected}
      >
        {option.label}
      </div>
    );
  };

  /**
   * Render dropdown
   */
  private renderDropdown = (): ReactNode => {
    const { options, theme } = this.props;
    const { isOpen } = this.state;

    if (!isOpen || options.length === 0) {
      return null;
    }

    return (
      <div
        className={createComposedSelectDropdownStyles(theme, isOpen)}
        role="listbox"
      >
        {options.map(option => this.renderOption(option))}
      </div>
    );
  };

  /**
   * Render component
   */
  public render(): ReactNode {
    const {
      options,
      placeholder,
      size = 'md',
      disabled = false,
      required = false,
      error = false,
      helperText,
      className = '',
      testId = 'composed-select',
      selectProps = {},
      forwardedRef,
      theme
    } = this.props;

    const value = this.getValue();
    const { isOpen } = this.state;

    return (
      <Container
        ref={forwardedRef as any}
        className={cx('composed-select', className, createComposedSelectContainerStyles(theme, size, disabled, error, isOpen))}
        testId={testId}
      >
        {/* Hidden native select for accessibility */}
        <select
          ref={this.selectRef}
          value={value}
          disabled={disabled}
          required={required}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          aria-label={placeholder}
          aria-invalid={error}
          style={{
            position: 'absolute',
            opacity: 0,
            height: 0,
            width: 0,
            pointerEvents: 'none'
          }}
          {...selectProps}
        >
          {/* Placeholder option */}
          {!value && placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {/* Actual options */}
          {options.map(option => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        {/* Custom dropdown trigger */}
        <div
          onClick={this.handleDropdownToggle}
          className={createComposedSelectTriggerStyles(theme, disabled, error)}
        >
          {/* Selected value or placeholder */}
          <span className={createComposedSelectValueStyles(theme)}>
            {value || placeholder}
          </span>

          {/* Dropdown arrow */}
          <span className={createComposedSelectArrowStyles(theme, isOpen)} />
        </div>

        {/* Custom dropdown */}
        {this.renderDropdown()}

        {/* Helper text */}
        {helperText && (
          <div className={createComposedSelectHelperTextStyles(theme, error)}>
            {helperText}
          </div>
        )}
      </Container>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedSelect.displayName = 'ComposedSelect';

export default ComposedSelect;
export { ComposedSelectComponent as Select };
