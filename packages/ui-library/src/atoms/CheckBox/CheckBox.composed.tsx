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
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Container from '../Container/Container';
import Text from '../Text/Text';
import {
  createComposedCheckBoxContainerStyles,
  createComposedCheckBoxInputWrapperStyles,
  createComposedCheckBoxCheckmarkStyles,
  createComposedCheckBoxLabelStyles,
  createComposedCheckBoxLoadingOverlayStyles,
  createComposedCheckBoxLoadingSpinnerStyles
} from './CheckBox.composed.styles';

/**
 * CheckBox variant type for visual styling
 */
export type CheckBoxVariant = 'default' | 'filled' | 'outlined' | 'minimal';

/**
 * Composed CheckBox component props interface
 */
export interface IComposedCheckBoxProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Whether checkbox is checked */
  checked?: boolean;

  /** Disabled state */
  disabled?: boolean;

  /** Checkbox variant for visual styling */
  variant?: CheckBoxVariant;

  /** Checkbox size */
  size?: ComponentSize;

  /** Checkbox label */
  label?: string;

  /** Checkbox value */
  value?: string;

  /** Checkbox name */
  name?: string;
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
export class ComposedCheckBoxComponent extends PureComponent<IComposedCheckBoxProps, IComposedCheckBoxState> {
  static defaultProps: Partial<IComposedCheckBoxProps> = {
    checked: false,
    disabled: false,
    variant: 'default'
  };

  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: IComposedCheckBoxProps) {
    super(props);
    this.state = {
      hasError: false
    };
  }

  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, onValueChange, value } = this.props;
    const checked = event.target.checked;

    // Call standard onChange
    if (onChange) {
      onChange(event);
    }

    // Call enhanced onValueChange if value is provided
    if (onValueChange && value !== undefined) {
      onValueChange(value, checked);
    }
  };

  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ hasError: false });
    this.props.onFocus?.(event);
  };

  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ hasError: false });
    this.props.onBlur?.(event);
  };

  private handleClick = (event: React.MouseEvent<HTMLInputElement>): void => {
    const { disabled = false, loading = false, onClick } = this.props;

    if (!disabled && !loading && onClick) {
      onClick(event);
    }
  };

  override render(): ReactNode {
    const {
      checked = false,
      disabled = false,
      variant = 'default',
      size = 'md',
      label,
      className = '',
      testId = 'composed-checkbox',
      id,
      onClick,
      onChange,
      onValueChange,
      value,
      name,
      required = false,
      autoFocus = false,
      ariaLabel,
      ariaDescribedBy,
      theme
    } = this.props;

    const { hasError } = this.state;
    const isChecked = this.props.indeterminate ? false : checked;
    const isIndeterminate = this.props.indeterminate || false;
    const requiredAsterisk = required ? (
      <span style={{ color: theme.colors.semantic.error, marginLeft: '2px' }}>
        *
      </span>
    ) : null;

    return (
      <div className={createComposedCheckBoxContainerStyles(theme, size, disabled, hasError, false)}>
        {/* Custom checkmark */}
        <div className={createComposedCheckBoxCheckmarkStyles(theme, variant, disabled, isChecked, isIndeterminate)} />

        {/* Native input (hidden but accessible) */}
        <input
          ref={this.inputRef}
          type="checkbox"
          checked={isChecked}
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          value={value}
          name={name}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onClick={this.handleClick}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-checked={isChecked}
          aria-disabled={disabled}
          aria-invalid={hasError}
          style={{
            position: 'absolute',
            opacity: 0,
            width: 0,
            height: 0,
            pointerEvents: 'none'
          }}
        />

        {/* Label */}
        {label && (
          <Text
            as="span"
            className={createComposedCheckBoxLabelStyles(theme, size, disabled)}
          >
            {label}
            {requiredAsterisk}
          </Text>
        )}

        {/* Loading overlay */}
        {this.state.isLoading && (
          <div className={createComposedCheckBoxLoadingOverlayStyles(theme)}>
            <div className={createComposedCheckBoxLoadingSpinnerStyles(theme)} />
          </div>
        )}
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedCheckBox.displayName = 'ComposedCheckBox';

export default ComposedCheckBox;
export { ComposedCheckBox as CheckBox };
