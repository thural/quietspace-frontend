/**
 * Form Validation Service - Business logic for form validation
 *
 * Provides centralized validation logic for forms with support for
 * built-in validation rules, custom validators, and async validation.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Service Layer
 */

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule type */
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'min' | 'max' | 'pattern' | 'custom';

  /** Rule value (for minLength, maxLength, min, max, pattern) */
  value?: any;

  /** Error message */
  message: string;

  /** Custom validation function */
  validator?: (value: any, allValues?: Record<string, any>) => boolean | Promise<boolean>;
}

/**
 * Validation result interface
 */
export interface IValidationResult {
  /** Whether validation passed */
  isValid: boolean;

  /** Error message if validation failed */
  error?: string;

  /** Additional validation metadata */
  metadata?: Record<string, any>;
}

/**
 * Form validation result interface
 */
export interface IFormValidationResult {
  /** Whether the entire form is valid */
  isValid: boolean;

  /** Validation results for each field */
  fieldResults: Record<string, IValidationResult>;

  /** First error message (for quick display) */
  firstError?: string;
}

/**
 * Form Validation Service
 *
 * Centralized service for handling form validation logic
 */
class FormValidationService {
  /**
   * Validate a single field value
   */
  async validateField(
    value: any,
    rules: IValidationRule[],
    allValues?: Record<string, any>
  ): Promise<IValidationResult> {
    if (!rules || rules.length === 0) {
      return { isValid: true };
    }

    for (const rule of rules) {
      const result = await this.applyValidationRule(value, rule, allValues);
      if (!result.isValid) {
        return result;
      }
    }

    return { isValid: true };
  }

  /**
   * Validate an entire form
   */
  async validateForm(
    values: Record<string, any>,
    fieldConfigs: Record<string, { rules?: IValidationRule[] }>
  ): Promise<IFormValidationResult> {
    const fieldResults: Record<string, IValidationResult> = {};
    let isValid = true;
    let firstError: string | undefined;

    for (const [fieldName, config] of Object.entries(fieldConfigs)) {
      const value = values[fieldName];
      const rules = config.rules || [];

      const result = await this.validateField(value, rules, values);
      fieldResults[fieldName] = result;

      if (!result.isValid) {
        isValid = false;
        if (!firstError) {
          firstError = result.error;
        }
      }
    }

    return {
      isValid,
      fieldResults,
      firstError
    };
  }

  /**
   * Apply a single validation rule
   */
  private async applyValidationRule(
    value: any,
    rule: IValidationRule,
    allValues?: Record<string, any>
  ): Promise<IValidationResult> {
    try {
      switch (rule.type) {
        case 'required':
          return this.validateRequired(value, rule);

        case 'email':
          return this.validateEmail(value, rule);

        case 'minLength':
          return this.validateMinLength(value, rule);

        case 'maxLength':
          return this.validateMaxLength(value, rule);

        case 'min':
          return this.validateMin(value, rule);

        case 'max':
          return this.validateMax(value, rule);

        case 'pattern':
          return this.validatePattern(value, rule);

        case 'custom':
          return await this.validateCustom(value, rule, allValues);

        default:
          return { isValid: true };
      }
    } catch (error) {
      return {
        isValid: false,
        error: 'Validation error occurred',
        metadata: { originalError: error }
      };
    }
  }

  /**
   * Validate required field
   */
  private validateRequired(value: any, rule: IValidationRule): IValidationResult {
    const isValid = value !== null && value !== undefined &&
      (typeof value === 'string' ? value.trim() !== '' : true) &&
      (Array.isArray(value) ? value.length > 0 : true);

    return {
      isValid,
      error: isValid ? undefined : rule.message || 'This field is required'
    };
  }

  /**
   * Validate email format
   */
  private validateEmail(value: any, rule: IValidationRule): IValidationResult {
    if (!value) return { isValid: true };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = typeof value === 'string' && emailRegex.test(value.trim());

    return {
      isValid,
      error: isValid ? undefined : rule.message || 'Please enter a valid email address'
    };
  }

