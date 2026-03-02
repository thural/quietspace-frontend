import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IDropdownProps, IDropdownState, IDropdownOption, IDropdownGroup } from './interfaces/IDropdown';
import {
  createDropdownStyles,
  createResponsiveStyles,
  createDropdownAnimations
} from './styles/Dropdown.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Dropdown Component
 * 
 * Enterprise-grade dropdown component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Dropdown extends React.PureComponent<IDropdownProps, IDropdownState> {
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
    ariaLive: 'polite'
  };

  private dropdownRef = React.createRef<HTMLDivElement>();
  private triggerRef = React.createRef<HTMLDivElement>();
  private menuRef = React.createRef<HTMLDivElement>();
  private searchInputRef = React.createRef<HTMLInputElement>();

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
   * Render trigger content
   */
  private renderTriggerContent = (): ReactNode => {
    const { placeholder, multi, triggerRender } = this.props;
    const { selectedOptions } = this.state;

    if (triggerRender) {
      return triggerRender(selectedOptions, this.state.isOpen);
    }

    if (selectedOptions.length === 0) {
      return <Text className="dropdown-placeholder">{placeholder || 'Select...'}</Text>;
    }

    if (multi) {
      return (
        <Container variant="default" className="dropdown-multi-value">
          {selectedOptions.map(option => (
            <Container key={option.value} variant="default" className="dropdown-multi-item">
              <Text variant="body2">{option.label}</Text>
              <Button
                variant="ghost"
                size="xs"
                theme={this.props.theme}
                className="dropdown-multi-item-remove"
                onClick={(e) => this.handleOptionClick(option)}
              >
                ×
              </Button>
            </Container>
          ))}
        </Container>
      );
    }

    return <Text className="dropdown-value">{selectedOptions[0].label}</Text>;
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Dropdown Error
        </Text>

        <Text variant="body2" className={css`margin: 0 0 ${theme.spacing.md} 0; font-size: ${theme.typography.fontSize.base};`}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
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
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isOpen, isFocused, searchTerm, filteredOptions, selectedOptions } = this.state;

    if (!isMounted) {
      return null;
    }

    const hasValue = selectedOptions.length > 0;

    const dropdownStyles = createDropdownStyles(theme, {
      variant,
      size,
      disabled,
      loading,
      open: isOpen,
      multi,
      searchable,
      hasValue,
      position
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createDropdownAnimations();

    return (
      <div className={css`${dropdownStyles} ${responsiveStyles} ${animations}`}>
        <div ref={this.dropdownRef} className={css`dropdown-container ${className || ''}`}>
          <div ref={this.triggerRef} className="dropdown-trigger-wrapper">
            <Button
              variant="ghost"
              size={size}
              theme={theme}
              className="dropdown-trigger"
              onClick={this.handleTriggerClick}
              onFocus={this.handleTriggerFocus}
              onBlur={this.handleTriggerBlur}
              disabled={disabled || loading || readOnly}
              data-testid={testId}
              id={id}
              aria-label={ariaLabel}
              aria-describedby={ariaDescribedBy}
              aria-expanded={ariaExpanded !== undefined ? ariaExpanded : isOpen}
              aria-haspopup="listbox"
              aria-live={ariaLive}
            >
              <Container variant="default" className="dropdown-trigger-content">
                {this.renderTriggerContent()}
              </Container>

              <Container variant="default" className="dropdown-trigger-icons">
                {clearable && hasValue && (
                  <Button
                    variant="ghost"
                    size="xs"
                    theme={theme}
                    className="dropdown-clear"
                    onClick={this.handleClear}
                  >
                    ×
                  </Button>
                )}

                {loading && (
                  <Text variant="body2" className="dropdown-loading">⟳</Text>
                )}

                {showArrow && (
                  <Text variant="body2" className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>
                    ▼
                  </Text>
                )}
              </Container>
            </Button>
          </div>

          {isOpen && (
            <div
              ref={this.menuRef}
              className="dropdown-menu"
              style={{
                maxHeight: maxHeight || undefined,
                maxWidth: maxWidth || undefined
              }}
              role="listbox"
              aria-orientation="vertical"
            >
              {searchable && (
                <Container variant="default" className="dropdown-search">
                  <input
                    ref={this.searchInputRef}
                    type="text"
                    className="dropdown-search-input"
                    placeholder={searchPlaceholder}
                    value={searchTerm}
                    onChange={this.handleSearchChange}
                    autoFocus
                  />
                </Container>
              )}

              {multi && showSelectAll && (
                <Container variant="default" className="dropdown-select-all">
                  <label className="dropdown-select-all-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedOptions.length === filteredOptions.length}
                      onChange={() => {/* Handle select all */ }}
                    />
                    <Text variant="body2">{selectAllText}</Text>
                  </label>
                </Container>
              )}

              <Container variant="default" className="dropdown-content">
                {filteredOptions.length === 0 ? (
                  <Container variant="default" className="dropdown-no-results">
                    <Text variant="body2">{noResultsText}</Text>
                  </Container>
                ) : (
                  filteredOptions.map((option, index) => (
                    <Button
                      key={option.value}
                      variant="ghost"
                      size="sm"
                      theme={theme}
                      className={`dropdown-option ${selectedOptions.some(selected => selected.value === option.value) ? 'selected' : ''
                        } ${option.disabled ? 'disabled' : ''}`}
                      onClick={() => !option.disabled && this.handleOptionClick(option)}
                      role="option"
                      aria-selected={selectedOptions.some(selected => selected.value === option.value)}
                      aria-disabled={option.disabled}
                    >
                      {multi && (
                        <input
                          type="checkbox"
                          className="dropdown-option-checkbox"
                          checked={selectedOptions.some(selected => selected.value === option.value)}
                          readOnly
                        />
                      )}

                      {option.icon && (
                        <Text variant="body2" className="dropdown-option-icon">{option.icon}</Text>
                      )}

                      <Container variant="default" className="dropdown-option-content">
                        <Container variant="default" className="dropdown-option-label">
                          <Text variant="body2">{option.label}</Text>
                        </Container>
                        {option.description && (
                          <Container variant="default" className="dropdown-option-description">
                            <Text variant="body2">{option.description}</Text>
                          </Container>
                        )}
                      </Container>
                    </Button>
                  ))
                )}
              </Container>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default Dropdown;
