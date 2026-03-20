/**
 * Dropdown Native Component
 *
 * React Native + Unistyles implementation of Dropdown component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Modal,
  FlatList,
  TextInput,
  Platform,
  ScrollView,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseDropdownProps, DropdownVariant, DropdownSize, DropdownPosition, DropdownTrigger } from './interfaces/IDropdown.base';
import { 
  dropdownNativeStyles, 
  getDropdownContainerStyles, 
  getDropdownTriggerStyles,
  getDropdownArrowStyles,
  getDropdownMenuStyles,
  getDropdownOptionStyles,
  getDropdownStateStyles
} from './Dropdown.native.styles';

/**
 * Native Dropdown Component Props
 * Extends IBaseDropdownProps for React Native platform
 */
export interface IDropdownNativeProps extends IBaseDropdownProps {
  // Inherits ALL functionality from IBaseDropdownProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Dropdown Component State
 */
interface IDropdownNativeState extends IBaseComponentState {
  isOpen: boolean;
  isFocused: boolean;
  animatedValue: Animated.Value;
  mounted: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
  searchValue: string;
  filteredOptions: Array<{
    value: string | number;
    label: string;
    disabled?: boolean;
    description?: string;
    icon?: React.ReactNode;
    group?: string;
  }>;
}

/**
 * Dropdown Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Dropdown extends BaseClassComponent<IDropdownNativeProps, IDropdownNativeState> {
  static displayName = 'Dropdown';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDropdownNativeState> {
    return {
      isOpen: false,
      isFocused: false,
      animatedValue: new Animated.Value(0),
      mounted: false,
      hasError: false,
      isValid: true,
      validationTriggered: false,
      searchValue: '',
      filteredOptions: this.props.options || [],
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { onAnalytics, name } = this.props;

    this.setState({ mounted: true });

    if (onAnalytics) {
      onAnalytics('dropdown_mount', {
        timestamp: new Date(),
        value: this.props.dropdownValue || '',
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateDropdown(this.props.dropdownValue);
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: IDropdownNativeProps): void {
    const { dropdownValue, onValidation, onAnalytics, name, options } = this.props;
    const { dropdownValue: prevValue, options: prevOptions } = prevProps;

    // Validate when value changes
    if (dropdownValue !== prevValue && onValidation) {
      this.validateDropdown(dropdownValue);
    }

    // Track analytics when value changes
    if (dropdownValue !== prevValue && onAnalytics) {
      onAnalytics('dropdown_change', {
        timestamp: new Date(),
        value: dropdownValue || '',
        fieldName: name,
        action: 'value_change',
      });
    }

    // Update filtered options when options change
    if (options !== prevOptions) {
      this.updateFilteredOptions(this.state.searchValue, options || []);
    }
  }

  /**
   * Validate dropdown
   */
  private validateDropdown = (value: string | number | Array<string | number> | undefined): void => {
    const { onValidation, onFormChange, name, required } = this.props;

    if (onValidation) {
      const validation = onValidation(value);

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, value);
      }
    } else if (required && (!value || (Array.isArray(value) && value.length === 0))) {
      // Basic required validation
      this.setState({
        isValid: false,
        hasError: true,
        errorMessage: 'This field is required',
        validationTriggered: true,
      });
    }
  };

  /**
   * Update filtered options based on search
   */
  private updateFilteredOptions = (searchValue: string, options: Array<any>) => {
    if (!searchValue) {
      this.setState({ filteredOptions: options });
      return;
    }

    const filtered = options.filter(option =>
      option.label.toLowerCase().includes(searchValue.toLowerCase())
    );

    this.setState({ filteredOptions: filtered });
  };

  /**
   * Handle trigger click
   */
  private handleTriggerClick = (): void => {
    const { disabled, readonly, dropdownTrigger = 'click' } = this.props;

    if (disabled || readonly) return;

    if (dropdownTrigger === 'click') {
      this.toggleDropdown();
    }
  };

  /**
   * Handle trigger press in (for hover trigger)
   */
  private handleTriggerPressIn = (): void => {
    const { disabled, readonly, dropdownTrigger } = this.props;

    if (disabled || readonly) return;

    if (dropdownTrigger === 'hover') {
      this.openDropdown();
    }
  };

  /**
   * Handle trigger press out (for hover trigger)
   */
  private handleTriggerPressOut = (): void => {
    const { dropdownTrigger } = this.props;

    if (dropdownTrigger === 'hover') {
      // Add delay to allow interaction with menu
      setTimeout(() => {
        if (this.state.isOpen) {
          this.closeDropdown();
        }
      }, 200);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { disabled, readonly, enableFocusManagement, onAnalytics, name, onFocus } = this.props;

    if (disabled || readonly) return;

    this.setState({ isFocused: true });

    if (enableFocusManagement) {
      if (onAnalytics) {
        onAnalytics('dropdown_focus', {
          timestamp: new Date(),
          value: this.props.dropdownValue || '',
          fieldName: name,
          action: 'focused',
        });
      }
    }

    if (onFocus) {
      onFocus({} as any);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

    this.setState({ isFocused: false });

    if (enableFocusManagement) {
      if (onAnalytics) {
        onAnalytics('dropdown_blur', {
          timestamp: new Date(),
          value: this.props.dropdownValue || '',
          fieldName: name,
          action: 'blurred',
        });
      }
    }

    if (onBlur) {
      onBlur({} as any);
    }
  };

  /**
   * Handle search input change
   */
  private handleSearchChange = (text: string): void => {
    this.setState({ searchValue: text });
    this.updateFilteredOptions(text, this.props.options || []);
  };

  /**
   * Handle option selection
   */
  private handleOptionSelect = (option: any): void => {
    if (option.disabled) return;

    const { multiple, onSelect, dropdownTrigger } = this.props;
    const { dropdownValue } = this.props;

    let newValue: string | number | Array<string | number>;

    if (multiple) {
      const currentValue = Array.isArray(dropdownValue) ? dropdownValue : [];
      if (currentValue.includes(option.value)) {
        newValue = currentValue.filter((val: any) => val !== option.value);
      } else {
        newValue = [...currentValue, option.value];
      }
    } else {
      newValue = option.value;
    }

    this.validateDropdown(newValue);

    if (onSelect) {
      onSelect(newValue, option);
    }

    // Close dropdown for single selection
    if (!multiple && dropdownTrigger !== 'context-menu') {
      this.closeDropdown();
    }
  };

  /**
   * Handle clear selection
   */
  private handleClear = (): void => {
    const { multiple, onClear } = this.props;

    const newValue = multiple ? [] : '';

    this.validateDropdown(newValue);

    if (onClear) {
      onClear(newValue);
    }

    this.closeDropdown();
  };

  /**
   * Toggle dropdown
   */
  private toggleDropdown = (): void => {
    this.setState(prevState => ({ isOpen: !prevState.isOpen }));
  };

  /**
   * Open dropdown
   */
  private openDropdown = (): void => {
    this.setState({ isOpen: true });
  };

  /**
   * Close dropdown
   */
  private closeDropdown = (): void => {
    this.setState({ isOpen: false, searchValue: '' });
    this.updateFilteredOptions('', this.props.options || []);
  };

  /**
   * Get display text for selected value
   */
  private getDisplayText = (): string => {
    const { dropdownValue, options, placeholder, multiple } = this.props;

    if (!dropdownValue || !options) {
      return placeholder || 'Select...';
    }

    if (multiple && Array.isArray(dropdownValue)) {
      const selectedOptions = options.filter(option =>
        dropdownValue.includes(option.value)
      );
      return selectedOptions.map(option => option.label).join(', ');
    }

    const selectedOption = options.find(option => option.value === dropdownValue);
    return selectedOption?.label || placeholder || 'Select...';
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IDropdownNativeState> {
    return {
      hasError: true,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    this.setState({
      hasError: true,
    });
  }

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { disabled = false } = this.props;
    const { isFocused, hasError } = this.state;

    const containerStyles = getDropdownContainerStyles(disabled);
    const stateStyles = getDropdownStateStyles(false, isFocused, disabled, hasError);

    return {
      ...dropdownNativeStyles.dropdownContainer,
      ...containerStyles,
      ...stateStyles,
    };
  };

  /**
   * Get trigger styles
   */
  private getTriggerStyles = () => {
    const { 
      dropdownSize = 'md', 
      dropdownVariant = 'default',
      disabled = false, 
      readonly = false 
    } = this.props;
    const { isFocused, hasError } = this.state;

    return getDropdownTriggerStyles(dropdownSize, dropdownVariant, isFocused, disabled || readonly, hasError);
  };

  /**
   * Get arrow styles
   */
  private getArrowStyles = () => {
    const { dropdownSize = 'md', disabled = false, readonly = false } = this.props;
    const { isOpen } = this.state;

    return getDropdownArrowStyles(dropdownSize, disabled || readonly, isOpen);
  };

  /**
   * Get menu styles
   */
  private getMenuStyles = () => {
    const { dropdownPosition = 'bottom-left' } = this.props;
    const { isOpen } = this.state;

    return getDropdownMenuStyles(dropdownPosition, isOpen);
  };

  /**
   * Get option styles
   */
  private getOptionStyles = (option: any) => {
    const { dropdownValue, multiple } = this.props;

    const selected = multiple && Array.isArray(dropdownValue) 
      ? dropdownValue.includes(option.value)
      : dropdownValue === option.value;

    return getDropdownOptionStyles(selected, option.disabled);
  };

  /**
   * Render trigger
   */
  private renderTrigger = (): React.ReactNode => {
    const { disabled, readonly, clearable, dropdownValue, placeholder } = this.props;
    const { isOpen } = this.state;

    const triggerStyles = this.getTriggerStyles();
    const arrowStyles = this.getArrowStyles();
    const displayText = this.getDisplayText();

    return (
      <TouchableOpacity
        onPress={this.handleTriggerClick}
        onPressIn={this.handleTriggerPressIn}
        onPressOut={this.handleTriggerPressOut}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={disabled || readonly}
        style={triggerStyles}
        activeOpacity={0.8}
      >
        <View style={dropdownNativeStyles.dropdownTriggerText}>
          <Text style={!displayText || displayText === placeholder ? dropdownNativeStyles.dropdownTriggerPlaceholder : {}}>
            {displayText}
          </Text>
        </View>
        
        {clearable && dropdownValue && !(disabled || readonly) && (
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              this.handleClear();
            }}
            style={dropdownNativeStyles.dropdownClearButton}
            activeOpacity={0.8}
          >
            <Text>×</Text>
          </TouchableOpacity>
        )}
        
        <View style={arrowStyles} />
      </TouchableOpacity>
    );
  };

  /**
   * Render search input
   */
  private renderSearch = (): React.ReactNode => {
    const { searchable } = this.props;
    const { searchValue } = this.state;

    if (!searchable) return null;

    return (
      <TextInput
        value={searchValue}
        onChangeText={this.handleSearchChange}
        style={dropdownNativeStyles.dropdownSearch}
        placeholder="Search..."
        autoFocus
      />
    );
  };

  /**
   * Render option
   */
  private renderOption = ({ item }: { item: any }) => {
    const { dropdownValue, multiple } = this.props;
    const optionStyles = this.getOptionStyles(item);

    return (
      <TouchableOpacity
        onPress={() => this.handleOptionSelect(item)}
        disabled={item.disabled}
        style={optionStyles}
        activeOpacity={0.8}
      >
        {multiple && (
          <View style={[
            dropdownNativeStyles.dropdownOptionCheckbox,
            (Array.isArray(dropdownValue) && dropdownValue.includes(item.value)) && dropdownNativeStyles.dropdownOptionCheckboxChecked
          ]}>
            {Array.isArray(dropdownValue) && dropdownValue.includes(item.value) && (
              <View style={dropdownNativeStyles.dropdownOptionCheckboxCheckmark} />
            )}
          </View>
        )}
        
        {item.icon && (
          <View style={dropdownNativeStyles.dropdownOptionIcon}>
            {item.icon}
          </View>
        )}
        
        <View style={dropdownNativeStyles.dropdownOptionText}>
          <Text>{item.label}</Text>
          {item.description && (
            <Text style={[
              dropdownNativeStyles.dropdownOptionDescription,
              (Array.isArray(dropdownValue) && dropdownValue.includes(item.value)) && dropdownNativeStyles.dropdownOptionDescriptionSelected,
              (!multiple && dropdownValue === item.value) && dropdownNativeStyles.dropdownOptionDescriptionSelected
            ]}>
              {item.description}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  /**
   * Render dropdown menu
   */
  private renderDropdownMenu = (): React.ReactNode => {
    const { options, searchable } = this.props;
    const { isOpen, filteredOptions } = this.state;

    if (!isOpen) return null;

    const menuStyles = this.getMenuStyles();

    return (
      <Modal
        visible={isOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={this.handleModalClose}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={menuStyles}>
            {this.renderSearch()}
            <FlatList
              data={filteredOptions}
              renderItem={this.renderOption}
              keyExtractor={(item) => item.value.toString()}
              style={{ maxHeight: 250 }}
              ListEmptyComponent={() => (
                <View style={{ padding: 12, alignItems: 'center' }}>
                  <Text>No options available</Text>
                </View>
              )}
            />
          </View>
        </View>
      </Modal>
    );
  };

  /**
   * Handle modal close
   */
  private handleModalClose = (): void => {
    this.closeDropdown();
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View style={dropdownNativeStyles.dropdownLoading} testID={testId}>
        <View style={dropdownNativeStyles.dropdownLoadingPlaceholder} />
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View
        style={[
          dropdownNativeStyles.dropdownErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Dropdown Error"
        accessibilityLiveRegion="polite"
        testID={testId}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          Dropdown Error
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          Dropdown encountered an error. Please check console for details.
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError, mounted } = this.state;
    const {
      options,
      className,
      testId = 'dropdown',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      enableFocusManagement,
      // Style props are handled separately
      style,
      theme,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

    // Error boundary fallback
    if (hasError) {
      return this.renderErrorFallback();
    }

    // Loading state
    if (!mounted) {
      return this.renderLoading();
    }

    return (
      <View
        style={containerStyles}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Dropdown'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'combobox'}
        accessibilityState={{
          disabled: this.props.disabled,
        }}
        testID={testId}
        {...restProps}
      >
        {this.renderTrigger()}
        {this.renderDropdownMenu()}
        
        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <View style={dropdownNativeStyles.dropdownFocusIndicator} />
        )}

        {/* Accessibility Announcements */}
        {this.state.hasError && this.state.errorMessage && (
          <View
            style={dropdownNativeStyles.dropdownSrOnly}
            accessible={true}
            accessibilityRole="status"
            accessibilityLiveRegion="polite"
          >
            <Text>{`Error: ${this.state.errorMessage}`}</Text>
          </View>
        )}
      </View>
    );
  }
}

export default Dropdown;
