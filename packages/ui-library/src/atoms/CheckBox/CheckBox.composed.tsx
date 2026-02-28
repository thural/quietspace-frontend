/**
 * Composed CheckBox Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Container, Text, Button)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent, FocusEvent, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Container from '../Container/Container';
import Text from '../Text/Text';

/**
 * CheckBox variant type for visual styling
 */
export type CheckBoxVariant = 'default' | 'filled' | 'outlined' | 'minimal';

/**
 * Composed CheckBox component props interface
 */
export interface IComposedCheckBoxProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Whether checkbox is checked */
  checked?: boolean;

  /** Checkbox value */
  value?: string;

  /** Checkbox name */
  name?: string;

  /** Checkbox label */
  label?: string;

  /** Checkbox variant for visual styling */
  variant?: CheckBoxVariant;

  /** Checkbox size */
  size?: ComponentSize;

  /** Disabled state */
  disabled?: boolean;

  /** Error state */
  error?: boolean;

  /** Required state */
  required?: boolean;

  /** Auto-focus state */
  autoFocus?: boolean;

  /** Indeterminate state */
  indeterminate?: boolean;

  /** Whether checkbox is in loading state */
  loading?: boolean;

  /** Change handler */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;

  /** Value change handler (enhanced) */
  onValueChange?: (value: string, checked: boolean) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Click handler */
  onClick?: (event: MouseEvent<HTMLInputElement>) => void;

  /** Accessibility attributes */
  ariaLabel?: string;
  ariaDescribedBy?: string;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLInputElement>;
}

/**
 * Composed CheckBox Component State
 */
interface IComposedCheckBoxState {
  /** Whether checkbox is focused */
  isFocused?: boolean;

  /** Whether checkbox has error */
  hasError?: boolean;

  /** Whether checkbox is in loading state */
  isLoading?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Composed CheckBox Component - Forward Ref Wrapper
 */
const ComposedCheckBox = forwardRef<HTMLInputElement, IComposedCheckBoxProps>(
  (props, ref) => {
    return <ComposedCheckBoxComponent {...props} forwardedRef={ref as RefObject<HTMLInputElement>} />;
  }
);

/**
 * Composed CheckBox Component Class
 * 
 * Demonstrates atomic composition by using Container and Text atoms
 * instead of implementing everything in one large component.
 */
class ComposedCheckBoxComponent extends PureComponent<IComposedCheckBoxProps, IComposedCheckBoxState> {
  static displayName = 'ComposedCheckBox';

  static defaultProps: Partial<IComposedCheckBoxProps> = {
    checked: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    error: false,
    required: false,
    autoFocus: false,
    indeterminate: false,
    loading: false,
    className: '',
    testId: 'composed-checkbox'
  };

  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: IComposedCheckBoxProps) {
    super(props);

    this.state = {
      isFocused: false,
      hasError: props.error || false,
      isLoading: props.loading || false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle with validation
   */
  componentDidMount(): void {
    this.validateProps();
    this.updateIndeterminate();
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IComposedCheckBoxProps): void {
    // Update error state if error prop changed
    if (prevProps.error !== this.props.error) {
      this.setState({ hasError: this.props.error || false });
    }

    // Update loading state if loading prop changed
    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }

    // Update indeterminate property
    if (prevProps.indeterminate !== this.props.indeterminate) {
      this.updateIndeterminate();
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('CheckBox component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('CheckBox component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: '16px',
      sm: '20px',
      md: '24px',
      lg: '28px',
      xl: '32px'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Gets container styles
   * @returns {React.CSSProperties} Container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, size = 'md', disabled } = this.props;
    const { isFocused, hasError } = this.state;

    return {
      display: 'inline-flex',
      alignItems: 'center',
      gap: theme.spacing?.sm || '8px',
      position: 'relative',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      ...(hasError && {
        color: theme.colors?.semantic?.error || '#dc3545'
      }),
      ...(isFocused && !disabled && {
        outline: `2px solid ${theme.colors?.brand?.[300] || '#007bff'}`,
        outlineOffset: '2px',
        borderRadius: theme.radius?.sm || '4px'
      })
    };
  };

  /**
   * Gets input wrapper styles
   * @returns {React.CSSProperties} Input wrapper styles
   */
  private getInputWrapperStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { variant = 'default', size = 'md', disabled, error } = this.props;
    const { hasError } = this.state;

    const checkboxSize = this.getSizeValue(size);

    return {
      width: checkboxSize,
      height: checkboxSize,
      borderRadius: theme.radius?.sm || '4px',
      position: 'relative',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: `all ${theme.animation?.duration?.fast || '0.2s'} ${theme.animation?.easing?.ease || 'ease'}`,
      border: this.getVariantBorder(variant, theme),
      backgroundColor: this.getVariantBackground(variant, theme),
      ...(hasError && {
        borderColor: theme.colors?.semantic?.error || '#dc3545',
        backgroundColor: hasError ? (theme.colors?.semantic?.error || '#dc3545') : undefined
      }),
      ...(disabled && {
        cursor: 'not-allowed',
        opacity: 0.6
      })
    };
  };

  /**
   * Gets variant border styles
   * @param {CheckBoxVariant} variant - Checkbox variant
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} Border style
   */
  private getVariantBorder = (variant: CheckBoxVariant, theme: ThemeTokens): string => {
    const borderMap: Record<CheckBoxVariant, string> = {
      default: `2px solid ${theme.colors?.border?.medium || '#dee2e6'}`,
      filled: '2px solid transparent',
      outlined: `2px solid ${theme.colors?.border?.medium || '#dee2e6'}`,
      minimal: `1px solid ${theme.colors?.border?.light || '#e9ecef'}`
    };
    return borderMap[variant] || borderMap.default;
  };

  /**
   * Gets variant background styles
   * @param {CheckBoxVariant} variant - Checkbox variant
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} Background style
   */
  private getVariantBackground = (variant: CheckBoxVariant, theme: ThemeTokens): string => {
    const bgMap: Record<CheckBoxVariant, string> = {
      default: theme.colors?.background?.primary || '#ffffff',
      filled: theme.colors?.background?.secondary || '#f8f9fa',
      outlined: 'transparent',
      minimal: 'transparent'
    };
    return bgMap[variant] || bgMap.default;
  };

  /**
   * Gets input styles
   * @returns {React.CSSProperties} Input styles
   */
  private getInputStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { variant = 'default', size = 'md', disabled } = this.props;
    const { hasError } = this.state;

    const checkboxSize = this.getSizeValue(size);

    return {
      width: checkboxSize,
      height: checkboxSize,
      borderRadius: theme.radius?.sm || '4px',
      position: 'relative',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: `all ${theme.animation?.duration?.fast || '0.2s'} ${theme.animation?.easing?.ease || 'ease'}`,
      appearance: 'none',
      WebkitAppearance: 'none',
      MozAppearance: 'none',
      ...(hasError && {
        borderColor: theme.colors?.semantic?.error || '#dc3545'
      }),
      ...(disabled && {
        cursor: 'not-allowed',
        opacity: 0.6
      })
    };
  };

