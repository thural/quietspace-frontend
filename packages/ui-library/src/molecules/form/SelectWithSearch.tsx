/**
 * SelectWithSearch Molecule - Select with search functionality
 *
 * Composes Select atom with search input and filtering capabilities,
 * including loading states and async option loading.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode, ChangeEvent, KeyboardEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import FormField from '../../atoms/form/FormField';
import FormError from '../../atoms/form/FormError';
import FormHelp from '../../atoms/form/FormHelp';

/**
 * Select option interface
 */
export interface ISelectOption {
  /** Option value */
  value: string | number;

  /** Option label */
  label: string;

  /** Option group (optional) */
  group?: string;

  /** Whether option is disabled */
  disabled?: boolean;

  /** Additional metadata */
  metadata?: Record<string, any>;
}

/**
 * Select with search props interface
 */
export interface ISelectWithSearchProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Field identifier */
  id: string;

  /** Field label */
  label?: string;

  /** Selected value */
  value?: string | number;

  /** Default value */
  defaultValue?: string | number;

  /** Available options */
  options?: ISelectOption[];

  /** Placeholder text */
  placeholder?: string;

  /** Search placeholder text */
  searchPlaceholder?: string;

  /** Component size */
  size?: ComponentSize;

  /** Whether field is disabled */
  disabled?: boolean;

  /** Whether field is required */
  required?: boolean;

  /** Whether multiple selection is allowed */
  multiple?: boolean;

  /** Maximum number of options to display */
  maxOptions?: number;

  /** Whether to show search input */
  showSearch?: boolean;

  /** Minimum characters to trigger search */
  minSearchChars?: number;

  /** Whether options are loading */
  loading?: boolean;

  /** Custom loading text */
  loadingText?: string;

  /** No options text */
  noOptionsText?: string;

  /** Error message */
  error?: string;

  /** Help text */
  helpText?: string;

  /** Async options loader */
  loadOptions?: (searchTerm: string) => Promise<ISelectOption[]>;

  /** Option filter function */
  filterOptions?: (option: ISelectOption, searchTerm: string) => boolean;

  /** Option renderer */
  renderOption?: (option: ISelectOption, isSelected: boolean) => ReactNode;

  /** Change handler */
  onChange?: (value: string | number | (string | number)[], selectedOptions: ISelectOption[]) => void;

  /** Search handler */
  onSearch?: (searchTerm: string) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Select with search state interface
 */
export interface ISelectWithSearchState {
  /** Whether dropdown is open */
  isOpen: boolean;

  /** Current search term */
  searchTerm: string;

  /** Filtered options */
  filteredOptions: ISelectOption[];

  /** Selected value(s) */
  selectedValue: string | number | (string | number)[];

  /** Whether options are loading */
  isLoading: boolean;

  /** Loading options asynchronously */
  asyncOptions: ISelectOption[];

  /** Focused option index */
  focusedIndex: number;
}

/**
 * Select With Search Component - Molecule for searchable select dropdowns
 */
class SelectWithSearch extends PureComponent<ISelectWithSearchProps, ISelectWithSearchState> {
  private dropdownRef: React.RefObject<HTMLDivElement | null> = React.createRef<HTMLDivElement>();
  private inputRef: React.RefObject<HTMLInputElement | null> = React.createRef<HTMLInputElement>();
  private searchInputRef: React.RefObject<HTMLInputElement | null> = React.createRef<HTMLInputElement>();

  constructor(props: ISelectWithSearchProps) {
    super(props);

    this.state = {
      isOpen: false,
      searchTerm: '',
      filteredOptions: props.options || [],
      selectedValue: props.value || props.defaultValue || (props.multiple ? [] : ''),
      isLoading: false,
      asyncOptions: [],
      focusedIndex: -1
    };
  }

  componentDidMount() {
    document.addEventListener('mousedown', this.handleClickOutside as unknown as EventListener);
    document.addEventListener('keydown', this.handleKeyDown as unknown as EventListener);
  }

  componentWillUnmount() {
    document.removeEventListener('mousedown', this.handleClickOutside as unknown as EventListener);
    document.removeEventListener('keydown', this.handleKeyDown as unknown as EventListener);
  }

