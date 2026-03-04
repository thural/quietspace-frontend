/**
 * SearchBar Component - Pure UI Component
 * 
 * Pure search bar component that renders UI without internal state management.
 * All business logic is handled by SearchBarContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createClearButtonStyles,
  createLoadingSpinnerStyles,
  createMicrophoneButtonStyles,
  createSearchBarContainerStyles,
  createSearchFormStyles,
  createSearchIconStyles,
  createSearchInputStyles
} from './styles/SearchBar.styles';

/**
 * SearchBar component props interface
 */
export interface ISearchBarProps {
  /** Search input placeholder */
  placeholder?: string;
  /** Current search value */
  value?: string;
  /** Search input change handler */
  onChange?: (value: string) => void;
  /** Search submit handler */
  onSearch?: (value: string) => void;
  /** Clear search handler */
  onClear?: () => void;
  /** Whether to show clear button */
  showClear?: boolean;
  /** Whether to show search icon */
  showIcon?: boolean;
  /** Whether to show microphone button */
  showMicrophone?: boolean;
  /** Microphone click handler */
  onMicrophone?: () => void;
  /** Search variant */
  variant?: 'default' | 'secondary' | 'minimal';
  /** Search size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Disabled state */
  disabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Theme object (required) */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Additional CSS classes */
  className?: string;
  /** Focus handler */
  onFocus?: () => void;
  /** Blur handler */
  onBlur?: () => void;
  /** Input ref callback */
  inputRef?: RefObject<HTMLInputElement>;
  
  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Component focused state from container */
  isFocused?: boolean;
  /** Internal value state from container */
  internalValue?: string;
  /** Voice recognition listening state from container */
  isListening?: boolean;
  /** Input ref from container */
  onInputRef?: (ref: HTMLInputElement | null) => void;
}

/**
 * Pure SearchBar Component
 * 
 * Renders search bar UI without internal state management.
 * All business logic is handled by SearchBarContainer.
 */
class SearchBar extends PureComponent<ISearchBarProps> {

  static defaultProps: Partial<ISearchBarProps> = {
    placeholder: 'Search...',
    value: '',
    showClear: true,
    showIcon: true,
    showMicrophone: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    mounted: false,
    isFocused: false,
    internalValue: '',
    isListening: false,
    testId: 'search-bar',
    className: '',
  };

  /**
   * Handle form submission
   */
  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { onSearch, internalValue, value } = this.props;
    const searchValue = internalValue || value || '';
    
    if (onSearch && searchValue.trim()) {
      onSearch(searchValue.trim());
    }
  };

  /**
   * Handle input change
   */
  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, disabled } = this.props;
    
    if (!disabled && onChange) {
      onChange(e.target.value);
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (): void => {
    const { onFocus, disabled } = this.props;
    
    if (!disabled && onFocus) {
      onFocus();
    }
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (): void => {
    const { onBlur, disabled } = this.props;
    
    if (!disabled && onBlur) {
      onBlur();
    }
  };

  /**
   * Handle clear button click
   */
  private handleClearClick = (): void => {
    const { onClear, disabled } = this.props;
    
    if (!disabled && onClear) {
      onClear();
    }
  };

  /**
   * Handle microphone button click
   */
  private handleMicrophoneClick = (): void => {
    const { onMicrophone, disabled } = this.props;
    
    if (!disabled && onMicrophone) {
      onMicrophone();
    }
  };

  /**
   * Set input ref
   */
  private setInputRef = (ref: HTMLInputElement | null): void => {
    const { onInputRef } = this.props;
    
    if (onInputRef) {
      onInputRef(ref);
    }
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      placeholder = 'Search...',
      value = '',
      showClear = true,
      showIcon = true,
      showMicrophone = false,
      variant = 'default',
      size = 'md',
      disabled = false,
      loading = false,
      theme,
      testId,
      className,
      onClear,
      onMicrophone,
      mounted = false,
      isFocused = false,
      internalValue = '',
      isListening = false,
      onInputRef,
      ...restProps
    } = this.props;

    if (!theme) {
      throw new Error('SearchBar component requires a theme prop');
    }

    if (!mounted) {
      return (
        <div className={cx('search-bar-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    const displayValue = internalValue || value;
    const hasValue = displayValue.trim().length > 0;
    const showClearButton = showClear && hasValue && !disabled && !loading;
    const showLoadingSpinner = loading && !disabled;

    return (
      <div
        className={cx(
          'search-bar',
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        <form
          className={createSearchFormStyles(theme, variant, size)}
          onSubmit={this.handleSubmit}
        >
          <div className={createSearchBarContainerStyles(theme, variant, size, isFocused)}>
            {/* Search Icon */}
            {showIcon && (
              <div className={createSearchIconStyles(theme, variant, size)}>
                🔍
              </div>
            )}

            {/* Search Input */}
            <input
              ref={this.setInputRef}
              type="text"
              className={createSearchInputStyles(theme, variant, size, disabled)}
              placeholder={placeholder}
              value={displayValue}
              onChange={this.handleInputChange}
              onFocus={this.handleInputFocus}
              onBlur={this.handleInputBlur}
              disabled={disabled}
              autoComplete="off"
              aria-label="Search input"
            />

            {/* Clear Button */}
            {showClearButton && (
              <button
                type="button"
                className={createClearButtonStyles(theme, variant, size)}
                onClick={this.handleClearClick}
                disabled={disabled}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}

            {/* Loading Spinner */}
            {showLoadingSpinner && (
              <div className={createLoadingSpinnerStyles(theme, variant, size)}>
                <div className="spinner">⏳</div>
              </div>
            )}

            {/* Microphone Button */}
            {showMicrophone && (
              <button
                type="button"
                className={createMicrophoneButtonStyles(theme, variant, size, isListening)}
                onClick={this.handleMicrophoneClick}
                disabled={disabled}
                aria-label={isListening ? 'Stop voice recognition' : 'Start voice recognition'}
              >
                {isListening ? '🔴' : '🎤'}
              </button>
            )}
          </div>
        </form>
      </div>
    );
  }
}

export default SearchBar;
