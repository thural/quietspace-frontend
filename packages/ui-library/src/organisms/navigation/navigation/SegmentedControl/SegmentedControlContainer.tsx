import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ISegmentedControlProps, ISegmentedControlItem } from './interfaces';
import SegmentedControl from './SegmentedControl';

/**
 * SegmentedControl Service - Handles segmented control state management and validation
 * 
 * Enterprise service class that encapsulates segmented control logic
 * following SOLID principles with proper separation of concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
class SegmentedControlService {
  /**
   * Initialize segmented control state with enterprise error handling.
   * 
   * @param {ISegmentedControlProps} props - Component props
   * @returns {string} The initialized active value
   * @throws {Error} When initialization fails
   */
  public initializeActiveValue(props: ISegmentedControlProps): string {
    try {
      const { value, defaultValue, data } = props;
      
      // Use controlled value if provided
      if (value !== undefined) {
        return value;
      }
      
      // Use default value if provided
      if (defaultValue !== undefined) {
        return defaultValue;
      }
      
      // Use first available item value
      if (data && data.length > 0) {
        const firstEnabledItem = data.find(item => !item.disabled);
        return firstEnabledItem?.value || data[0].value;
      }
      
      return '';
    } catch (error) {
      this.handleError(error as Error);
      return '';
    }
  }

  /**
   * Handle value change with validation and callbacks.
   * 
   * @param {string} newValue - New value to set
   * @param {ISegmentedControlProps} props - Component props
   * @param {(value: string) => void} setState - State setter
   * @returns {void}
   */
  public handleValueChange(
    newValue: string,
    props: ISegmentedControlProps,
    setState: (value: string) => void
  ): void {
    try {
      const { disabled, value: controlledValue, onChange, data } = props;
      
      // Prevent change if disabled
      if (disabled) {
        return;
      }
      
      // Validate value exists in data
      const isValidValue = data?.some(item => item.value === newValue);
      if (!isValidValue) {
        console.warn(`SegmentedControl: Invalid value "${newValue}" not found in data`);
        return;
      }
      
      // Handle controlled mode
      if (controlledValue !== undefined) {
        if (onChange) {
          onChange(newValue);
        }
      } else {
        // Handle uncontrolled mode
        setState(newValue);
        if (onChange) {
          onChange(newValue);
        }
      }
    } catch (error) {
      this.handleError(error as Error);
    }
  }

  /**
   * Get current active value considering controlled/uncontrolled modes.
   * 
   * @param {ISegmentedControlProps} props - Component props
   * @param {string} internalValue - Internal state value
   * @returns {string} Current active value
   */
  public getActiveValue(props: ISegmentedControlProps, internalValue: string): string {
    const { value: controlledValue } = props;
    return controlledValue !== undefined ? controlledValue : internalValue;
  }

  /**
   * Validate segmented control props with comprehensive error checking.
   * 
   * @param {ISegmentedControlProps} props - Component props
   * @throws {Error} When validation fails
   */
  public validateProps(props: ISegmentedControlProps): void {
    const { data, value, defaultValue } = props;
    
    if (!data || data.length === 0) {
      throw new Error('SegmentedControl: data prop is required and must be a non-empty array');
    }
    
    if (value !== undefined && !data.some(item => item.value === value)) {
      throw new Error(`SegmentedControl: value "${value}" not found in data`);
    }
    
    if (defaultValue !== undefined && !data.some(item => item.value === defaultValue)) {
      throw new Error(`SegmentedControl: defaultValue "${defaultValue}" not found in data`);
    }
    
    // Check for duplicate values
    const values = data.map(item => item.value);
    const uniqueValues = new Set(values);
    if (values.length !== uniqueValues.size) {
      throw new Error('SegmentedControl: duplicate values found in data');
    }
  }

  /**
   * Handle errors with enterprise logging and user feedback.
   * 
   * @param {Error} error - The error to handle
   * @returns {void}
   */
  public handleError(error: Error): void {
    console.error('SegmentedControl error:', error);
    // Additional error reporting could be added here
  }

  /**
   * Check if a segment is active.
   * 
   * @param {ISegmentedControlItem} item - Segment item
   * @param {string} activeValue - Current active value
   * @returns {boolean} True if segment is active
   */
  public isSegmentActive(item: ISegmentedControlItem, activeValue: string): boolean {
    return item.value === activeValue;
  }

  /**
   * Check if a segment is disabled.
   * 
   * @param {ISegmentedControlItem} item - Segment item
   * @param {boolean} disabled - Overall disabled state
   * @returns {boolean} True if segment is disabled
   */
  public isSegmentDisabled(item: ISegmentedControlItem, disabled: boolean): boolean {
    return disabled || (item.disabled ?? false);
  }
}

