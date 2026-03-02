/**
 * RadioGroup Molecule - Radio buttons with accessibility and validation
 *
 * Composes radio button atoms with group-level validation,
 * proper accessibility features, and keyboard navigation support.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode, ChangeEvent, KeyboardEvent } from 'react';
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
 * Radio option interface
 */
export interface IRadioOption {
  /** Option value */
  value: string | number;

  /** Option label */
  label: string;

  /** Option description */
  description?: string;

  /** Whether option is disabled */
  disabled?: boolean;

  /** Custom radio element */
  customRadio?: ReactNode;
}

/**
 * Radio group props interface
 */
export interface IRadioGroupProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Field name for the group */
  name: string;

  /** Group label */
  label?: string;

  /** Available radio options */
  options: IRadioOption[];

  /** Selected value */
  value?: string | number;

  /** Default selected value */
  defaultValue?: string | number;

  /** Layout direction */
  layout?: 'vertical' | 'horizontal' | 'grid';

  /** Component size */
  size?: ComponentSize;

  /** Whether group is disabled */
  disabled?: boolean;

  /** Whether group is required */
  required?: boolean;

  /** Error message */
  error?: string;

  /** Help text */
  helpText?: string;

  /** Custom option renderer */
  renderOption?: (option: IRadioOption, isSelected: boolean, index: number) => ReactNode;

  /** Change handler */
  onChange?: (value: string | number, selectedOption: IRadioOption) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Radio group state interface
 */
export interface IRadioGroupState {
  /** Selected value */
  selectedValue: string | number;

  /** Whether field is touched */
  touched: boolean;

  /** Focused option index */
  focusedIndex: number;
}

/**
 * Radio Group Component - Molecule for grouped radio controls
 */
class RadioGroup extends PureComponent<IRadioGroupProps, IRadioGroupState> {
  private radioRefs: React.RefObject<HTMLInputElement | null>[] = [];

  constructor(props: IRadioGroupProps) {
    super(props);

    // Initialize refs for keyboard navigation
    this.radioRefs = props.options.map(() => React.createRef<HTMLInputElement>());

    this.state = {
      selectedValue: props.value || props.defaultValue || '',
      touched: false,
      focusedIndex: -1
    };
  }

  componentDidUpdate(prevProps: IRadioGroupProps) {
    // Update selected value if prop value changes
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.setState({ selectedValue: this.props.value });
    }

    // Update refs if options change
    if (prevProps.options !== this.props.options) {
      this.radioRefs = this.props.options.map(() => React.createRef<HTMLInputElement>());
    }
  }

  /**
   * Handle radio change
   */
  private handleRadioChange = (optionValue: string | number) => {
    const { onChange } = this.props;

    this.setState({
      selectedValue: optionValue,
      touched: true
    });

    // Call onChange prop
    if (onChange) {
      const selectedOption = this.props.options.find(option => option.value === optionValue);
      if (selectedOption) {
        onChange(optionValue, selectedOption);
      }
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: KeyboardEvent, currentIndex: number) => {
    const { options, disabled } = this.props;

    if (disabled) return;

    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault();
        this.moveFocus(currentIndex, -1);
        break;
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault();
        this.moveFocus(currentIndex, 1);
        break;
      case 'Home':
        event.preventDefault();
        this.focusOption(0);
        break;
      case 'End':
        event.preventDefault();
        this.focusOption(options.length - 1);
        break;
    }
  };

  /**
   * Move focus to adjacent option
   */
  private moveFocus = (currentIndex: number, direction: number) => {
    const { options } = this.props;
    let newIndex = currentIndex + direction;

    // Wrap around
    if (newIndex < 0) {
      newIndex = options.length - 1;
    } else if (newIndex >= options.length) {
      newIndex = 0;
    }

    // Skip disabled options
    let attempts = 0;
    while (options[newIndex]?.disabled && attempts < options.length) {
      newIndex = newIndex + direction;
      if (newIndex < 0) {
        newIndex = options.length - 1;
      } else if (newIndex >= options.length) {
        newIndex = 0;
      }
      attempts++;
    }

    if (!options[newIndex]?.disabled) {
      this.focusOption(newIndex);
    }
  };

  /**
   * Focus specific option
   */
  private focusOption = (index: number) => {
    const radioRef = this.radioRefs[index];
    if (radioRef?.current) {
      radioRef.current.focus();
      this.setState({ focusedIndex: index });
    }
  };

  /**
   * Create radio styles
   */
  private createRadioStyles = (): string => {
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

      .radio-input {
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

      .radio-label {
        cursor: inherit;
        user-select: none;
        display: flex;
        flex-direction: column;
        gap: 0.125rem;

        .radio-title {
          font-weight: 500;
          color: ${theme.colors.text};
        }

        .radio-description {
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.text.secondary};
          margin-top: 0.125rem;
        }
      }

      /* Hover effects */
      &:hover:not(.disabled) {
        .radio-label .radio-title {
          color: ${theme.colors.brand[500]};
        }
      }

      /* Focus styles */
      &:focus-within {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
        border-radius: ${theme.radius.sm};
      }

      /* Selected state */
      &.selected {
        .radio-label .radio-title {
          color: ${theme.colors.brand[500]};
          border-color: ${theme.colors.brand[500]};
          font-weight: 600;
        }
      }
    `;
  };

  /**
   * Render radio option
   */
  private renderRadioOption = (option: IRadioOption, index: number): ReactNode => {
    const { name, disabled, value } = this.props;
    const isSelected = this.state.selectedValue === option.value;
    const isDisabled = disabled || option.disabled;
    const optionId = `${name}-${option.value}-${index}`;

    if (this.props.renderOption) {
      return this.props.renderOption(option, isSelected, index);
    }

    return (
      <label
        htmlFor={optionId}
        className={cx('radio-option', this.createRadioStyles(), {
          'selected': isSelected,
          'disabled': isDisabled
        })}
        style={{ cursor: isDisabled ? 'not-allowed' : 'pointer' }}
      >
        <input
          ref={this.radioRefs[index]}
          id={optionId}
          name={name}
          type="radio"
          value={option.value}
          checked={isSelected}
          disabled={isDisabled}
          className="radio-input"
          onChange={() => this.handleRadioChange(option.value)}
          onKeyDown={(e) => this.handleKeyDown(e, index)}
        />

        <div className="radio-label">
          <Text variant="body2" className="radio-title">{option.label}</Text>
          {option.description && (
            <Text variant="body2" className="radio-description">{option.description}</Text>
          )}
        </div>

        {option.customRadio}
      </label>
    );
  };

  public override render(): ReactNode {
    const {
      label,
      options,
      layout = 'vertical',
      disabled,
      required,
      error,
      helpText,
      className = '',
      testId
    } = this.props;

    const { touched } = this.state;
    const displayError = error;

    return (
      <div
        className={cx('radio-group', className)}
        data-testid={testId}
        role="radiogroup"
        aria-labelledby={label ? `${this.props.name}-label` : undefined}
        aria-required={required}
      >
        <Container
          variant="default"
          className="radio-group-container"
        >
          <FormGroup
            layout={layout}
            disabled={disabled}
            theme={this.props.theme}
          >
            {label && (
              <Container
                variant="default"
                id={`${this.props.name}-label`}
                className="radio-group-label"
                style={{
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                  color: this.props.theme.colors.text.primary
                }}
              >
                <Text variant="body2">{label}</Text>
                {required && (
                  <Text
                    variant="body2"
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

            {options.map((option, index) => this.renderRadioOption(option, index))}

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
        </Container>
      </div>
    );
  }
}

export default RadioGroup;
