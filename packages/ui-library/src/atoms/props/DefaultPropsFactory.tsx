/**
 * Default Props Factory
 * 
 * Centralized default props generation to eliminate DRY violations
 * across all enterprise components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - DRY Principle Implementation
 */

import type { ComponentSize } from '../../utils/types';

/**
 * Default Props Factory Class
 * 
 * Provides centralized default props generation for consistent
 * component behavior and reduced code duplication.
 */
export class DefaultPropsFactory {
  
  /**
   * Base default props for all components
   */
  private static readonly baseDefaults = {
    variant: 'default',
    size: 'md' as ComponentSize,
    className: '',
    testId: ''
  };

  /**
   * Create component defaults with base props and overrides
   * @param {Partial<T>} overrides - Props to override defaults
   * @returns {Partial<T>} Default props with overrides applied
   */
  public static createComponentDefaults<T>(overrides: Partial<T> = {}): Partial<T> {
    return {
      ...this.baseDefaults,
      ...overrides
    } as Partial<T>;
  }

  /**
   * Create button component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Button default props
   */
  public static createButtonDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      variant: 'primary',
      size: 'md' as ComponentSize,
      fullWidth: false,
      disabled: false,
      loading: false,
      outlined: false,
      gradient: false,
      rounded: false,
      type: 'button',
      ...overrides
    });
  }

  /**
   * Create input component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Input default props
   */
  public static createInputDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      type: 'text',
      variant: 'default',
      size: 'md' as ComponentSize,
      fullWidth: false,
      required: false,
      readOnly: false,
      disabled: false,
      error: false,
      multiline: false,
      showCharacterCount: false,
      loading: false,
      ...overrides
    });
  }

  /**
   * Create avatar component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Avatar default props
   */
  public static createAvatarDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      variant: 'circle',
      size: 'md' as ComponentSize,
      showInitials: true,
      maxInitials: 2,
      clickable: false,
      disabled: false,
      ...overrides
    });
  }

  /**
   * Create badge component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Badge default props
   */
  public static createBadgeDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      variant: 'filled',
      size: 'md' as ComponentSize,
      color: 'primary',
      showDot: false,
      ...overrides
    });
  }

  /**
   * Create toast component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Toast default props
   */
  public static createToastDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      items: [],
      position: 'top-right',
      maxCount: 5,
      autoDismiss: true,
      duration: 5000,
      pauseOnHover: true,
      showProgress: true,
      ...overrides
    });
  }

  /**
   * Create modal component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Modal default props
   */
  public static createModalDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      open: false,
      size: 'md' as ComponentSize,
      position: 'center',
      closable: true,
      backdrop: true,
      closeOnBackdropClick: true,
      closeOnEscape: true,
      ...overrides
    });
  }

  /**
   * Create form component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Form default props
   */
  public static createFormDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      layout: 'vertical',
      variant: 'default',
      size: 'md' as ComponentSize,
      disabled: false,
      readonly: false,
      validateOnChange: true,
      validateOnBlur: true,
      ...overrides
    });
  }

  /**
   * Create checkbox component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Checkbox default props
   */
  public static createCheckboxDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      checked: false,
      variant: 'default',
      size: 'md' as ComponentSize,
      disabled: false,
      error: false,
      indeterminate: false,
      ...overrides
    });
  }

  /**
   * Create text component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Text default props
   */
  public static createTextDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      variant: 'body1',
      as: 'p',
      color: 'text.primary',
      weight: 'normal',
      align: 'left',
      truncate: false,
      ...overrides
    });
  }

  /**
   * Create title component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Title default props
   */
  public static createTitleDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      variant: 'h1',
      as: 'h1',
      color: 'text.primary',
      weight: 'semibold',
      align: 'left',
      ...overrides
    });
  }

  /**
   * Create skeleton component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Skeleton default props
   */
  public static createSkeletonDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      variant: 'rectangular',
      size: 'md' as ComponentSize,
      visible: true,
      animated: true,
      ...overrides
    });
  }

  /**
   * Create loader component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Loader default props
   */
  public static createLoaderDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      size: 'md' as ComponentSize,
      color: 'primary',
      variant: 'spinner',
      speed: 'normal',
      ...overrides
    });
  }

  /**
   * Create progress component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Progress default props
   */
  public static createProgressDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      value: 0,
      max: 100,
      size: 'md' as ComponentSize,
      variant: 'linear',
      showLabel: false,
      animated: true,
      ...overrides
    });
  }

  /**
   * Create container component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Container default props
   */
  public static createContainerDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      variant: 'default',
      size: 'md' as ComponentSize,
      fluid: false,
      centered: false,
      ...overrides
    });
  }

  /**
   * Create flex container component defaults
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} FlexContainer default props
   */
  public static createFlexContainerDefaults(overrides: Partial<any> = {}): Partial<any> {
    return this.createComponentDefaults({
      direction: 'row',
      wrap: 'nowrap',
      justify: 'flex-start',
      align: 'stretch',
      gap: 'md' as ComponentSize,
      ...overrides
    });
  }

  /**
   * Get all available default factories
   * @returns {Record<string, Function>} Map of factory functions
   */
  public static getAllFactories(): Record<string, Function> {
    return {
      button: this.createButtonDefaults,
      input: this.createInputDefaults,
      avatar: this.createAvatarDefaults,
      badge: this.createBadgeDefaults,
      toast: this.createToastDefaults,
      modal: this.createModalDefaults,
      form: this.createFormDefaults,
      checkbox: this.createCheckboxDefaults,
      text: this.createTextDefaults,
      title: this.createTitleDefaults,
      skeleton: this.createSkeletonDefaults,
      loader: this.createLoaderDefaults,
      progress: this.createProgressDefaults,
      container: this.createContainerDefaults,
      flexContainer: this.createFlexContainerDefaults
    };
  }

  /**
   * Create defaults for a specific component type
   * @param {string} componentType - Type of component
   * @param {Partial<any>} overrides - Props to override defaults
   * @returns {Partial<any>} Component default props
   * @throws {Error} If component type is not supported
   */
  public static createDefaultsForType(
    componentType: string,
    overrides: Partial<any> = {}
  ): Partial<any> {
    const factories = this.getAllFactories();
    
    if (!(componentType in factories)) {
      throw new Error(`Unknown component type: ${componentType}`);
    }
    
    return factories[componentType](overrides);
  }
}

export default DefaultPropsFactory;
