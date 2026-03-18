/**
 * Dropdown RSD Component
 *
 * React Strict DOM implementation of Dropdown component with comprehensive functionality.
 * Provides accessible dropdown with validation, analytics, and enterprise features.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React, { ChangeEvent, FocusEvent } from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseDropdownProps, DropdownVariant, DropdownSize, DropdownPosition, DropdownTrigger } from './interfaces/IDropdown.base';
import { dropdownStyles } from './Dropdown.rsd.styles';

/**
 * Dropdown RSD Component State
 */
interface IDropdownRsdState extends IBaseComponentState {
  isOpen: boolean;
  isFocused: boolean;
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
 * Dropdown RSD Component Props
 */
interface IDropdownRsdProps extends IBaseDropdownProps {
  // Inherits all props from IBaseDropdownProps
}

/**
 * Dropdown RSD Component
 * 
 * Multiplatform dropdown using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Dropdown extends BaseClassComponent<IDropdownRsdProps, IDropdownRsdState> {
  static displayName = 'Dropdown';

  private triggerRef = React.createRef<HTMLDivElement>();
  private menuRef = React.createRef<HTMLDivElement>();
  private searchRef = React.createRef<HTMLInputElement>();

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDropdownRsdState> {
    return {
      isOpen: false,
      isFocused: false,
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
  componentDidUpdate(prevProps: IDropdownRsdProps): void {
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
   * Handle trigger mouse enter
   */
  private handleTriggerMouseEnter = (): void => {
    const { disabled, readonly, dropdownTrigger } = this.props;

    if (disabled || readonly) return;

    if (dropdownTrigger === 'hover') {
      this.openDropdown();
    }
  };

