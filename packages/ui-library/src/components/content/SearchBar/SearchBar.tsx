
import React from 'react';
import { cx, css } from '@emotion/css';
import { BaseClassComponent } from '../../base/BaseClassComponent';
import {
  createSearchBarContainerStyles,
  createSearchInputStyles,
  createSearchIconStyles,
  createClearButtonStyles,
  createMicrophoneButtonStyles,
  createLoadingSpinnerStyles
} from './styles/SearchBar.styles';
import { ISearchBarProps, ISearchBarState } from './interfaces';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Enterprise SearchBar Component
 * 
 * A reusable search bar component extracted from search feature implementations.
 * Follows enterprise patterns with class-based architecture and theme integration.
 * 
 * @example
 * ```tsx
 * <SearchBar 
 *   placeholder="Search..."
 *   value={searchValue}
 *   onChange={setSearchValue}
 *   onSearch={handleSearch}
 *   showClear={true}
 *   variant="default"
 * />
 * ```
 */
export class SearchBar extends BaseClassComponent<ISearchBarProps, ISearchBarState> {
  private inputRef = React.createRef<HTMLInputElement>();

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
  };

  protected override getInitialState(): Partial<ISearchBarState> {
    return {
      isFocused: false,
      internalValue: this.props.value || '',
      isListening: false,
      mounted: false
    };
  }

  /**
   * Handle input focus
   */
  private handleFocus = (): void => {
    this.safeSetState({ isFocused: true });
  };

  /**
   * Handle input blur
   */
  private handleBlur = (): void => {
    this.safeSetState({ isFocused: false });
  };

  /**
   * Handle input change
   */
  private handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    const value = e.target.value;

    this.safeSetState({ internalValue: value });
    onChange?.(value);
  };

  /**
   * Handle search submit
   */
  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { onSearch } = this.props;
    const { internalValue } = this.state;

    onSearch?.(internalValue);
  };

  /**
   * Handle clear search
   */
  private handleClear = (): void => {
    const { onClear, onChange } = this.props;

    this.safeSetState({ internalValue: '' });
    onChange?.('');
    onClear?.();
  };

  /**
   * Handle microphone toggle
   */
  private handleMicrophone = (): void => {
    const { onMicrophone } = this.props;

    this.safeSetState(prev => ({ isListening: !prev.isListening }));
    onMicrophone?.();
  };

  protected override onMount(): void {
    super.onMount();
    this.safeSetState({ mounted: true });
  }

  protected override renderContent(): React.ReactNode {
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
      className,
      testId,
      theme
    } = this.props;
    const { internalValue, isFocused, isListening } = this.state;

    const showClearButton = showClear && internalValue.length > 0 && !loading;
    const showMicrophoneButton = showMicrophone && !loading;

    const containerStyles = createSearchBarContainerStyles(theme, { variant, size });
    const inputStyles = createSearchInputStyles(theme, size, {
      showIcon,
      showClear: showClearButton,
      showMicrophone: showMicrophoneButton,
      isListening
    });
    const iconStyles = createSearchIconStyles(theme, size);
    const clearButtonStyles = createClearButtonStyles(theme, size);
    const microphoneButtonStyles = createMicrophoneButtonStyles(theme, size);
    const loadingSpinnerStyles = createLoadingSpinnerStyles(theme, size);

    return (
      <div
        className={cx(containerStyles, className)}
        data-testid={testId}
      >
        {showIcon && (
          <span
            className={iconStyles}
            aria-hidden="true"
          >
            🔍
          </span>
        )}

        <form onSubmit={this.handleSubmit} className={css`width: 100%;`}>
          <input
            ref={this.inputRef}
            type="text"
            value={internalValue}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            placeholder={placeholder}
            disabled={disabled}
            className={inputStyles}
            data-testid="search-input"
          />
        </form>

        {loading && (
          <div
            className={loadingSpinnerStyles}
            aria-label="Loading"
          />
        )}

        {showMicrophoneButton && (
          <button
            type="button"
            onClick={this.handleMicrophone}
            className={cx(microphoneButtonStyles, isListening ? 'listening' : '')}
            aria-label={isListening ? 'Stop listening' : 'Start voice search'}
            data-testid="microphone-button"
          >
            🎤
          </button>
        )}

        {showClearButton && (
          <button
            type="button"
            onClick={this.handleClear}
            className={clearButtonStyles}
            aria-label="Clear search"
            data-testid="clear-button"
          >
            ✕
          </button>
        )}
      </div>
    );
  }
}