  componentDidUpdate(prevProps: ISelectWithSearchProps) {
    // Update options if props change
    if (prevProps.options !== this.props.options) {
      this.setState({
        filteredOptions: this.props.options || []
      });
    }

    // Update value if prop changes
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.setState({ selectedValue: this.props.value });
    }
  }

  /**
   * Handle click outside to close dropdown
   */
  private handleClickOutside = (event: MouseEvent) => {
    if (this.dropdownRef.current && !this.dropdownRef.current.contains(event.target as Node)) {
      this.closeDropdown();
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: KeyboardEvent) => {
    if (!this.state.isOpen) return;

    switch (event.key) {
      case 'Escape':
        this.closeDropdown();
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.moveFocus(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.moveFocus(-1);
        break;
      case 'Enter':
        event.preventDefault();
        this.selectFocusedOption();
        break;
    }
  };

  /**
   * Move focus in dropdown
   */
  private moveFocus = (direction: number) => {
    const { filteredOptions, asyncOptions } = this.state;
    const options = asyncOptions.length > 0 ? asyncOptions : filteredOptions;
    const maxIndex = options.length - 1;

    this.setState(prevState => ({
      focusedIndex: Math.max(0, Math.min(maxIndex, prevState.focusedIndex + direction))
    }));
  };

  /**
   * Select the currently focused option
   */
  private selectFocusedOption = () => {
    const { filteredOptions, asyncOptions, focusedIndex } = this.state;
    const options = asyncOptions.length > 0 ? asyncOptions : filteredOptions;

    if (focusedIndex >= 0 && focusedIndex < options.length) {
      this.selectOption(options[focusedIndex]);
    }
  };

  /**
   * Toggle dropdown visibility
   */
  private toggleDropdown = () => {
    if (this.props.disabled) return;

    if (this.state.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  };

  /**
   * Open dropdown
   */
  private openDropdown = () => {
    this.setState({ isOpen: true }, () => {
      // Focus search input if available
      if (this.props.showSearch && this.searchInputRef.current) {
        setTimeout(() => this.searchInputRef.current?.focus(), 100);
      }
    });
  };

  /**
   * Close dropdown
   */
  private closeDropdown = () => {
    this.setState({
      isOpen: false,
      searchTerm: '',
      focusedIndex: -1,
      asyncOptions: []
    });
  };

  /**
   * Handle search input change
   */
  private handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const searchTerm = event.target.value;
    this.setState({ searchTerm });

    if (this.props.onSearch) {
      this.props.onSearch(searchTerm);
    }

    this.filterOptions(searchTerm);
    this.loadAsyncOptions(searchTerm);
  };

  /**
   * Filter options based on search term
   */
  private filterOptions = (searchTerm: string) => {
    const { options = [], filterOptions, minSearchChars = 1 } = this.props;

    if (searchTerm.length < minSearchChars) {
      this.setState({ filteredOptions: options });
      return;
    }

    let filtered = options;

    if (filterOptions) {
      filtered = options.filter(option => filterOptions(option, searchTerm));
    } else {
      // Default filtering - case-insensitive substring match
      const lowerSearch = searchTerm.toLowerCase();
      filtered = options.filter(option =>
        option.label.toLowerCase().includes(lowerSearch) ||
        String(option.value).toLowerCase().includes(lowerSearch)
      );
    }

    this.setState({ filteredOptions: filtered, focusedIndex: 0 });
  };

  /**
   * Load options asynchronously
   */
  private loadAsyncOptions = async (searchTerm: string) => {
    const { loadOptions, minSearchChars = 1 } = this.props;

    if (!loadOptions || searchTerm.length < minSearchChars) {
      return;
    }

    this.setState({ isLoading: true });

    try {
      const asyncOptions = await loadOptions(searchTerm);
      this.setState({
        asyncOptions,
        isLoading: false,
        focusedIndex: 0
      });
    } catch (error) {
      console.error('Failed to load options:', error);
      this.setState({ isLoading: false });
    }
  };

  /**
   * Select an option
   */
  private selectOption = (option: ISelectOption) => {
    const { multiple, onChange } = this.props;

    if (multiple) {
      const currentValues = Array.isArray(this.state.selectedValue)
        ? this.state.selectedValue
        : [];
      const newValues = currentValues.includes(option.value)
        ? currentValues.filter(v => v !== option.value)
        : [...currentValues, option.value];

      this.setState({ selectedValue: newValues });

      if (onChange) {
        const selectedOptions = this.getSelectedOptions(newValues);
        onChange(newValues, selectedOptions);
      }
    } else {
      this.setState({ selectedValue: option.value });
      this.closeDropdown();

      if (onChange) {
        onChange(option.value, [option]);
      }
    }
  };

  /**
   * Get selected options objects
   */
  private getSelectedOptions = (values: string | number | (string | number)[]): ISelectOption[] => {
    const { options = [] } = this.props;
    const valueArray = Array.isArray(values) ? values : [values];

    return options.filter(option => valueArray.includes(option.value));
  };

  /**
   * Get display text for selected values
   */
  private getDisplayText = (): string => {
    const { placeholder = 'Select an option', multiple } = this.props;
    const { selectedValue } = this.state;

    if (!selectedValue || (Array.isArray(selectedValue) && selectedValue.length === 0)) {
      return placeholder;
    }

    const selectedOptions = this.getSelectedOptions(selectedValue);

    if (selectedOptions.length === 0) {
      return placeholder;
    }

    if (multiple) {
      return selectedOptions.length === 1
        ? selectedOptions[0].label
        : `${selectedOptions.length} selected`;
    }

    return selectedOptions[0].label;
  };

  /**
   * Render dropdown options
   */
  private renderOptions = (): ReactNode => {
    const { maxOptions, noOptionsText = 'No options available', loadingText = 'Loading...' } = this.props;
    const { filteredOptions, asyncOptions, isLoading, focusedIndex } = this.state;

    const options = asyncOptions.length > 0 ? asyncOptions : filteredOptions;
    const displayOptions = maxOptions ? options.slice(0, maxOptions) : options;

    if (isLoading) {
      return (
        <div className="select-option select-loading" style={{
          padding: '0.5rem 0.75rem',
          color: this.props.theme.colors.text.secondary,
          textAlign: 'center'
        }}>
          {loadingText}
        </div>
      );
    }

    if (displayOptions.length === 0) {
      return (
        <div className="select-option select-no-options" style={{
          padding: '0.5rem 0.75rem',
          color: this.props.theme.colors.text.secondary,
          textAlign: 'center'
        }}>
          {noOptionsText}
        </div>
      );
    }

    return displayOptions.map((option, index) => {
      const isSelected = Array.isArray(this.state.selectedValue)
        ? this.state.selectedValue.includes(option.value)
        : this.state.selectedValue === option.value;

      const isFocused = index === focusedIndex;

      return (
        <div
          key={`${option.value}-${index}`}
          className={cx('select-option', {
            'selected': isSelected,
            'focused': isFocused,
            'disabled': option.disabled
          })}
          style={{
            padding: '0.5rem 0.75rem',
            cursor: option.disabled ? 'not-allowed' : 'pointer',
            backgroundColor: isSelected ? this.props.theme.colors.brand[300] :
              isFocused ? this.props.theme.colors.background.tertiary : 'transparent',
            opacity: option.disabled ? 0.5 : 1
          }}
          onClick={() => !option.disabled && this.selectOption(option)}
        >
          {this.props.renderOption ? this.props.renderOption(option, isSelected) : option.label}
        </div>
      );
    });
  };

  public override render(): ReactNode {
    const {
      id,
      label,
      size,
      disabled,
      required,
      showSearch = true,
      searchPlaceholder = 'Search...',
      error,
      helpText,
      className = '',
      testId
    } = this.props;

    const { isOpen, searchTerm } = this.state;

    return (
      <div
        ref={this.dropdownRef}
        className={cx('select-with-search', className)}
        data-testid={testId}
      >
        <FormField
          id={id}
          label={label}
          value={this.getDisplayText()}
          placeholder=""
          size={size}
          disabled={disabled}
          required={required}
          error={error}
          helpText={helpText}
          rightAdornment={
            <button
              type="button"
              className="select-toggle"
              onClick={this.toggleDropdown}
              disabled={disabled}
              style={{
                border: 'none',
                background: 'transparent',
                cursor: disabled ? 'not-allowed' : 'pointer',
                padding: '0.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              aria-expanded={isOpen}
              aria-haspopup="listbox"
            >
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 20 20"
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease-in-out'
                }}
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          }
          theme={this.props.theme}
        />

        {isOpen && (
          <div
            className="select-dropdown"
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: '#ffffff',
              border: `1px solid ${this.props.theme.colors.border}`,
              borderRadius: this.props.theme.radius.md,
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              zIndex: 1000,
              maxHeight: '200px',
              overflowY: 'auto'
            }}
          >
            {showSearch && (
              <div
                className="select-search"
                style={{
                  padding: '0.5rem',
                  borderBottom: `1px solid ${this.props.theme.colors.border}`
                }}
              >
                <input
                  ref={this.searchInputRef}
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={this.handleSearchChange}
                  style={{
                    width: '100%',
                    padding: '0.375rem 0.5rem',
                    border: `1px solid ${this.props.theme.colors.border}`,
                    borderRadius: this.props.theme.radius.sm,
                    fontSize: this.props.theme.typography.fontSize.sm
                  }}
                />
              </div>
            )}

            <div
              className="select-options"
              role="listbox"
              style={{ maxHeight: showSearch ? '160px' : '200px', overflowY: 'auto' }}
            >
              {this.renderOptions()}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default SelectWithSearch;