  /**
   * Handle trigger mouse leave
   */
  private handleTriggerMouseLeave = (): void => {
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
  private handleFocus = (event: FocusEvent<HTMLDivElement>): void => {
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
      onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: FocusEvent<HTMLDivElement>): void => {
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
      onBlur(event);
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    const { disabled, readonly, onKeyDown } = this.props;

    if (disabled || readonly) return;

    if (onKeyDown) {
      onKeyDown(event);
    }

    // Handle keyboard navigation
    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggleDropdown();
        break;
      case 'Escape':
        this.closeDropdown();
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!this.state.isOpen) {
          this.openDropdown();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!this.state.isOpen) {
          this.openDropdown();
        }
        break;
    }
  };

  /**
   * Handle search input change
   */
  private handleSearchChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const searchValue = event.target.value;
    this.setState({ searchValue });
    this.updateFilteredOptions(searchValue, this.props.options || []);
  };

  /**
   * Handle option click
   */
  private handleOptionClick = (option: any): void => {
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
   * Get trigger styles
   */
  private getTriggerStyles = () => {
    const { 
      dropdownSize = 'md', 
      dropdownVariant = 'default',
      disabled, 
      readonly 
    } = this.props;
    const { isFocused, hasError } = this.state;

    const baseStyles = dropdownStyles.dropdownTrigger;
    const variantStyles = dropdownVariant === 'outlined' ? dropdownStyles.dropdownTriggerOutlined :
                          dropdownVariant === 'filled' ? dropdownStyles.dropdownTriggerFilled :
                          dropdownVariant === 'minimal' ? dropdownStyles.dropdownTriggerMinimal : {};
    const sizeStyles = dropdownSize === 'xs' ? dropdownStyles.dropdownTriggerXs :
                     dropdownSize === 'sm' ? dropdownStyles.dropdownTriggerSm :
                     dropdownSize === 'lg' ? dropdownStyles.dropdownTriggerLg :
                     dropdownSize === 'xl' ? dropdownStyles.dropdownTriggerXl : {};
    const stateStyles = {
      ...(isFocused && dropdownStyles.dropdownTriggerFocused),
      ...((disabled || readonly) && dropdownStyles.dropdownTriggerDisabled),
      ...(hasError && dropdownStyles.dropdownTriggerError),
    };

    return {
      ...baseStyles,
      ...variantStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Get arrow styles
   */
  private getArrowStyles = () => {
    const { dropdownSize = 'md', disabled, readonly } = this.props;
    const { isOpen } = this.state;

    const baseStyles = dropdownStyles.dropdownArrow;
    const sizeStyles = dropdownSize === 'xs' ? dropdownStyles.dropdownArrowXs :
                     dropdownSize === 'sm' ? dropdownStyles.dropdownArrowSm :
                     dropdownSize === 'lg' ? dropdownStyles.dropdownArrowLg :
                     dropdownSize === 'xl' ? dropdownStyles.dropdownArrowXl : {};
    const stateStyles = {
      ...((disabled || readonly) && dropdownStyles.dropdownArrowDisabled),
      ...(isOpen && dropdownStyles.dropdownArrowOpen),
    };

    return {
      ...baseStyles,
      ...sizeStyles,
      ...stateStyles,
    };
  };

  /**
   * Get menu styles
   */
  private getMenuStyles = () => {
    const { dropdownPosition = 'bottom-left' } = this.props;
    const { isOpen } = this.state;

    const baseStyles = dropdownStyles.dropdownMenu;
    const positionStyles = dropdownPosition === 'bottom-left' ? dropdownStyles.dropdownMenuBottomLeft :
                          dropdownPosition === 'bottom-right' ? dropdownStyles.dropdownMenuBottomRight :
                          dropdownPosition === 'top-left' ? dropdownStyles.dropdownMenuTopLeft :
                          dropdownPosition === 'top-right' ? dropdownStyles.dropdownMenuTopRight :
                          dropdownPosition === 'center' ? dropdownStyles.dropdownMenuCenter : {};
    const stateStyles = isOpen ? dropdownStyles.dropdownMenuOpen : {};

    return {
      ...baseStyles,
      ...positionStyles,
      ...stateStyles,
    };
  };

  /**
   * Get option styles
   */
  private getOptionStyles = (option: any): any => {
    const { dropdownValue, multiple } = this.props;

    const baseStyles = dropdownStyles.dropdownOption;
    const stateStyles = {
      ...(option.disabled && dropdownStyles.dropdownOptionDisabled),
      ...(!multiple && dropdownValue === option.value && dropdownStyles.dropdownOptionSelected),
      ...(multiple && Array.isArray(dropdownValue) && dropdownValue.includes(option.value) && dropdownStyles.dropdownOptionSelected),
    };

    return {
      ...baseStyles,
      ...stateStyles,
    };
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
      <div
        ref={this.triggerRef}
        style={triggerStyles}
        onClick={this.handleTriggerClick}
        onMouseEnter={this.handleTriggerMouseEnter}
        onMouseLeave={this.handleTriggerMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onKeyDown={this.handleKeyDown}
        tabIndex={disabled || readonly ? -1 : 0}
        role="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-disabled={disabled || readonly}
      >
        <div style={dropdownStyles.dropdownTriggerText}>
          <span style={!displayText || displayText === placeholder ? dropdownStyles.dropdownTriggerPlaceholder : {}}>
            {displayText}
          </span>
        </div>
        
        {clearable && dropdownValue && !(disabled || readonly) && (
          <button
            type="button"
            style={dropdownStyles.dropdownClearButton}
            onClick={(e) => {
              e.stopPropagation();
              this.handleClear();
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#dc3545';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#6c757d';
            }}
          >
            ×
          </button>
        )}
        
        <div style={arrowStyles} />
      </div>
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
      <input
        ref={this.searchRef}
        type="text"
        value={searchValue}
        onChange={this.handleSearchChange}
        style={dropdownStyles.dropdownSearch}
        placeholder="Search..."
        autoFocus
      />
    );
  };

  /**
   * Render options
   */
  private renderOptions = (): React.ReactNode => {
    const { multiple, dropdownValue } = this.props;
    const { filteredOptions } = this.state;

    if (filteredOptions.length === 0) {
      return (
        <div style={{ padding: '12px', textAlign: 'center', color: '#6c757d' }}>
          No options available
        </div>
      );
    }

    // Group options by group property
    const groupedOptions = filteredOptions.reduce((groups, option) => {
      const group = option.group || '';
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(option);
      return groups;
    }, {} as Record<string, any[]>);

    return Object.entries(groupedOptions).map(([group, options]) => (
      <div key={group}>
        {group && (
          <div style={dropdownStyles.dropdownGroup}>
            {group}
          </div>
        )}
        {options.map((option) => (
          <div
            key={option.value}
            style={this.getOptionStyles(option)}
            onClick={() => this.handleOptionClick(option)}
            onMouseEnter={(e) => {
              if (!option.disabled) {
                e.currentTarget.style.backgroundColor = '#f8f9fa';
              }
            }}
            onMouseLeave={(e) => {
              if (!option.disabled) {
                const isSelected = multiple && Array.isArray(dropdownValue) && dropdownValue.includes(option.value);
                const isSingleSelected = !multiple && dropdownValue === option.value;
                if (!isSelected && !isSingleSelected) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }
            }}
            role="option"
            aria-selected={
              multiple && Array.isArray(dropdownValue) 
                ? dropdownValue.includes(option.value)
                : dropdownValue === option.value
            }
            aria-disabled={option.disabled}
          >
            {multiple && (
              <div style={{
                ...dropdownStyles.dropdownOptionCheckbox,
                ...(Array.isArray(dropdownValue) && dropdownValue.includes(option.value) && dropdownStyles.dropdownOptionCheckboxChecked)
              }}>
                {Array.isArray(dropdownValue) && dropdownValue.includes(option.value) && (
                  <div style={dropdownStyles.dropdownOptionCheckboxCheckmark} />
                )}
              </div>
            )}
            
            {option.icon && (
              <div style={dropdownStyles.dropdownOptionIcon}>
                {option.icon}
              </div>
            )}
            
            <div style={dropdownStyles.dropdownOptionText}>
              <div>{option.label}</div>
              {option.description && (
                <div style={{
                  ...dropdownStyles.dropdownOptionDescription,
                  ...(multiple && Array.isArray(dropdownValue) && dropdownValue.includes(option.value) && dropdownStyles.dropdownOptionDescriptionSelected),
                  ...(!multiple && dropdownValue === option.value && dropdownStyles.dropdownOptionDescriptionSelected)
                }}>
                  {option.description}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    ));
  };

  /**
   * Render dropdown menu
   */
  private renderMenu = (): React.ReactNode => {
    const { isOpen } = this.state;

    if (!isOpen) return null;

    const menuStyles = this.getMenuStyles();

    return (
      <div ref={this.menuRef} style={menuStyles} role="listbox">
        {this.renderSearch()}
        {this.renderOptions()}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div style={dropdownStyles.dropdownLoading} data-testid={testId}>
        <div style={dropdownStyles.dropdownLoadingPlaceholder} />
      </div>
    );
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IDropdownRsdState> {
    return {
      hasError: true,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    console.error('Dropdown component error:', error, errorInfo);
    this.setState({
      hasError: true,
    });
  }

  /**
   * Render error fallback
   */
  protected renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div
        style={{
          padding: '8px',
          border: '1px solid #dc3545',
          borderRadius: '4px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          fontSize: '12px',
        }}
        data-testid={testId}
      >
        Dropdown Error
      </div>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError } = this.state;
    const { 
      className, 
      testId, 
      style,
      enableFocusManagement 
    } = this.props;

    if (hasError) {
      return this.renderErrorFallback();
    }

    const { mounted } = this.state;

    if (!mounted) {
      return this.renderLoading();
    }

    const containerStyles = dropdownStyles.dropdownContainer;

    return (
      <div 
        style={{ ...containerStyles, ...style }}
        className={className}
        data-testid={testId}
      >
        {this.renderTrigger()}
        {this.renderMenu()}
        
        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <div style={dropdownStyles.dropdownFocusIndicator} />
        )}
        
        {/* Accessibility Announcements */}
        <div 
          style={dropdownStyles.dropdownSrOnly} 
          role="status" 
          aria-live="polite"
        >
          {this.state.hasError && this.state.errorMessage && `Error: ${this.state.errorMessage}`}
        </div>
      </div>
    );
  }
}

export default Dropdown;
