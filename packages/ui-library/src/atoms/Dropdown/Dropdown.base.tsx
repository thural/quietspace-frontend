/**
 * Base Dropdown Component
 * 
 * Revolutionary atomic component with single responsibility for dropdown display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseDropdownProps } from './interfaces/IDropdown.base';

/**
 * Base Dropdown Component - Single Responsibility: Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseDropdown extends PureComponentBase<IBaseDropdownProps> {
  static displayName = 'BaseDropdown';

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
   * Filter options based on search term
   */
  private filterOptions = (options: IBaseDropdownProps['options'], searchTerm: string): IBaseDropdownProps['options'] => {
    if (!options || !searchTerm) return options;

    return options.filter(option =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  /**
   * Group options by group property
   */
  private groupOptions = (options: IBaseDropdownProps['options']): Record<string, IBaseDropdownProps['options']> => {
    if (!options) return {};

    return options.reduce((groups, option) => {
      const group = option.group || 'default';
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group]!.push(option);
      return groups;
    }, {} as Record<string, IBaseDropdownProps['options']>);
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
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        data-testid={testId || 'dropdown-trigger'}
        className={triggerClasses}
        tabIndex={disabled ? -1 : 0}
        role="button"
        aria-haspopup="listbox"
        aria-expanded="false"
        {...this.getAriaProps()}
      >
        <div className="dropdown-trigger-content">
          <span className="dropdown-trigger-text">{displayText}</span>
          {clearable && hasValue && (
            <button
              className="dropdown-clear"
              aria-label="Clear selection"
              onClick={(e) => e.stopPropagation()}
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
   * Render dropdown options
   */
  private renderOptions = (): ReactNode => {
    const {
      options,
      dropdownValue,
      multiple,
      maxVisibleItems,
      virtualScroll = false
    } = this.props;

    if (!options) return null;

    const groupedOptions = this.groupOptions(options);
    const groupNames = Object.keys(groupedOptions);

    return (
      <div className="dropdown-options" role="listbox">
        {groupNames.map(groupName => (
          <div key={groupName} className="dropdown-option-group">
            {groupName !== 'default' && (
              <div className="dropdown-option-group-header">
                {groupName}
              </div>
            )}
            {groupedOptions[groupName]!.map(option => {
              const isSelected = multiple
                ? Array.isArray(dropdownValue) && dropdownValue.includes(option.value)
                : dropdownValue === option.value;

              const optionClasses = [
                'dropdown-option',
                isSelected && 'dropdown-option-selected',
                option.disabled && 'dropdown-option-disabled'
              ].filter(Boolean).join(' ');

              return (
                <div
                  key={option.value}
                  className={optionClasses}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled}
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
        ))}
      </div>
    );
  };

  /**
   * Render dropdown content following base class component patterns
   * Uses renderContent() for clean JSX organization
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

    // Build dropdown classes
    const dropdownClasses = [
      'dropdown',
      `dropdown-${dropdownVariant}`,
      `dropdown-${dropdownSize}`,
      `dropdown-${dropdownPosition}`,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        data-testid={testId || 'base-dropdown'}
        className={dropdownClasses}
        {...this.getAriaProps()}
      >
        {children || this.renderTrigger()}
        <div className="dropdown-menu">
          {this.renderOptions()}
        </div>
      </div>
    );
  }
}

export default BaseDropdown;