/**
 * SegmentedControl Container Component
 * 
 * Container component that manages all business logic for segmented control,
 * including state management, validation, and user interactions.
 * Follows enterprise PureComponent pattern with comprehensive error handling.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export class SegmentedControlContainer extends PureComponent<ISegmentedControlProps & { theme: ThemeTokens }, { internalValue: string }> {
  static displayName = 'SegmentedControlContainer';

  static defaultProps: Partial<ISegmentedControlProps> = {
    size: 'md',
    fullWidth: false,
    disabled: false,
  };

  private readonly segmentedControlService: SegmentedControlService;

  /**
   * Creates a new SegmentedControlContainer instance.
   * 
   * @param {ISegmentedControlProps & { theme: ThemeTokens }} props - Component props
   * @throws {Error} When required dependencies are missing
   */
  constructor(props: ISegmentedControlProps & { theme: ThemeTokens }) {
    super(props);

    if (!props.theme) {
      throw new Error('SegmentedControlContainer requires a theme prop');
    }

    this.segmentedControlService = new SegmentedControlService();

    try {
      this.segmentedControlService.validateProps(props);
    } catch (error) {
      console.error('SegmentedControl validation error:', error);
    }

    const initialActiveValue = this.segmentedControlService.initializeActiveValue(props);
    
    this.state = {
      internalValue: initialActiveValue
    };
  }

  /**
   * Component did update - handle controlled value changes
   */
  componentDidUpdate(prevProps: ISegmentedControlProps & { theme: ThemeTokens }): void {
    const { value: controlledValue } = this.props;
    const { value: prevControlledValue } = prevProps;

    // Update internal state when controlled value changes
    if (controlledValue !== undefined && controlledValue !== prevControlledValue) {
      this.setState({ internalValue: controlledValue });
    }
  }

  /**
   * Handle value change from pure component
   */
  private handleValueChange = (newValue: string): void => {
    this.segmentedControlService.handleValueChange(newValue, this.props, (value) => {
      this.setState({ internalValue: value });
    });
  };

  /**
   * Get current active value
   */
  private getActiveValue = (): string => {
    return this.segmentedControlService.getActiveValue(this.props, this.state.internalValue);
  };

  /**
   * Main render method
   */
  render(): ReactNode {
    const { theme, children, ...restProps } = this.props;
    const { internalValue } = this.state;

    if (!theme) {
      throw new Error('SegmentedControlContainer requires a theme prop');
    }

    const activeValue = this.getActiveValue();

    return (
      <SegmentedControl
        {...restProps}
        theme={theme}
        activeValue={activeValue}
        onChange={this.handleValueChange}
      >
        {children}
      </SegmentedControl>
    );
  }

  /**
   * Public API methods for external control
   */

  /**
   * Get current value
   */
  public getValue = (): string => {
    return this.getActiveValue();
  };

  /**
   * Set value programmatically
   */
  public setValue = (value: string): void => {
    this.handleValueChange(value);
  };

  /**
   * Reset to default value
   */
  public reset = (): void => {
    const defaultValue = this.segmentedControlService.initializeActiveValue(this.props);
    this.setState({ internalValue: defaultValue });
  };
}

export default SegmentedControlContainer;
