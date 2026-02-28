import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';
import FormFieldGroup from '../FormFieldGroup';
import type { IFormFieldGroupProps } from '../FormFieldGroup/interfaces/IFormFieldGroup';

/**
 * Radio option interface
 */
export interface IRadioOption {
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
 * Radio group validation rule interface
 */
export interface IRadioGroupValidationRule {
  /** Rule type */
  type: 'required' | 'custom';
  /** Custom validation function */
  validator?: (selectedValue: any) => string | null;
  /** Error message for this rule */
  message: string;
}

/**
 * Interface for RadioGroup component props
 */
export interface IRadioGroupProps {
  /** Selected value */
  value?: string | number | boolean;
  /** Available options */
  options: IRadioOption[];
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: string | number | boolean) => void;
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
  /** Whether radio buttons are arranged horizontally */
  horizontal?: boolean;
  /** Validation rules */
  validationRules?: IRadioGroupValidationRule[];
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Custom validation function */
  customValidator?: (selectedValue: any) => string | null;
  /** Radio button size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Group name */
  name?: string;
  /** Group ID */
  id?: string;
  /** Custom radio renderer */
  radioRenderer?: (option: IRadioOption, isChecked: boolean, onChange: (checked: boolean) => void) => ReactNode;
  /** Custom group renderer */
  groupRenderer?: (options: IRadioOption[], selectedValue: any, onChange: (value: any) => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for RadioGroup component state
 */
export interface IRadioGroupState {
  isFocused: boolean;
  isHovered: boolean;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * RadioGroup - Radio buttons with accessibility and validation
 * 
 * This molecule component combines multiple radio buttons with group-level validation,
 * accessibility support, and comprehensive state management.
 */
class RadioGroup extends PureComponent<IRadioGroupProps, IRadioGroupState> {
  private groupRef = React.createRef<HTMLDivElement>();
  private validationTimeout: NodeJS.Timeout | null = null;

  constructor(props: IRadioGroupProps) {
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
   * Get selected value from props
   */
  private getSelectedValue = (): any => {
    const { value } = this.props;
    return value !== undefined ? value : null;
  };

  /**
   * Check if option is selected
   */
  private isOptionSelected = (option: IRadioOption): boolean => {
    const selectedValue = this.getSelectedValue();
    return selectedValue === option.value;
  };

  /**
   * Validate radio group
   */
  private validateRadioGroup = async (trigger: 'change' | 'blur' | 'mount'): Promise<string | null> => {
    const { validationRules = [], customValidator, validateOnChange = true, validateOnBlur = true } = this.props;
    
    // Skip validation if conditions don't match
    if ((trigger === 'change' && !validateOnChange) || (trigger === 'blur' && !validateOnBlur)) {
      return null;
    }

    const selectedValue = this.getSelectedValue();
    
    try {
      // Check built-in validation rules
      for (const rule of validationRules) {
        const error = await this.validateRule(selectedValue, rule);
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
        const customError = await customValidator(selectedValue);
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
  private validateRule = async (selectedValue: any, rule: IRadioGroupValidationRule): Promise<string | null> => {
    const { type, validator, message } = rule;

    switch (type) {
      case 'required':
        return selectedValue === null || selectedValue === undefined || selectedValue === '' ? message : null;
      
      case 'custom':
        if (validator) {
          return await validator(selectedValue);
        }
        return null;
      
      default:
        return null;
    }
  };

  /**
   * Handle radio change
   */
  private handleRadioChange = (option: IRadioOption, checked: boolean): void => {
    const { onChange, disabled } = this.props;
    
    if (disabled || option.disabled || !checked) return;
    
    const newValue = option.value;
    
    this.setState({ hasBeenValidated: false });
    
    if (onChange) {
      onChange(newValue);
    }
    
    // Trigger validation
    if (this.props.validateOnChange !== false) {
      this.validateRadioGroup('change');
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
      this.validateRadioGroup('blur');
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
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    const { options, disabled } = this.props;
    const selectedValue = this.getSelectedValue();
    
    if (disabled) return;
    
    const enabledOptions = options.filter(option => !option.disabled);
    const currentIndex = enabledOptions.findIndex(option => option.value === selectedValue);
    
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault();
        if (currentIndex < enabledOptions.length - 1) {
          this.handleRadioChange(enabledOptions[currentIndex + 1], true);
        }
        break;
        
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault();
        if (currentIndex > 0) {
          this.handleRadioChange(enabledOptions[currentIndex - 1], true);
        }
        break;
        
      case 'Home':
        event.preventDefault();
        if (enabledOptions.length > 0) {
          this.handleRadioChange(enabledOptions[0], true);
        }
        break;
        
      case 'End':
        event.preventDefault();
        if (enabledOptions.length > 0) {
          this.handleRadioChange(enabledOptions[enabledOptions.length - 1], true);
        }
        break;
    }
  };

  /**
   * Get CSS styles for radio group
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
   * Get CSS styles for individual radio button
   */
  private getRadioStyles = (option: IRadioOption): React.CSSProperties => {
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
   * Get CSS styles for radio input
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
      borderRadius: '50%',
      backgroundColor: isChecked ? (theme ? getColor(theme, 'primary.500') : '#2196f3') : (theme ? getColor(theme, 'neutral.white') : '#ffffff'),
      borderColor: isChecked ? (theme ? getColor(theme, 'primary.500') : '#2196f3') : (theme ? getColor(theme, 'neutral.300') : '#d0d0d0'),
      cursor: 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      appearance: 'none',
      WebkitAppearance: 'none',
      MozAppearance: 'none',
      position: 'relative'
    };
  };

  /**
   * Get CSS styles for radio button inner circle
   */
  private getInnerCircleStyles = (isChecked: boolean): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;
    
    const sizeStyles = {
      sm: { width: '0.375rem', height: '0.375rem' },
      md: { width: '0.5rem', height: '0.5rem' },
      lg: { width: '0.625rem', height: '0.625rem' }
    };
    
    return {
      width: sizeStyles[size].width,
      height: sizeStyles[size].height,
      borderRadius: '50%',
      backgroundColor: isChecked ? (theme ? getColor(theme, 'neutral.white') : '#ffffff') : 'transparent',
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      opacity: isChecked ? 1 : 0
    };
  };

  /**
   * Get CSS styles for radio label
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
   * Get accessibility label for group
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, label, required } = this.props;
    
    if (ariaLabel) return ariaLabel;
    
    let groupLabel = label || 'Radio group';
    if (required) groupLabel += ' (required)';
    
    return groupLabel;
  };

  /**
   * Get error message to display
   */
  private getErrorMessage = (): string | null => {
    const { errorMessage, hasError } = this.props;
    const { validationError, hasBeenValidated } = this.state;
    
    if (hasError && errorMessage) return errorMessage;
    if (validationError && hasBeenValidated) return validationError;
    return null;
  };

  /**
   * Render component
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
      showErrors = true,
      radioRenderer,
      groupRenderer,
      ariaLabel,
      testId,
      size
    } = this.props;
    
    const errorMessage = this.getErrorMessage();
    
    return (
      <FormFieldGroup
        label={label}
        description={description}
        required={required}
        disabled={disabled}
        error={errorMessage}
        showError={showErrors && this.state.hasBeenValidated}
        theme={theme || undefined}
        size={size}
        ariaLabel={ariaLabel}
        testId={testId}
        fieldId={this.props.id}
      >
        <div
          ref={this.groupRef}
          style={this.getGroupStyles()}
          className={className}
          onFocus={this.handleGroupFocus}
          onBlur={this.handleGroupBlur}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          onKeyDown={this.handleKeyDown}
          role="radiogroup"
          aria-label={this.getAriaLabel()}
          data-testid={testId || 'radio-group'}
        >
          {/* Custom Group Renderer */}
          {groupRenderer ? (
            groupRenderer(options, this.getSelectedValue(), (newValue) => {
              // Handle group renderer change
              const { onChange } = this.props;
              if (onChange) {
                onChange(newValue);
              }
            })
          ) : (
            /* Radio Options */
            options.map((option) => {
              const isChecked = this.isOptionSelected(option);
              
              return radioRenderer ? (
                radioRenderer(option, isChecked, (checked) => this.handleRadioChange(option, checked))
              ) : (
                <div key={option.value} style={this.getRadioStyles(option)}>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="radio"
                      checked={isChecked}
                      onChange={(e) => this.handleRadioChange(option, e.target.checked)}
                      disabled={disabled || option.disabled}
                      style={this.getInputStyles(isChecked)}
                    />
                    <div style={this.getInnerCircleStyles(isChecked)}></div>
                  </div>
                  <label style={this.getLabelStyles()}>
                    {option.label}
                  </label>
                  {option.description && (
                    <div style={{
                      fontSize: '0.75rem',
                      color: theme ? getColor(theme, 'text.secondary') : '#666666',
                      marginTop: '0.125rem',
                      fontStyle: 'italic'
                    }}>
                      {option.description}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </FormFieldGroup>
    );
  }
}

export default RadioGroup;
