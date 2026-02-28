/**
 * Theme Validator
 * 
 * Centralized theme and prop validation to eliminate DRY violations
 * across all enterprise components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - DRY Principle Implementation
 */

import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Theme Validator Class
 * 
 * Provides centralized validation logic for theme tokens and component props
 * to ensure enterprise consistency and reduce code duplication.
 */
export class ThemeValidator {
  
  /**
   * Validate theme prop presence
   * @param {ThemeTokens} theme - Theme tokens object
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If theme is not provided
   */
  public static validateTheme(theme?: ThemeTokens, componentName: string = 'Component'): void {
    if (!theme) {
      throw new Error(`${componentName} component requires a theme prop for enterprise consistency`);
    }
  }

  /**
   * Validate component props
   * @param {any} props - Component props object
   * @param {string} componentName - Name of the component for error messages
   * @param {string[]} requiredProps - Array of required prop names
   * @throws {Error} When required props are missing
   */
  public static validateProps(
    props: any,
    componentName: string,
    requiredProps: string[] = []
  ): void {
    // Check for missing required props
    const missingProps = requiredProps.filter(prop => !(prop in props) || props[prop] === undefined);
    
    if (missingProps.length > 0) {
      throw new Error(
        `${componentName} component is missing required props: ${missingProps.join(', ')}`
      );
    }
  }

  /**
   * Validate variant prop against allowed variants
   * @param {string} variant - Variant value
   * @param {string[]} allowedVariants - Array of allowed variant values
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If variant is not allowed
   */
  public static validateVariant(
    variant: string,
    allowedVariants: string[],
    componentName: string
  ): void {
    if (!allowedVariants.includes(variant)) {
      throw new Error(
        `${componentName} component: Invalid variant "${variant}". ` +
        `Allowed variants: ${allowedVariants.join(', ')}`
      );
    }
  }

  /**
   * Validate size prop against allowed sizes
   * @param {string} size - Size value
   * @param {string[]} allowedSizes - Array of allowed size values
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If size is not allowed
   */
  public static validateSize(
    size: string,
    allowedSizes: string[],
    componentName: string
  ): void {
    if (!allowedSizes.includes(size)) {
      throw new Error(
        `${componentName} component: Invalid size "${size}". ` +
        `Allowed sizes: ${allowedSizes.join(', ')}`
      );
    }
  }

  /**
   * Validate color prop against theme colors
   * @param {string} color - Color value
   * @param {ThemeTokens} theme - Theme tokens object
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If color is not found in theme
   */
  public static validateColor(
    color: string,
    theme: ThemeTokens,
    componentName: string
  ): void {
    // Check if color exists in theme (basic validation)
    const colorPath = color.split('.');
    let colorValue: any = theme;
    
    for (const path of colorPath) {
      if (colorValue && typeof colorValue === 'object' && path in colorValue) {
        colorValue = colorValue[path];
      } else {
        throw new Error(
          `${componentName} component: Invalid color "${color}". ` +
          `Color not found in theme.`
        );
      }
    }
  }

  /**
   * Validate numeric prop within range
   * @param {number} value - Numeric value to validate
   * @param {number} min - Minimum allowed value
   * @param {number} max - Maximum allowed value
   * @param {string} propName - Name of the prop for error messages
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If value is outside range
   */
  public static validateNumericRange(
    value: number,
    min: number,
    max: number,
    propName: string,
    componentName: string
  ): void {
    if (value < min || value > max) {
      throw new Error(
        `${componentName} component: ${propName} must be between ${min} and ${max}. ` +
        `Received: ${value}`
      );
    }
  }

  /**
   * Validate string prop against allowed values
   * @param {string} value - String value to validate
   * @param {string[]} allowedValues - Array of allowed values
   * @param {string} propName - Name of the prop for error messages
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If value is not allowed
   */
  public static validateStringEnum(
    value: string,
    allowedValues: string[],
    propName: string,
    componentName: string
  ): void {
    if (!allowedValues.includes(value)) {
      throw new Error(
        `${componentName} component: Invalid ${propName} "${value}". ` +
        `Allowed values: ${allowedValues.join(', ')}`
      );
    }
  }

  /**
   * Validate function prop
   * @param {any} func - Function to validate
   * @param {string} propName - Name of the prop for error messages
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If prop is not a function
   */
  public static validateFunction(
    func: any,
    propName: string,
    componentName: string
  ): void {
    if (func !== undefined && typeof func !== 'function') {
      throw new Error(
        `${componentName} component: ${propName} must be a function. ` +
        `Received: ${typeof func}`
      );
    }
  }

  /**
   * Validate React node prop
   * @param {any} node - React node to validate
   * @param {string} propName - Name of the prop for error messages
   * @param {string} componentName - Name of the component for error messages
   * @throws {Error} If prop is not a valid React node type
   */
  public static validateReactNode(
    node: any,
    propName: string,
    componentName: string
  ): void {
    const validTypes = ['string', 'number', 'boolean', 'object', 'function', 'symbol', 'bigint', 'undefined'];
    
    if (node !== null && node !== undefined && !validTypes.includes(typeof node)) {
      throw new Error(
        `${componentName} component: ${propName} must be a valid React node. ` +
        `Received: ${typeof node}`
      );
    }
  }

  /**
   * Perform comprehensive validation for a component
   * @param {any} props - Component props
   * @param {ThemeTokens} theme - Theme tokens
   * @param {string} componentName - Component name
   * @param {Object} validationConfig - Validation configuration
   */
  public static validateComponent(
    props: any,
    theme: ThemeTokens,
    componentName: string,
    validationConfig: {
      requiredProps?: string[];
      allowedVariants?: string[];
      allowedSizes?: string[];
      numericRanges?: Record<string, { min: number; max: number }>;
      stringEnums?: Record<string, string[]>;
      functions?: string[];
      reactNodes?: string[];
    } = {}
  ): void {
    // Validate theme
    this.validateTheme(theme, componentName);
    
    // Validate required props
    if (validationConfig.requiredProps) {
      this.validateProps(props, componentName, validationConfig.requiredProps);
    }
    
    // Validate variant
    if (validationConfig.allowedVariants && props.variant) {
      this.validateVariant(props.variant, validationConfig.allowedVariants, componentName);
    }
    
    // Validate size
    if (validationConfig.allowedSizes && props.size) {
      this.validateSize(props.size, validationConfig.allowedSizes, componentName);
    }
    
    // Validate numeric ranges
    if (validationConfig.numericRanges) {
      Object.entries(validationConfig.numericRanges).forEach(([prop, range]) => {
        if (props[prop] !== undefined) {
          this.validateNumericRange(props[prop], range.min, range.max, prop, componentName);
        }
      });
    }
    
    // Validate string enums
    if (validationConfig.stringEnums) {
      Object.entries(validationConfig.stringEnums).forEach(([prop, allowedValues]) => {
        if (props[prop] !== undefined) {
          this.validateStringEnum(props[prop], allowedValues, prop, componentName);
        }
      });
    }
    
    // Validate functions
    if (validationConfig.functions) {
      validationConfig.functions.forEach(prop => {
        if (props[prop] !== undefined) {
          this.validateFunction(props[prop], prop, componentName);
        }
      });
    }
    
    // Validate React nodes
    if (validationConfig.reactNodes) {
      validationConfig.reactNodes.forEach(prop => {
        if (props[prop] !== undefined) {
          this.validateReactNode(props[prop], prop, componentName);
        }
      });
    }
  }
}

export default ThemeValidator;
