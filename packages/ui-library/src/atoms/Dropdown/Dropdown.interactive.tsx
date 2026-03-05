/**
 * Interactive Dropdown Component
 * 
 * Revolutionary atomic component with single responsibility for interactive dropdown display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveDropdownProps } from './interfaces/IDropdown.interactive';

/**
 * Interactive Dropdown Component State
 */
interface IInteractiveDropdownState extends IBaseComponentState {
  /** Whether dropdown is open */
  isOpen?: boolean;

  /** Current search term */
  searchTerm?: string;

  /** Focused option index */
  focusedIndex?: number;

  /** Hovered option index */
  hoveredIndex?: number;

  /** Filtered options */
  filteredOptions?: IInteractiveDropdownProps['options'];
}

/**
 * Interactive Dropdown Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (isOpen, searchTerm, focusedIndex, hoveredIndex, filteredOptions)
 * - Has side effects (event handling, keyboard navigation, search filtering)
 * - Follows proper base class component decision logic
 */
export class InteractiveDropdown extends BaseClassComponent<IInteractiveDropdownProps, IInteractiveDropdownState> {
  static displayName = 'InteractiveDropdown';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveDropdownState> {
    return {
      isOpen: false,
      searchTerm: '',
      focusedIndex: -1,
      hoveredIndex: -1,
      filteredOptions: this.props.options
    };
  }

  /**
   * Handle dropdown open
   */
  private handleOpen = () => {
    if (this.props.disabled || this.props.readonly) return;

    this.safeSetState({ isOpen: true, focusedIndex: -1 });
    this.props.onOpen?.();
  };

  /**
   * Handle dropdown close
   */
  private handleClose = () => {
    this.safeSetState({ isOpen: false, focusedIndex: -1, hoveredIndex: -1 });
    this.props.onClose?.();
  };

  /**
   * Handle option selection
   */
  private handleSelect = (value: string | number) => {
    const { multiple, onSelect, onClose } = this.props;
    const { filteredOptions } = this.state;

    if (!filteredOptions) return;

    const option = filteredOptions.find(opt => opt.value === value);
    if (option?.disabled) return;

    if (multiple) {
      const currentValue = Array.isArray(this.props.dropdownValue) ? this.props.dropdownValue : [];
      const newValue = currentValue.includes(value)
        ? currentValue.filter(v => v !== value)
        : [...currentValue, value];

      onSelect?.(newValue);
    } else {
      onSelect?.(value);
      onClose?.();
    }
  };

  /**
   * Handle search input
   */
  private handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = event.target.value;
    this.safeSetState({ searchTerm });

    // Filter options
    const filteredOptions = this.filterOptions(this.props.options, searchTerm);
    this.safeSetState({ filteredOptions, focusedIndex: -1 });

