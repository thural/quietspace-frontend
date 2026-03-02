import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';
import FormFieldGroup from '../FormFieldGroup';
import type { IFormFieldGroupProps } from '../FormFieldGroup/interfaces/IFormFieldGroup';
// Import atoms for atomic composition
import Button from '../../../atoms/Button';
import Text from '../../../atoms/Text';
import Container from '../../../atoms/Container';

/**
 * Checkbox option interface
 */
export interface ICheckboxOption {
  /** Option value */
  value: string | number | boolean;
  /** Option label */
  label: string;
  /** Whether option is disabled */
  disabled?: boolean;
  /** Whether option is checked */
  checked?: boolean;
  /** Custom option data */
  data?: any;
  /** Option description */
  description?: string;
}

/**
 * Checkbox group validation rule interface
 */
export interface ICheckboxGroupValidationRule {
  /** Rule type */
  type: 'required' | 'minSelected' | 'maxSelected' | 'custom';
  /** Rule value (for minSelected, maxSelected) */
  value?: number;
  /** Custom validation function */
  validator?: (selectedValues: any[]) => string | null;
  /** Error message for this rule */
  message: string;
}

/**
 * Interface for CheckboxGroup component props
 */
export interface ICheckboxGroupProps {
  /** Selected value(s) */
  value?: string | number | boolean | string[] | number[] | boolean[];
  /** Available options */
  options: ICheckboxOption[];
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: string | number | boolean | string[] | number[] | boolean[]) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Group label */
  label?: string;
  /** Group description */
  description?: string;
  /** Whether group is disabled */
  disabled?: boolean;
  /** Whether group is required */
  required?: boolean;
  /** Whether group is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Whether checkboxes are arranged horizontally */
  horizontal?: boolean;
  /** Whether to support multiple selection */
  multiple?: boolean;
  /** Whether to show select all checkbox */
  selectAll?: boolean;
  /** Select all checkbox label */
  selectAllLabel?: string;
  /** Maximum number of selected items */
  maxSelected?: number;
  /** Minimum number of selected items */
  minSelected?: number;
  /** Validation rules */
  validationRules?: ICheckboxGroupValidationRule[];
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Custom validation function */
  customValidator?: (selectedValues: any[]) => string | null;
  /** Checkbox size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Group name */
  name?: string;
  /** Group ID */
  id?: string;
  /** Custom checkbox renderer */
  checkboxRenderer?: (option: ICheckboxOption, isChecked: boolean, onChange: (checked: boolean) => void) => ReactNode;
  /** Custom group renderer */
  groupRenderer?: (options: ICheckboxOption[], selectedValues: any[], onChange: (values: any[]) => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for CheckboxGroup component state
 */
export interface ICheckboxGroupState {
  isFocused: boolean;
  isHovered: boolean;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * CheckboxGroup - Multiple checkboxes with group validation
 * 
 * This molecule component combines multiple checkboxes with group-level validation,
 * accessibility support, and comprehensive state management.
 */
class CheckboxGroup extends PureComponent<ICheckboxGroupProps, ICheckboxGroupState> {
  private groupRef = React.createRef<HTMLDivElement>();
  private validationTimeout: NodeJS.Timeout | null = null;

  constructor(props: ICheckboxGroupProps) {
    super(props);
    this.state = {
      isFocused: false,
      isHovered: false,
      validationError: null,
      isValid: true,
      hasBeenValidated: false
    };
  }

  /**
   * Get selected values from props
   */
  private getSelectedValues = (): any[] => {
    const { value, options } = this.props;

    if (value === undefined) return [];

    if (Array.isArray(value)) {
      return value;
    }

    // Handle single value case
    return [value];
  };

  /**
   * Check if option is selected
   */
  private isOptionSelected = (option: ICheckboxOption): boolean => {
    const selectedValues = this.getSelectedValues();
    return selectedValues.includes(option.value);
  };

  /**
   * Validate checkbox group
   */
  private validateCheckboxGroup = async (trigger: 'change' | 'blur' | 'mount'): Promise<string | null> => {
    const { validationRules = [], customValidator, validateOnChange = true, validateOnBlur = true } = this.props;

    // Skip validation if conditions don't match
    if ((trigger === 'change' && !validateOnChange) || (trigger === 'blur' && !validateOnBlur)) {
      return null;
    }

    const selectedValues = this.getSelectedValues();

    try {
      // Check built-in validation rules
      for (const rule of validationRules) {
        const error = await this.validateRule(selectedValues, rule);
        if (error) {
          this.setState({
            validationError: error,
            isValid: false,
            hasBeenValidated: true
          });
          return error;
        }
      }

      // Check custom validator
      if (customValidator) {
        const customError = await customValidator(selectedValues);
        if (customError) {
          this.setState({
            validationError: customError,
            isValid: false,
            hasBeenValidated: true
          });
          return customError;
        }
      }

      // No errors found
      this.setState({
        validationError: null,
        isValid: true,
        hasBeenValidated: true
      });
      return null;

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Validation failed';
      this.setState({
        validationError: errorMessage,
        isValid: false,
        hasBeenValidated: true
      });
      return errorMessage;
    }
  };

  /**
   * Validate a single rule
   */
  private validateRule = async (selectedValues: any[], rule: ICheckboxGroupValidationRule): Promise<string | null> => {
    const { type, value: ruleValue, validator, message } = rule;

    switch (type) {
      case 'required':
        return selectedValues.length === 0 ? message : null;

      case 'minSelected':
        return selectedValues.length < (ruleValue || 0) ? message : null;

      case 'maxSelected':
        return selectedValues.length > (ruleValue || Infinity) ? message : null;

      case 'custom':
        if (validator) {
          return await validator(selectedValues);
        }
        return null;

      default:
        return null;
    }
  };

  /**
   * Handle checkbox change
   */
  private handleCheckboxChange = (option: ICheckboxOption, checked: boolean): void => {
    const { value, multiple = false, onChange, maxSelected, minSelected } = this.props;

    let newValue: string | number | boolean | string[] | number[] | boolean[];

    if (multiple) {
      const selectedValues = this.getSelectedValues();
      const isSelected = this.isOptionSelected(option);

      if (checked && !isSelected) {
        // Add to selection
        if (maxSelected && selectedValues.length >= maxSelected) {
          return; // Don't exceed max
        }
        newValue = [...selectedValues, option.value];
      } else if (!checked && isSelected) {
        // Remove from selection
        newValue = selectedValues.filter(val => val !== option.value);
      } else {
        newValue = selectedValues;
      }
    } else {
      // Single selection mode
      newValue = checked ? option.value : (Array.isArray(value) ? [] : '');
    }

    // Validate min selection
    if (minSelected && Array.isArray(newValue) && newValue.length < minSelected) {
      return; // Don't allow below minimum
    }

    this.setState({ hasBeenValidated: false });

    if (onChange) {
      onChange(newValue);
    }

    // Trigger validation
    if (this.props.validateOnChange !== false) {
      this.validateCheckboxGroup('change');
    }
  };

  /**
   * Handle select all change
   */
  private handleSelectAllChange = (checked: boolean): void => {
    const { options, onChange, multiple = false } = this.props;

    if (!multiple) return;

    const enabledOptions = options.filter(option => !option.disabled);
    const newValue = checked ? enabledOptions.map(option => option.value) : [];

    this.setState({ hasBeenValidated: false });

    if (onChange) {
      onChange(newValue);
    }

    // Trigger validation
    if (this.props.validateOnChange !== false) {
      this.validateCheckboxGroup('change');
    }
  };

  /**
   * Handle group focus
   */
  private handleGroupFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    const { onFocus } = this.props;

    this.setState({ isFocused: true });

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle group blur
   */
  private handleGroupBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    const { onBlur, validateOnBlur = true } = this.props;

    this.setState({ isFocused: false });

    if (onBlur) {
      onBlur(event);
    }

    // Trigger validation
    if (validateOnBlur) {
      this.validateCheckboxGroup('blur');
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Get the CSS styles for the checkbox group
   */
  private getGroupStyles = (): React.CSSProperties => {
    const { theme, size = 'md', hasError, disabled } = this.props;
    const { isFocused, isHovered } = this.state;

    const sizeStyles = {
      sm: { gap: '0.5rem', fontSize: '0.875rem' },
      md: { gap: '0.75rem', fontSize: '1rem' },
      lg: { gap: '1rem', fontSize: '1.125rem' }
    };

    const styles: React.CSSProperties = {
      display: 'flex',
      flexDirection: this.props.horizontal ? 'row' : 'column',
      gap: theme ? getSpacing(theme, 'sm') : sizeStyles[size].gap,
      fontSize: theme ? getTypography(theme, 'fontSize.md') : sizeStyles[size].fontSize,
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none'
    };

    if (isFocused) {
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    } else if (isHovered) {
      styles.boxShadow = `0 2px 4px rgba(0, 0, 0.1)`;
    }

    if (disabled) {
      styles.opacity = '0.6';
      styles.pointerEvents = 'none';
    }

    if (hasError) {
      styles.borderColor = theme ? getColor(theme, 'error.500') : '#f44336';
      if (isFocused) {
        styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'error.200') : '#ffcdd2'}`;
      }
    }

    return styles;
  };

  /**
   * Get the CSS styles for individual checkbox
   */
  private getCheckboxStyles = (option: ICheckboxOption): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;
    const isChecked = this.isOptionSelected(option);

    const sizeStyles = {
      sm: { width: '1rem', height: '1rem', fontSize: '0.875rem' },
      md: { width: '1.25rem', height: '1.25rem', fontSize: '1rem' },
      lg: { width: '1.5rem', height: '1.5rem', fontSize: '1.125rem' }
    };

    return {
      display: 'flex',
      alignItems: 'center',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      cursor: option.disabled ? 'not-allowed' : 'pointer',
      opacity: option.disabled ? 0.5 : 1,
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };
  };

  /**
   * Get the CSS styles for checkbox input
   */
  private getInputStyles = (isChecked: boolean): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;

    const sizeStyles = {
      sm: { width: '0.875rem', height: '0.875rem' },
      md: { width: '1.125rem', height: '1.125rem' },
      lg: { width: '1.375rem', height: '1.375rem' }
    };

    return {
      width: sizeStyles[size].width,
      height: sizeStyles[size].height,
      border: theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.300')}` : '1px solid #d0d0d0',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      backgroundColor: isChecked ? (theme ? getColor(theme, 'primary.500') : '#2196f3') : (theme ? getColor(theme, 'neutral.white') : '#ffffff'),
      borderColor: isChecked ? (theme ? getColor(theme, 'primary.500') : '#2196f3') : (theme ? getColor(theme, 'neutral.300') : '#d0d0d0'),
      cursor: 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      appearance: 'none',
      WebkitAppearance: 'none',
      MozAppearance: 'none'
    };
  };

  /**
   * Get the CSS styles for checkbox label
   */
  private getLabelStyles = (): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;

    const sizeStyles = {
      sm: { fontSize: '0.875rem' },
      md: { fontSize: '1rem' },
      lg: { fontSize: '1.125rem' }
    };

    return {
      fontSize: theme ? getTypography(theme, 'fontSize.md') : sizeStyles[size].fontSize,
      fontWeight: theme ? getTypography(theme, 'fontWeight.normal') : '400',
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
      cursor: 'pointer',
      userSelect: 'none',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };
  };

  /**
   * Get the CSS styles for select all checkbox
   */
  private getSelectAllStyles = (): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;

    const sizeStyles = {
      sm: { fontSize: '0.875rem' },
      md: { fontSize: '1rem' },
      lg: { fontSize: '1.125rem' }
    };

    return {
      display: 'flex',
      alignItems: 'center',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      fontSize: theme ? getTypography(theme, 'fontSize.md') : sizeStyles[size].fontSize,
      fontWeight: theme ? getTypography(theme, 'fontWeight.medium') : '500',
      color: theme ? getColor(theme, 'primary.600') : '#1976d2',
      cursor: 'pointer',
      padding: theme ? `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}` : '0.25rem 0.5rem',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      border: theme ? `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
      backgroundColor: theme ? getColor(theme, 'neutral.50') : '#f8f9fa',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      ':hover': {
        backgroundColor: theme ? getColor(theme, 'primary.100') : '#e3f2fd',
        borderColor: theme ? getColor(theme, 'primary.300') : '#90caf9'
      } as React.CSSProperties
    };
  };

  /**
   * Get the accessibility label for the group
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, label, required } = this.props;

    if (ariaLabel) return ariaLabel;

    let groupLabel = label || 'Checkbox group';
    if (required) groupLabel += ' (required)';

    return groupLabel;
  };

  /**
   * Get the error message to display
   */
  private getErrorMessage = (): string | null => {
    const { errorMessage, hasError } = this.props;
    const { validationError, hasBeenValidated } = this.state;

    if (hasError && errorMessage) return errorMessage;
    if (validationError && hasBeenValidated) return validationError;
    return null;
  };

  /**
   * Check if all options are selected
   */
  private areAllSelected = (): boolean => {
    const { options } = this.props;
    const selectedValues = this.getSelectedValues();
    const enabledOptions = options.filter(option => !option.disabled);

    return enabledOptions.length > 0 && enabledOptions.every(option => selectedValues.includes(option.value));
  };

  /**
   * Check if some options are selected
   */
  private areSomeSelected = (): boolean => {
    const { options } = this.props;
    const selectedValues = this.getSelectedValues();

    return options.some(option => selectedValues.includes(option.value));
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const {
      value,
      options,
      theme,
      className,
      label,
      description,
      disabled,
      required,
      hasError,
      selectAll,
      selectAllLabel = 'Select All',
      maxSelected,
      minSelected,
      showErrors = true,
      checkboxRenderer,
      groupRenderer,
      ariaLabel,
      testId,
      size
    } = this.props;

    const errorMessage = this.getErrorMessage();
    const allSelected = this.areAllSelected();
    const someSelected = this.areSomeSelected();

    return (
      <FormFieldGroup
        label={label}
        ref={this.groupRef}
        style={this.getGroupStyles()}
        className={className}
        onFocus={this.handleGroupFocus}
        onBlur={this.handleGroupBlur}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        role="group"
        aria-label={this.getAriaLabel()}
        data-testid={testId || 'checkbox-group'}
      >
        {/* Select All Checkbox */}
        {selectAll && (
          <Container variant="default" style={this.getSelectAllStyles()}>
            <input
              type="checkbox"
              checked={allSelected}
              onChange={(e) => this.handleSelectAllChange(e.target.checked)}
              disabled={disabled}
              style={this.getInputStyles(allSelected)}
            />
            <Text variant="body2" style={this.getLabelStyles()}>
              {selectAllLabel}
            </Text>
          </Container>
        )}

        {/* Custom Group Renderer */}
        {groupRenderer ? (
          groupRenderer(options, this.getSelectedValues(), (values) => {
            // Handle group renderer change
            const { onChange } = this.props;
            if (onChange) {
              onChange(values);
            }
          })
        ) : (
          /* Checkbox Options */
          options.map((option, index) => {
            const isChecked = this.isOptionSelected(option);

            return checkboxRenderer ? (
              checkboxRenderer(option, isChecked, (checked) => this.handleCheckboxChange(option, checked))
            ) : (
              <Container key={option.value} variant="default" style={this.getCheckboxStyles(option)}>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => this.handleCheckboxChange(option, e.target.checked)}
                  disabled={disabled || option.disabled}
                  style={this.getInputStyles(isChecked)}
                />
                <Text variant="body2" style={this.getLabelStyles()}>
                  {option.label}
                </Text>
                {option.description && (
                  <Text variant="body2" style={{
                    fontSize: '0.75rem',
                    color: theme ? getColor(theme, 'text.secondary') : '#666666',
                    marginTop: '0.125rem',
                    fontStyle: 'italic'
                  }}>
                    {option.description}
                  </Text>
                )}
              </Container>
            );
          })
        )}
      </FormFieldGroup>
    );
  }
}

export default CheckboxGroup;
