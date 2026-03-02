/**
 * CheckboxGroup Molecule - Multiple checkboxes with group validation
 *
 * Composes multiple checkbox atoms with group-level validation,
 * accessibility features, and consistent layout options.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode, ChangeEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import FormGroup from '../../atoms/form/FormGroup';
import FormError from '../../atoms/form/FormError';
import FormHelp from '../../atoms/form/FormHelp';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Checkbox option interface
 */
export interface ICheckboxOption {
  /** Option value */
  value: string | number;

  /** Option label */
  label: string;

  /** Option description */
  description?: string;

  /** Whether option is disabled */
  disabled?: boolean;

  /** Whether option is checked by default */
  defaultChecked?: boolean;

  /** Custom checkbox element */
  customCheckbox?: ReactNode;
}

/**
 * Checkbox group props interface
 */
export interface ICheckboxGroupProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Array of checkbox options */
  options: ICheckboxOption[];

  /** Selected values */
  value?: (string | number)[];

  /** Default selected values */
  defaultValue?: (string | number)[];

  /** Layout orientation */
  layout?: 'vertical' | 'horizontal' | 'grid';

  /** Component size */
  size?: ComponentSize;

  /** Spacing between items */
  spacing?: 'tight' | 'normal' | 'loose';

  /** Maximum number of selections allowed */
  maxSelections?: number;

  /** Minimum number of selections required */
  minSelections?: number;

  /** Input name for form integration */
  name?: string;

  /** Disabled state */
  disabled?: boolean;

  /** Required state */
  required?: boolean;

  /** Error message */
  error?: string | null;

  /** Help text */
  helpText?: string;

  /** Label text */
  label?: string;

  /** Change handler */
  onChange?: (values: (string | number)[], selectedOptions: ICheckboxOption[]) => void;

  /** Validation handler */
  onValidate?: (values: (string | number)[], options: ICheckboxOption[]) => { isValid: boolean; error?: string };

  /** Validation change handler */
  onValidationChange?: (isValid: boolean, error?: string) => void;

  /** Enable validation */
  enableValidation?: boolean;

  /** Custom validation function */
  customValidation?: (values: (string | number)[]) => { isValid: boolean; error?: string };

  /** Render custom option */
  renderOption?: (option: ICheckboxOption, checked: boolean, index: number) => ReactNode;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Checkbox group state interface
 */
export interface ICheckboxGroupState {
  /** Selected values */
  selectedValues: (string | number)[];

  /** Whether field is touched */
  touched: boolean;

  /** Validation error */
  validationError: string | null;
}

/**
 * Checkbox Group Component - Molecule for grouped checkbox controls
 */
class CheckboxGroup extends PureComponent<ICheckboxGroupProps, ICheckboxGroupState> {
  constructor(props: ICheckboxGroupProps) {
    super(props);

    this.state = {
      selectedValues: props.value || props.defaultValue || [],
      touched: false,
      validationError: null
    };
  }