  /**
   * Validate minimum length
   */
  private validateMinLength(value: any, rule: IValidationRule): IValidationResult {
    if (!value) return { isValid: true };

    const minLength = rule.value || 0;
    const isValid = typeof value === 'string' && value.length >= minLength;

    return {
      isValid,
      error: isValid ? undefined : rule.message || `Must be at least ${minLength} characters`
    };
  }

  /**
   * Validate maximum length
   */
  private validateMaxLength(value: any, rule: IValidationRule): IValidationResult {
    if (!value) return { isValid: true };

    const maxLength = rule.value || Infinity;
    const isValid = typeof value === 'string' && value.length <= maxLength;

    return {
      isValid,
      error: isValid ? undefined : rule.message || `Must not exceed ${maxLength} characters`
    };
  }

  /**
   * Validate minimum value
   */
  private validateMin(value: any, rule: IValidationRule): IValidationResult {
    if (value === null || value === undefined || value === '') return { isValid: true };

    const minValue = rule.value || 0;
    const numValue = Number(value);
    const isValid = !isNaN(numValue) && numValue >= minValue;

    return {
      isValid,
      error: isValid ? undefined : rule.message || `Must be at least ${minValue}`
    };
  }

  /**
   * Validate maximum value
   */
  private validateMax(value: any, rule: IValidationRule): IValidationResult {
    if (value === null || value === undefined || value === '') return { isValid: true };

    const maxValue = rule.value || Infinity;
    const numValue = Number(value);
    const isValid = !isNaN(numValue) && numValue <= maxValue;

    return {
      isValid,
      error: isValid ? undefined : rule.message || `Must not exceed ${maxValue}`
    };
  }

  /**
   * Validate pattern
   */
  private validatePattern(value: any, rule: IValidationRule): IValidationResult {
    if (!value) return { isValid: true };

    const pattern = rule.value;
    let isValid = true;

    if (pattern instanceof RegExp) {
      isValid = pattern.test(String(value));
    } else if (typeof pattern === 'string') {
      isValid = new RegExp(pattern).test(String(value));
    }

    return {
      isValid,
      error: isValid ? undefined : rule.message || 'Invalid format'
    };
  }

  /**
   * Validate with custom function
   */
  private async validateCustom(
    value: any,
    rule: IValidationRule,
    allValues?: Record<string, any>
  ): Promise<IValidationResult> {
    if (!rule.validator) return { isValid: true };

    try {
      const isValid = await rule.validator(value, allValues);
      return {
        isValid: !!isValid,
        error: isValid ? undefined : rule.message || 'Validation failed'
      };
    } catch (error) {
      return {
        isValid: false,
        error: rule.message || 'Validation error occurred',
        metadata: { originalError: error }
      };
    }
  }

  /**
   * Get built-in validation rules
   */
  getBuiltInRules(): Record<string, (value?: any) => IValidationRule> {
    return {
      required: (message?: string) => ({
        type: 'required',
        message: message || 'This field is required'
      }),

      email: (message?: string) => ({
        type: 'email',
        message: message || 'Please enter a valid email address'
      }),

      minLength: (minLength: number, message?: string) => ({
        type: 'minLength',
        value: minLength,
        message: message || `Must be at least ${minLength} characters`
      }),

      maxLength: (maxLength: number, message?: string) => ({
        type: 'maxLength',
        value: maxLength,
        message: message || `Must not exceed ${maxLength} characters`
      }),

      min: (minValue: number, message?: string) => ({
        type: 'min',
        value: minValue,
        message: message || `Must be at least ${minValue}`
      }),

      max: (maxValue: number, message?: string) => ({
        type: 'max',
        value: maxValue,
        message: message || `Must not exceed ${maxValue}`
      }),

      pattern: (pattern: RegExp | string, message?: string) => ({
        type: 'pattern',
        value: pattern,
        message: message || 'Invalid format'
      })
    };
  }
}

// Export singleton instance
const formValidationService = new FormValidationService();

export default formValidationService;
export { FormValidationService };