    this.props.onSearch?.(searchTerm);
  };

  /**
   * Handle clear selection
   */
  private handleClear = (event: React.MouseEvent) => {
    event.stopPropagation();

    const { multiple, onSelect, onClear } = this.props;

    onSelect?.(multiple ? [] : '');
    onClear?.();
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { isOpen, focusedIndex, filteredOptions } = this.state;
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    switch (event.key) {
      case 'Enter':
      case ' ':
        if (!isOpen) {
          this.handleOpen();
        } else if (focusedIndex !== undefined && focusedIndex >= 0 && filteredOptions) {
          const option = filteredOptions[focusedIndex];
          if (option && !option.disabled) {
            this.handleSelect(option.value);
          }
        }
        event.preventDefault();
        break;

      case 'Escape':
        if (isOpen) {
          this.handleClose();
        }
        break;

      case 'ArrowDown':
        if (!isOpen) {
          this.handleOpen();
        } else {
          this.navigateOptions(1);
        }
        event.preventDefault();
        break;

      case 'ArrowUp':
        if (isOpen) {
          this.navigateOptions(-1);
          event.preventDefault();
        }
        break;

      case 'Tab':
        if (isOpen) {
          this.handleClose();
        }
        break;
    }

    this.props.onKeyDown?.(event);
  };

  /**
   * Navigate options with keyboard
   */
  private navigateOptions = (direction: number) => {
    const { focusedIndex = -1, filteredOptions } = this.state;

    if (!filteredOptions) return;

    const enabledOptions = filteredOptions.filter(option => !option.disabled);
    const currentIndex = enabledOptions.findIndex(option =>
      filteredOptions.indexOf(option) === focusedIndex
    );

    let newIndex = currentIndex + direction;
    newIndex = Math.max(0, Math.min(enabledOptions.length - 1, newIndex));

    const newFocusedOption = enabledOptions[newIndex];
    if (newFocusedOption) {
      const newFocusedIndex = filteredOptions.indexOf(newFocusedOption);
      this.safeSetState({ focusedIndex: newFocusedIndex });
    }
  };

  /**
   * Filter options based on search term
   */
  private filterOptions = (options: IInteractiveDropdownProps['options'], searchTerm: string): IInteractiveDropdownProps['options'] => {
    if (!options || !searchTerm) return options;

    return options.filter(option =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );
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
   * Render dropdown trigger
   */
  private renderTrigger = (): ReactNode => {
    const {
      dropdownVariant = 'default',
      dropdownSize = 'md',
      disabled = false,
      readonly = false,
      clearable = false,
      dropdownValue,
      multiple,
      className,
      testId
    } = this.props;

    const { isOpen } = this.state;
    const displayText = this.getDisplayText();
    const hasValue = dropdownValue && (multiple ? (Array.isArray(dropdownValue) && dropdownValue.length > 0) : true);

    // Build trigger classes
    const triggerClasses = [
      'dropdown-trigger',
      `dropdown-${dropdownVariant}`,
      `dropdown-${dropdownSize}`,
      disabled && 'dropdown-disabled',
      readonly && 'dropdown-readonly',
      hasValue && 'dropdown-has-value',
      isOpen && 'dropdown-open',
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        data-testid={testId || 'dropdown-trigger'}
        className={triggerClasses}
        tabIndex={disabled ? -1 : 0}
        role="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={this.handleOpen}
        onKeyDown={this.handleKeyDown}
        {...this.getAriaProps()}
      >
        <div className="dropdown-trigger-content">
          <span className="dropdown-trigger-text">{displayText}</span>
          {clearable && hasValue && (
            <button
              className="dropdown-clear"
              aria-label="Clear selection"
              onClick={this.handleClear}
            >
              ×
            </button>
          )}
        </div>
        <div className="dropdown-trigger-arrow">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10l5 5 5-5z" />
          </svg>
        </div>
      </div>
    );
  };

  /**
   * Render search input
   */
  private renderSearchInput = (): ReactNode => {
    const { searchable, placeholder } = this.props;
    const { searchTerm } = this.state;

    if (!searchable) return null;

    return (
      <div className="dropdown-search">
        <input
          type="text"
          className="dropdown-search-input"
          placeholder={placeholder || 'Search...'}
          value={searchTerm}
          onChange={this.handleSearch}
          autoFocus
        />
      </div>
    );
  };

  /**
   * Render dropdown options
   */
  private renderOptions = (): ReactNode => {
    const { options, dropdownValue, multiple } = this.props;
    const { focusedIndex, hoveredIndex, filteredOptions } = this.state;

    const optionsToRender = filteredOptions || options;
    if (!optionsToRender) return null;

    return (
      <div className="dropdown-options" role="listbox">
        {optionsToRender.map((option, index) => {
          const isSelected = multiple
            ? Array.isArray(dropdownValue) && dropdownValue.includes(option.value)
            : dropdownValue === option.value;

          const isFocused = index === focusedIndex;
          const isHovered = index === hoveredIndex;

          const optionClasses = [
            'dropdown-option',
            isSelected && 'dropdown-option-selected',
            option.disabled && 'dropdown-option-disabled',
            isFocused && 'dropdown-option-focused',
            isHovered && 'dropdown-option-hovered'
          ].filter(Boolean).join(' ');

          return (
            <div
              key={option.value}
              className={optionClasses}
              role="option"
              aria-selected={isSelected}
              aria-disabled={option.disabled}
              onClick={() => this.handleSelect(option.value)}
              onMouseEnter={() => this.safeSetState({ hoveredIndex: index })}
              onMouseLeave={() => this.safeSetState({ hoveredIndex: -1 })}
            >
              {option.icon && (
                <div className="dropdown-option-icon">
                  {option.icon}
                </div>
              )}
              <div className="dropdown-option-content">
                <div className="dropdown-option-label">{option.label}</div>
                {option.description && (
                  <div className="dropdown-option-description">
                    {option.description}
                  </div>
                )}
              </div>
              {multiple && (
                <div className="dropdown-option-checkbox">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    readOnly
                    aria-label={`Select ${option.label}`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  /**
   * Render interactive dropdown content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      children,
      dropdownVariant = 'default',
      dropdownSize = 'md',
      dropdownPosition = 'bottom-left',
      className,
      testId
    } = this.props;

    const { isOpen } = this.state;

    // Build dropdown classes
    const dropdownClasses = [
      'dropdown',
      `dropdown-${dropdownVariant}`,
      `dropdown-${dropdownSize}`,
      `dropdown-${dropdownPosition}`,
      isOpen && 'dropdown-open',
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        data-testid={testId || 'interactive-dropdown'}
        className={dropdownClasses}
        onKeyDown={this.handleKeyDown}
        {...this.getAriaProps()}
      >
        {children || this.renderTrigger()}
        {isOpen && (
          <div className="dropdown-menu">
            {this.renderSearchInput()}
            {this.renderOptions()}
          </div>
        )}
      </div>
    );
  }
}

export default InteractiveDropdown;
