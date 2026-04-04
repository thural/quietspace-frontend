/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

import type { IDropdownProps, IDropdownOption, IDropdownGroup } from './interfaces/IDropdown';

/**
 * Dropdown component state
 */
interface IDropdownState {
  isMounted: boolean;
  isOpen: boolean;
  isFocused: boolean;
  isPressed: boolean;
  searchTerm: string;
  filteredOptions: IDropdownOption[];
  selectedOptions: IDropdownOption[];
  highlightedIndex: number;
  internalValue: string | number | (string | number)[];
}

/**
 * Unified Dropdown Component
 * 
 * Revolutionary atomic dropdown component with all capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class Dropdown extends PureComponent<IDropdownProps, IDropdownState> {
  // State for dropdown management
  public state = {
    isMounted: false,
    isOpen: false,
    isFocused: false,
    isPressed: false,
    searchTerm: '',
    filteredOptions: [],
    selectedOptions: [],
    highlightedIndex: -1,
    internalValue: ''
  };

  private dropdownRef = React.createRef<HTMLDivElement>();
  private triggerRef = React.createRef<HTMLDivElement>();
  private menuRef = React.createRef<HTMLDivElement>();
  private searchInputRef = React.createRef<HTMLInputElement>();

  static defaultProps: Partial<IDropdownProps> = {
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    readOnly: false,
    clearable: false,
    searchable: false,
    multi: false,
    trigger: 'click',
    position: 'bottom-left',
    showArrow: true,
    closeOnSelect: true,
    closeOnOutsideClick: true,
    searchPlaceholder: 'Search...',
    noResultsText: 'No results found',
    clearText: 'Clear',
    selectAllText: 'Select all',
    showSelectAll: false,
    keyboardNavigation: true
  };

  constructor(props: IDropdownProps) {
    super(props);
    this.state = {
      isMounted: false,
      isOpen: false,
      isFocused: false,
      isPressed: false,
      searchTerm: '',
      filteredOptions: this.filterOptions(props.options || [], ''),
      selectedOptions: this.getSelectedOptions(props.value, props.options || []),
      highlightedIndex: -1,
      internalValue: props.value || props.defaultValue || (props.multi ? [] : '')
    };
  }

  /**
   * Component did mount - set up dropdown
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('mousedown', this.handleOutsideClick);
    document.addEventListener('keydown', this.handleGlobalKeyDown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IDropdownProps): void {
    const { value, options } = this.props;
    const { searchTerm } = this.state;

    if (prevProps.value !== value) {
      this.setState({
        internalValue: value || (this.props.multi ? [] : ''),
        selectedOptions: this.getSelectedOptions(value, options || [])
      });
    }

    if (prevProps.options !== options) {
      this.setState({
        filteredOptions: this.filterOptions(options || [], searchTerm),
        selectedOptions: this.getSelectedOptions(this.props.value, options || [])
      });
    }
  }

  /**
   * Component will unmount - clean up dropdown
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('mousedown', this.handleOutsideClick);
    document.removeEventListener('keydown', this.handleGlobalKeyDown);
  }

  /**
   * Get selected options from value
   */
  private getSelectedOptions = (value: any, options: IDropdownOption[]): IDropdownOption[] => {
    if (!value || !options.length) return [];

    if (Array.isArray(value)) {
      return options.filter(option => value.includes(option.value));
    }

    const option = options.find(option => option.value === value);
    return option ? [option] : [];
  };

  /**
   * Filter options based on search term
   */
  private filterOptions = (options: IDropdownOption[], searchTerm: string): IDropdownOption[] => {
    if (!searchTerm) return options;

    const lowerSearchTerm = searchTerm.toLowerCase();
    return options.filter(option => {
      const label = String(option.label).toLowerCase();
      const description = option.description ? String(option.description).toLowerCase() : '';
      return label.includes(lowerSearchTerm) || description.includes(lowerSearchTerm);
    });
  };

  /**
   * Handle outside click
   */
  private handleOutsideClick = (event: MouseEvent): void => {
    const { closeOnOutsideClick } = this.props;
    const { isOpen } = this.state;

    if (closeOnOutsideClick && isOpen && this.dropdownRef.current && !this.dropdownRef.current.contains(event.target as Node)) {
      this.closeDropdown();
    }
  };

  /**
   * Handle global key down
   */
  private handleGlobalKeyDown = (event: KeyboardEvent): void => {
    const { isOpen } = this.state;

    if (isOpen && event.key === 'Escape') {
      this.closeDropdown();
    }
  };

  /**
   * Open dropdown
   */
  private openDropdown = (): void => {
    const { disabled, loading, readOnly, onOpen } = this.props;

    if (disabled || loading || readOnly) return;

    this.setState({ isOpen: true, highlightedIndex: -1 });
    onOpen?.();
  };

  /**
   * Close dropdown
   */
  private closeDropdown = (): void => {
    const { onClose } = this.props;

    this.setState({ isOpen: false, searchTerm: '', highlightedIndex: -1 });
    onClose?.();
  };

  /**
   * Toggle dropdown
   */
  private toggleDropdown = (): void => {
    const { isOpen } = this.state;

    if (isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  };

  /**
   * Handle trigger click
   */
  private handleTriggerClick = (): void => {
    this.toggleDropdown();
  };

  /**
   * Handle trigger focus
   */
  private handleTriggerFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle trigger blur
   */
  private handleTriggerBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Handle search input change
   */
  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const searchTerm = event.target.value;
    const { options, onSearch } = this.props;

    this.setState({
      searchTerm,
      filteredOptions: this.filterOptions(options || [], searchTerm),
      highlightedIndex: -1
    });

    onSearch?.(searchTerm);
  };

  /**
   * Handle option click
   */
  private handleOptionClick = (option: IDropdownOption): void => {
    const { multi, closeOnSelect, onChange } = this.props;

    if (multi) {
      this.handleMultiSelect(option);
    } else {
      this.handleSingleSelect(option);
    }

    if (closeOnSelect) {
      this.closeDropdown();
    }
  };

  /**
   * Handle single select
   */
  private handleSingleSelect = (option: IDropdownOption): void => {
    const { onChange } = this.props;

    this.setState({
      internalValue: option.value,
      selectedOptions: [option]
    });

    onChange?.(option.value, option);
  };

  /**
   * Handle multi select
   */
  private handleMultiSelect = (option: IDropdownOption): void => {
    const { onChange } = this.props;
    const { selectedOptions } = this.state;

    const isSelected = selectedOptions.some(selected => selected.value === option.value);
    let newSelectedOptions: IDropdownOption[];

    if (isSelected) {
      newSelectedOptions = selectedOptions.filter(selected => selected.value !== option.value);
    } else {
      newSelectedOptions = [...selectedOptions, option];
    }

    const newValues = newSelectedOptions.map(opt => opt.value);

    this.setState({
      internalValue: newValues,
      selectedOptions: newSelectedOptions
    });

    onChange?.(newValues, newSelectedOptions);
  };

  /**
   * Handle clear
   */
  private handleClear = (event: React.MouseEvent): void => {
    event.stopPropagation();

    const { multi, onClear } = this.props;

    this.setState({
      internalValue: multi ? [] : '',
      selectedOptions: []
    });

    onClear?.();
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    const { isOpen, highlightedIndex, filteredOptions } = this.state;
    const { keyboardNavigation } = this.props;

    if (!keyboardNavigation || !isOpen) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.highlightNextOption(highlightedIndex, filteredOptions);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.highlightPreviousOption(highlightedIndex, filteredOptions);
        break;
      case 'Enter':
        event.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
          this.handleOptionClick(filteredOptions[highlightedIndex]);
        }
        break;
      case 'Escape':
        event.preventDefault();
        this.closeDropdown();
        break;
    }
  };

  /**
   * Highlight next option
   */
  private highlightNextOption = (currentIndex: number, options: IDropdownOption[]): void => {
    const nextIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
    this.setState({ highlightedIndex: nextIndex });
  };

  /**
   * Highlight previous option
   */
  private highlightPreviousOption = (currentIndex: number, options: IDropdownOption[]): void => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
    this.setState({ highlightedIndex: prevIndex });
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      disabled = false,
      loading = false,
      readOnly = false,
      clearable = false,
      searchable = false,
      multi = false,
      trigger = 'click',
      position = 'bottom-left',
      showArrow = true,
      maxHeight,
      maxWidth,
      emptyState,
      loadingState,
      searchPlaceholder,
      noResultsText,
      clearText,
      selectAllText,
      showSelectAll = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaExpanded,
      ariaLive = 'polite',
      triggerRender,
      optionRender,
      groupRender,
      onOpen,
      onClose,
      onChange,
      onSearch,
      onClear,
      onSelectAll
    } = this.props;

    const { isMounted, isOpen, isFocused, searchTerm, filteredOptions, selectedOptions, highlightedIndex } = this.state;

    if (!isMounted) {
      return null;
    }

    const hasValue = selectedOptions.length > 0;

    return (
      <div
        className={css`
          position: relative;
          display: inline-block;
          width: 100%;
          ${className || ''}
        `}
        data-testid={testId}
        data-component="Dropdown"
        data-variant={variant}
        data-size={size}
        data-open={isOpen}
        data-multi={multi}
        data-disabled={disabled}
        data-loading={loading}
        id={id}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-expanded={ariaExpanded !== undefined ? ariaExpanded : isOpen}
        aria-haspopup="listbox"
        aria-live={ariaLive}
        onKeyDown={this.handleKeyDown}
      >
        {/* Trigger Section */}
        <div
          ref={this.triggerRef}
          className={css`
            position: relative;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            padding: ${this.getTriggerPadding(size, theme)};
            background: ${this.getTriggerBackground(disabled, loading, theme)};
            border: 1px solid ${this.getTriggerBorder(disabled, theme)};
            border-radius: ${theme.radius.md};
            cursor: ${disabled || loading || readOnly ? 'not-allowed' : 'pointer'};
            transition: all 0.2s ease;
            
            &:hover {
              background: ${disabled || loading || readOnly ? 'none' : theme.colors.backgroundSecondary};
            }
            
            &:focus-visible {
              outline: 2px solid ${theme.colors.brand500};
              outline-offset: 2px;
            }
          `}
          onClick={this.handleTriggerClick}
          onFocus={this.handleTriggerFocus}
          onBlur={this.handleTriggerBlur}
          data-testid="dropdown-trigger"
        >
          {/* Trigger Content */}
          <div className={css`
            flex: 1;
            min-width: 0;
          `}>
            {triggerRender ? (
              triggerRender(selectedOptions, isOpen)
            ) : hasValue ? (
              multi ? (
                <div className={css`
                  display: flex;
                  flex-wrap: wrap;
                  gap: ${theme.spacing.xs};
                `}>
                  {selectedOptions.map(option => (
                    <div
                      key={option.value}
                      className={css`
                        display: flex;
                        align-items: center;
                        gap: ${theme.spacing.xs};
                        padding: ${theme.spacing.xs} ${theme.spacing.sm};
                        background: ${theme.colors.backgroundSecondary};
                        border-radius: ${theme.radius.sm};
                        font-size: ${theme.typography.fontSize.sm};
                      `}
                    >
                      <span>{option.label}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          this.handleOptionClick(option);
                        }}
                        className={css`
                          background: none;
                          border: none;
                          color: ${theme.colors.textSecondary};
                          cursor: pointer;
                          padding: 0;
                          font-size: ${theme.typography.fontSize.sm};
                          
                          &:hover {
                            color: ${theme.colors.textPrimary};
                          }
                        `}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <span className={css`
                  color: ${theme.colors.textPrimary};
                  font-size: ${theme.typography.fontSize.base};
                `}>
                  {selectedOptions[0]?.label}
                </span>
              )
            ) : (
              <span className={css`
                color: ${theme.colors.textMuted};
                font-size: ${theme.typography.fontSize.base};
              `}>
                {this.props.placeholder || 'Select...'}
              </span>
            )}
          </div>

          {/* Trigger Icons */}
          <div className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
          `}>
            {clearable && hasValue && (
              <button
                onClick={this.handleClear}
                className={css`
                  background: none;
                  border: none;
                  color: ${theme.colors.textSecondary};
                  cursor: pointer;
                  padding: ${theme.spacing.xs};
                  font-size: ${theme.typography.fontSize.sm};
                  border-radius: ${theme.radius.sm};
                  
                  &:hover {
                    color: ${theme.colors.textPrimary};
                    background: ${theme.colors.backgroundSecondary};
                  }
                `}
                data-testid="dropdown-clear"
                aria-label="Clear selection"
              >
                ×
              </button>
            )}

            {loading && (
              <div className={css`
                width: 16px;
                height: 16px;
                border: 2px solid ${theme.colors.brand500};
                border-top: 2px solid transparent;
                border-radius: 50%;
                animation: spin 1s linear infinite;
              `} />
            )}

            {showArrow && (
              <div className={css`
                transition: transform 0.2s ease;
                color: ${theme.colors.textSecondary};
                ${isOpen ? 'transform: rotate(180deg);' : ''}
              `}>
                ▼
              </div>
            )}
          </div>
        </div>

        {/* Dropdown Menu */}
        {isOpen && (
          <div
            ref={this.menuRef}
            className={css`
              position: absolute;
              top: 100%;
              left: 0;
              z-index: 1000;
              background: ${theme.colors.backgroundPrimary};
              border: 1px solid ${theme.colors.borderLight};
              border-radius: ${theme.radius.md};
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
              max-height: ${maxHeight || '300px'};
              max-width: ${maxWidth || '300px'};
              overflow-y: auto;
              ${this.getPositionStyles(position, theme)}
            `}
          >
            {/* Search Input */}
            {searchable && (
              <div className={css`
                padding: ${theme.spacing.sm};
                border-bottom: 1px solid ${theme.colors.borderLight};
              `}>
                <input
                  ref={this.searchInputRef}
                  type="text"
                  className={css`
                    width: 100%;
                    padding: ${theme.spacing.sm};
                    border: 1px solid ${theme.colors.borderMedium};
                    border-radius: ${theme.radius.sm};
                    font-size: ${theme.typography.fontSize.base};
                    background: ${theme.colors.backgroundPrimary};
                    color: ${theme.colors.textPrimary};
                    
                    &:focus {
                      outline: none;
                      border-color: ${theme.colors.brand500};
                    }
                  `}
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={this.handleSearchChange}
                  autoFocus
                  data-testid="dropdown-search"
                />
              </div>
            )}

            {/* Select All (Multi-select) */}
            {multi && showSelectAll && (
              <div className={css`
                padding: ${theme.spacing.sm};
                border-bottom: 1px solid ${theme.colors.borderLight};
              `}>
                <label className={css`
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.sm};
                  cursor: pointer;
                  font-size: ${theme.typography.fontSize.base};
                  color: ${theme.colors.textPrimary};
                `}>
                  <input
                    type="checkbox"
                    className={css`
                      margin: 0;
                    `}
                    checked={selectedOptions.length === filteredOptions.length}
                    onChange={() => onSelectAll?.()}
                  />
                  <span>{selectAllText}</span>
                </label>
              </div>
            )}

            {/* Options List */}
            <div className={css`
              max-height: ${maxHeight ? `calc(${maxHeight} - ${searchable ? '60px' : '0px'})` : '240px'};
              overflow-y: auto;
            `}>
              {filteredOptions.length === 0 ? (
                <div className={css`
                  padding: ${theme.spacing.lg};
                  text-align: center;
                  color: ${theme.colors.textMuted};
                  font-size: ${theme.typography.fontSize.base};
                `}>
                  {noResultsText}
                </div>
              ) : (
                filteredOptions.map((option, index) => (
                  <div
                    key={option.value}
                    className={css`
                      display: flex;
                      align-items: center;
                      gap: ${theme.spacing.sm};
                      padding: ${theme.spacing.sm} ${theme.spacing.md};
                      cursor: ${option.disabled ? 'not-allowed' : 'pointer'};
                      background: ${highlightedIndex === index ? theme.colors.backgroundSecondary : 'transparent'};
                      color: ${option.disabled ? theme.colors.textMuted : theme.colors.textPrimary};
                      font-size: ${theme.typography.fontSize.base};
                      transition: background 0.2s ease;
                      
                      &:hover {
                        background: ${option.disabled ? 'none' : theme.colors.backgroundSecondary};
                      }
                      
                      ${selectedOptions.some(selected => selected.value === option.value) ? `
                        background: ${theme.colors.brand500}20;
                        color: ${theme.colors.brand500};
                      ` : ''}
                    `}
                    onClick={() => !option.disabled && this.handleOptionClick(option)}
                    role="option"
                    aria-selected={selectedOptions.some(selected => selected.value === option.value)}
                    aria-disabled={option.disabled}
                    data-testid={`dropdown-option-${option.value}`}
                  >
                    {/* Multi-select Checkbox */}
                    {multi && (
                      <input
                        type="checkbox"
                        className={css`
                          margin: 0;
                        `}
                        checked={selectedOptions.some(selected => selected.value === option.value)}
                        readOnly
                      />
                    )}

                    {/* Option Icon */}
                    {option.icon && (
                      <span className={css`
                        margin-right: ${theme.spacing.sm};
                      `}>
                        {option.icon}
                      </span>
                    )}

                    {/* Option Content */}
                    <div className={css`
                      flex: 1;
                      min-width: 0;
                    `}>
                      {optionRender ? (
                        optionRender(option, index)
                      ) : (
                        <>
                          <div className={css`
                            font-weight: ${theme.typography.fontWeight.medium};
                          `}>
                            {option.label}
                          </div>
                          {option.description && (
                            <div className={css`
                              font-size: ${theme.typography.fontSize.sm};
                              color: ${theme.colors.textSecondary};
                              margin-top: ${theme.spacing.xs};
                            `}>
                              {option.description}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  /**
   * Helper methods for styling
   */
  private getTriggerPadding = (size: string, theme: any): string => {
    const sizeMap = {
      xs: theme.spacing.sm,
      sm: theme.spacing.sm,
      md: theme.spacing.md,
      lg: theme.spacing.lg,
      xl: theme.spacing.lg
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  private getTriggerBackground = (disabled: boolean, loading: boolean, theme: any): string => {
    if (disabled) return theme.colors.backgroundTertiary;
    if (loading) return theme.colors.backgroundSecondary;
    return theme.colors.backgroundPrimary;
  };

  private getTriggerBorder = (disabled: boolean, theme: any): string => {
    if (disabled) return theme.colors.borderLight;
    return theme.colors.borderMedium;
  };

  private getPositionStyles = (position: string, theme: any): string => {
    const positionMap = {
      'bottom-left': 'left: 0;',
      'bottom-right': 'right: 0;',
      'top-left': 'bottom: 100%; left: 0;',
      'top-right': 'bottom: 100%; right: 0;'
    };
    return positionMap[position as keyof typeof positionMap] || positionMap['bottom-left'];
  };
}

export default Dropdown;