  /**
   * Gets checkmark styles
   * @returns {React.CSSProperties} Checkmark styles
   */
  private getCheckmarkStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { variant = 'default', disabled } = this.props;

    return {
      content: '""',
      position: 'absolute',
      top: '50%',
      left: '50%',
      width: '40%',
      height: '60%',
      border: `solid ${theme.colors?.text?.inverse || '#ffffff'}`,
      borderWidth: '0 2px 2px 0',
      transform: 'translate(-50%, -60%) rotate(45deg) scale(0)',
      transition: `transform ${theme.animation?.duration?.fast || '0.2s'} ${theme.animation?.easing?.ease || 'ease'}`,
      ...(disabled && {
        opacity: 0.6
      })
    };
  };

  /**
   * Gets checked checkmark styles
   * @returns {React.CSSProperties} Checked checkmark styles
   */
  private getCheckedCheckmarkStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { variant = 'default', disabled } = this.props;

    return {
      transform: 'translate(-50%, -60%) rotate(45deg) scale(1)',
      ...(disabled && {
        opacity: 0.6
      })
    };
  };

  /**
   * Gets indeterminate checkmark styles
   * @returns {React.CSSProperties} Indeterminate checkmark styles
   */
  private getIndeterminateCheckmarkStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { disabled } = this.props;

    return {
      width: '40%',
      height: '2px',
      border: 'none',
      backgroundColor: theme.colors?.text?.inverse || '#ffffff',
      transform: 'translate(-50%, -50%) scale(1)',
      ...(disabled && {
        opacity: 0.6
      })
    };
  };

  /**
   * Gets label styles
   * @returns {React.CSSProperties} Label styles
   */
  private getLabelStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { size = 'md', disabled } = this.props;

    const fontSizeMap: Record<ComponentSize, string> = {
      xs: theme.typography?.fontSize?.xs || '12px',
      sm: theme.typography?.fontSize?.sm || '13px',
      md: theme.typography?.fontSize?.sm || '13px',
      lg: theme.typography?.fontSize?.base || '16px',
      xl: theme.typography?.fontSize?.base || '16px'
    };

    return {
      fontSize: fontSizeMap[size || 'md'] || fontSizeMap.md,
      fontWeight: theme.typography?.fontWeight?.medium || '500',
      color: disabled ? (theme.colors?.text?.secondary || '#6c757d') : (theme.colors?.text?.primary || '#212529'),
      cursor: disabled ? 'not-allowed' : 'pointer',
      userSelect: 'none'
    };
  };

  /**
   * Gets loading overlay styles
   * @returns {React.CSSProperties} Loading overlay styles
   */
  private getLoadingOverlayStyles = (): React.CSSProperties => {
    const theme = this.getTheme();

    return {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.6)',
      borderRadius: '50%',
      pointerEvents: 'none'
    };
  };

  /**
   * Gets loading spinner styles
   * @returns {React.CSSProperties} Loading spinner styles
   */
  private getLoadingSpinnerStyles = (): React.CSSProperties => {
    const theme = this.getTheme();

    return {
      width: '60%',
      height: '60%',
      border: `2px solid ${theme.colors?.text?.secondary || '#6c757d'}`,
      borderTopColor: 'transparent',
      borderRadius: '50%',
      transform: 'translate(-50%, -50%)',
      animation: 'spin 1s linear infinite'
    };
  };

  /**
   * Updates indeterminate property on input element
   */
  private updateIndeterminate = (): void => {
    if (this.inputRef.current) {
      this.inputRef.current.indeterminate = this.props.indeterminate || false;
    }
  };

  /**
   * Handles change events
   * @param {ChangeEvent} event - Change event
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange, onValueChange, value } = this.props;
    const checked = event.target.checked;

    // Call standard onChange
    onChange?.(event);

    // Call enhanced onValueChange if value is provided
    if (onValueChange && value !== undefined) {
      onValueChange(value, checked);
    }
  };

  /**
   * Handles focus events
   * @param {FocusEvent} event - Focus event
   */
  private handleFocus = (event: FocusEvent<HTMLInputElement>): void => {
    this.setState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handles blur events
   * @param {FocusEvent} event - Blur event
   */
  private handleBlur = (event: FocusEvent<HTMLInputElement>): void => {
    this.setState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handles click events
   * @param {MouseEvent} event - Click event
   */
  private handleClick = (event: MouseEvent<HTMLInputElement>): void => {
    this.props.onClick?.(event);
  };

  /**
   * Renders checkbox input
   * @returns {ReactNode} Input element
   */
  private renderInput = (): ReactNode => {
    const {
      checked = false,
      value,
      name,
      disabled = false,
      required = false,
      autoFocus = false,
      ariaLabel,
      ariaDescribedBy
    } = this.props;

    const { hasError } = this.state;
    const isChecked = this.props.indeterminate ? false : checked;
    const isIndeterminate = this.props.indeterminate || false;

    return React.createElement('div', {
      style: this.getInputWrapperStyles()
    }, [
      // Custom checkmark
      React.createElement('div', {
        style: {
          ...this.getCheckmarkStyles(),
          ...(isChecked && this.getCheckedCheckmarkStyles()),
          ...(isIndeterminate && this.getIndeterminateCheckmarkStyles())
        }
      }),

      // Native input (hidden but accessible)
      React.createElement('input', {
        ref: this.inputRef,
        type: 'checkbox',
        checked: isChecked,
        disabled: disabled,
        required: required,
        autoFocus: autoFocus,
        value: value,
        name: name,
        onChange: this.handleChange,
        onFocus: this.handleFocus,
        onBlur: this.handleBlur,
        onClick: this.handleClick,
        'aria-label': ariaLabel,
        'aria-describedby': ariaDescribedBy,
        'aria-checked': isChecked,
        'aria-disabled': disabled,
        'aria-invalid': hasError,
        style: {
          position: 'absolute',
          opacity: 0,
          width: 0,
          height: 0,
          pointerEvents: 'none'
        }
      })
    ]);
  };

  /**
   * Renders checkbox label
   * @returns {ReactNode} Label element
   */
  private renderLabel = (): ReactNode => {
    const { label, required } = this.props;

    if (!label) return null;

    const requiredAsterisk = required ? (
      React.createElement('span', {
        style: { color: this.getTheme().colors?.semantic?.error || '#dc3545', marginLeft: '2px' }
      }, '*')
    ) : null;

    return React.createElement(Text, {
      as: 'span',
      style: this.getLabelStyles()
    }, [label, requiredAsterisk]);
  };

  /**
   * Renders loading overlay
   * @returns {ReactNode} Loading overlay
   */
  private renderLoadingOverlay = (): ReactNode => {
    if (!this.state.isLoading) return null;

    return React.createElement('div', {
      style: this.getLoadingOverlayStyles()
    }, [
      React.createElement('div', {
        style: this.getLoadingSpinnerStyles()
      })
    ]);
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered checkbox element
   */
  public render(): React.ReactNode {
    const {
      className = '',
      testId = 'composed-checkbox',
      theme,
      ...rest
    } = this.props;

    return React.createElement(Container, {
      className: cx('composed-checkbox', className),
      style: this.getContainerStyles(),
      testId: testId
    }, [
      // Checkbox input with custom styling
      this.renderInput(),

      // Label
      this.renderLabel(),

      // Loading overlay
      this.renderLoadingOverlay()
    ]);
  }
}

// Set display name for forwardRef wrapper
ComposedCheckBox.displayName = 'ComposedCheckBox';

export default ComposedCheckBox;
export { ComposedCheckBox as CheckBox };