  componentDidUpdate(prevProps: ICheckboxGroupProps) {
    // Update selected values if prop value changes
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.setState({ selectedValues: this.props.value }, () => {
        this.validateSelection();
      });
    }
  }

  /**
   * Handle checkbox change
   */
  private handleCheckboxChange = (optionValue: string | number, checked: boolean) => {
    const { maxSelections, onChange } = this.props;
    const { selectedValues } = this.state;

    let newValues: (string | number)[];

    if (checked) {
      // Prevent exceeding max selections
      if (maxSelections && selectedValues.length >= maxSelections) {
        return;
      }
      newValues = [...selectedValues, optionValue];
    } else {
      newValues = selectedValues.filter(value => value !== optionValue);
    }

    this.setState({
      selectedValues: newValues,
      touched: true
    }, () => {
      this.validateSelection();
    });

    // Call onChange prop
    if (onChange) {
      const selectedOptions = this.getSelectedOptions(newValues);
      onChange(newValues, selectedOptions);
    }
  };

  /**
   * Validate current selection
   */
  private validateSelection = () => {
    const { required, minSelections, maxSelections, onValidate } = this.props;
    const { selectedValues, touched } = this.state;

    if (!touched) return;

    let error: string | null = null;

    // Required validation
    if (required && selectedValues.length === 0) {
      error = 'At least one option must be selected';
    }

    // Minimum selections validation
    if (minSelections && selectedValues.length < minSelections) {
      error = `At least ${minSelections} option${minSelections === 1 ? '' : 's'} must be selected`;
    }

    // Maximum selections validation
    if (maxSelections && selectedValues.length > maxSelections) {
      error = `No more than ${maxSelections} option${maxSelections === 1 ? '' : 's'} can be selected`;
    }

    // Custom validation
    if (onValidate && !error) {
      const validationResult = onValidate(selectedValues, this.props.options);
      error = validationResult.error || null;
    }

    this.setState({ validationError: error });
  };

  /**
   * Get selected option objects
   */
  private getSelectedOptions = (values: (string | number)[]): ICheckboxOption[] => {
    return this.props.options.filter(option => values.includes(option.value));
  };

  /**
   * Check if option is selected
   */
  private isOptionSelected = (optionValue: string | number): boolean => {
    return this.state.selectedValues.includes(optionValue);
  };

  /**
   * Create checkbox styles
   */
  private createCheckboxStyles = (): string => {
    const { theme, size = 'md', disabled } = this.props;

    return css`
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      opacity: ${disabled ? 0.6 : 1};

      /* Size variations */
      ${size === 'sm' && css`
        gap: 0.375rem;
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${size === 'lg' && css`
        gap: 0.625rem;
        font-size: ${theme.typography.fontSize.lg};
      `}

      ${size === 'xl' && css`
        gap: 0.75rem;
        font-size: ${theme.typography.fontSize.xl};
      `}

      .checkbox-input {
        width: 1rem;
        height: 1rem;
        margin: 0;
        accent-color: ${theme.colors.brand[500]};

        ${disabled && css`
          cursor: not-allowed;
        `}

        /* Size variations */
        ${size === 'sm' && css`
          width: 0.875rem;
          height: 0.875rem;
        `}

        ${size === 'lg' && css`
          width: 1.125rem;
          height: 1.125rem;
        `}

        ${size === 'xl' && css`
          width: 1.25rem;
          height: 1.25rem;
        `}
      }

      .checkbox-label {
        cursor: inherit;
        user-select: none;
        display: flex;
        flex-direction: column;
        gap: 0.125rem;

        .checkbox-title {
          font-weight: 500;
          color: ${theme.colors.text};
        }

        .checkbox-description {
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.text.secondary};
          margin-top: 0.125rem;
        }
      }

      /* Hover effects */
      &:hover:not(.disabled) {
        .checkbox-label .checkbox-title {
          color: ${theme.colors.brand[500]};
          border-color: ${theme.colors.brand[500]};
        }
      }

      /* Focus styles */
      &:focus-within {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
        border-radius: ${theme.radius.sm};
      }
    `;
  };

  /**
   * Render checkbox option
   */
  private renderCheckboxOption = (option: ICheckboxOption, index: number): ReactNode => {
    const { name, disabled, size = 'md' } = this.props;
    const isChecked = this.isOptionSelected(option.value);
    const isDisabled = disabled || option.disabled;
    const optionId = `${name}-${option.value}-${index}`;

    if (this.props.renderOption) {
      return this.props.renderOption(option, isChecked, index);
    }

    return (
      <label
        htmlFor={optionId}
        className={cx('checkbox-option', this.createCheckboxStyles(), {
          'disabled': isDisabled
        })}
        style={{ cursor: isDisabled ? 'not-allowed' : 'pointer' }}
      >
        <input
          id={optionId}
          name={name}
          type="checkbox"
          value={option.value}
          checked={isChecked}
          disabled={isDisabled}
          className="checkbox-input"
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            this.handleCheckboxChange(option.value, e.target.checked)
          }
        />

        <Container variant="default" className="checkbox-label">
          <Text variant="body2" className="checkbox-title">{option.label}</Text>
          {option.description && (
            <Text variant="caption" className="checkbox-description">{option.description}</Text>
          )}
        </Container>

        {option.customCheckbox}
      </label>
    );
  };

  public override render(): ReactNode {
    const {
      label,
      options,
      layout = 'vertical',
      spacing = 'normal',
      disabled,
      error,
      helpText,
      className = '',
      testId
    } = this.props;

    const { validationError } = this.state;
    const displayError = error || validationError;

    return (
      <div
        className={cx('checkbox-group', className)}
        data-testid={testId}
        role="group"
        aria-labelledby={label ? `${this.props.name}-label` : undefined}
      >
        <FormGroup
          layout={layout}
          disabled={disabled}
          theme={this.props.theme}
        >
          {label && (
            <Container variant="default"
              id={`${this.props.name}-label`}
              className="checkbox-group-label"
              style={{
                fontWeight: 600,
                marginBottom: '0.5rem',
                color: this.props.theme.colors.text.primary
              }}
            >
              <Text variant="body2">{label}</Text>
              {this.props.required && (
                <Text variant="body2"
                  style={{
                    color: '#ef4444',
                    marginLeft: '0.25rem'
                  }}
                >
                  *
                </Text>
              )}
            </Container>
          )}

          {options.map((option, index) => this.renderCheckboxOption(option, index))}

          {displayError && (
            <FormError theme={this.props.theme}>
              {displayError}
            </FormError>
          )}

          {helpText && !displayError && (
            <FormHelp theme={this.props.theme}>
              {helpText}
            </FormHelp>
          )}
        </FormGroup>
      </div>
    );
  }
}

export default CheckboxGroup;
