/**
 * Refactored Button Component - DRY Principle Implementation
 * 
 * Consolidates all button variants using BaseEnterpriseComponent to eliminate
 * code duplication and provide consistent enterprise patterns.
 * 
 * Replaces: Button.tsx, ButtonClass.tsx, ButtonClassNew.tsx, Button.unified.tsx
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - DRY Refactored
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import { BaseEnterpriseComponent, IBaseEnterpriseProps, IBaseEnterpriseState } from '../base/BaseEnterpriseComponent';
import { SizeUtils } from '../utils/SizeUtils';
import { ThemeValidator } from '../../molecules/validation/ThemeValidator';
import { DefaultPropsFactory } from '../props/DefaultPropsFactory';
import { createButtonStyles } from './Button.styles';

/**
 * Button variant options
 */
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark';

/**
 * Button type options
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Refactored Button Props Interface
 */
export interface IRefactoredButtonProps extends IBaseEnterpriseProps {
  /** Button variant */
  variant?: ButtonVariant;

  /** Button size */
  size?: ComponentSize;

  /** Whether button is full width */
  fullWidth?: boolean;

  /** Whether button has rounded corners */
  rounded?: boolean;

  /** Whether button is outlined */
  outlined?: boolean;

  /** Whether button has gradient background */
  gradient?: boolean;

  /** Whether button is in loading state */
  loading?: boolean;

  /** Whether button is disabled */
  disabled?: boolean;

  /** Button type */
  type?: ButtonType;

  /** Button click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;

  /** Button children */
  children?: ReactNode;

  /** Start icon/adornment */
  startAdornment?: ReactNode;

  /** End icon/adornment */
  endAdornment?: ReactNode;

  /** Whether to show loading spinner */
  showSpinner?: boolean;

  /** Forwarded ref */
  forwardedRef?: RefObject<HTMLButtonElement>;
}

/**
 * Refactored Button State Interface
 */
export interface IRefactoredButtonState extends IBaseEnterpriseState {
  /** Whether button is currently pressed */
  isPressed?: boolean;

  /** Whether button is currently hovered */
  isHovered?: boolean;

  /** Whether button is currently focused */
  isFocused?: boolean;

  /** Internal loading state */
  isInternalLoading?: boolean;
}

/**
 * Refactored Button Component - Forward Ref Wrapper
 */
const RefactoredButton = forwardRef<HTMLButtonElement, IRefactoredButtonProps>(
  (props, ref) => {
    return <RefactoredButtonComponent {...props} forwardedRef={ref as RefObject<HTMLButtonElement>} />;
  }
);

/**
 * Refactored Button Component Class
 * 
 * Enterprise-grade button component that extends BaseEnterpriseComponent
 * to eliminate DRY violations and provide consistent patterns.
 */
class RefactoredButtonComponent extends BaseEnterpriseComponent<
  IRefactoredButtonProps,
  IRefactoredButtonState
> {
  static displayName = 'RefactoredButton';

  static defaultProps = DefaultPropsFactory.createButtonDefaults({
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    rounded: false,
    outlined: false,
    gradient: false,
    loading: false,
    disabled: false,
    type: 'button',
    showSpinner: true
  });

  constructor(props: IRefactoredButtonProps) {
    super(props);
    this.state = {
      mounted: false,
      hasError: false,
      error: null,
      errorInfo: null,
      isPressed: false,
      isHovered: false,
      isFocused: false,
      isInternalLoading: false
    };
  }

  /**
   * Validate component props
   */
  protected validateProps(): void {
    const { variant, size, type } = this.props;

    // Validate theme
    this.getTheme();

    // Validate variant
    const allowedVariants: ButtonVariant[] = ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'light', 'dark'];
    if (variant && !allowedVariants.includes(variant as ButtonVariant)) {
      throw new Error(`RefactoredButton: Invalid variant "${variant}". Allowed: ${allowedVariants.join(', ')}`);
    }

    // Validate size
    const allowedSizes: ComponentSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
    if (size && !allowedSizes.includes(size)) {
      throw new Error(`RefactoredButton: Invalid size "${size}". Allowed: ${allowedSizes.join(', ')}`);
    }

    // Validate type
    const allowedTypes: ButtonType[] = ['button', 'submit', 'reset'];
    if (type && !allowedTypes.includes(type as ButtonType)) {
      throw new Error(`RefactoredButton: Invalid type "${type}". Allowed: ${allowedTypes.join(', ')}`);
    }
  }

  /**
   * Called after component mounts
   */
  protected onComponentMounted(): void {
    // Initialize any component-specific logic
  }

  /**
   * Handle mouse down event
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isPressed: true });
  };

  /**
   * Handle mouse up event
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handle mouse enter event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isHovered: false, isPressed: false });
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Handle click event
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled, loading, onClick } = this.props;

    if (disabled || loading) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  /**
   * Get button styles
   */
  private getButtonStyles = (): string => {
    const { variant, size, fullWidth, rounded, outlined, gradient, disabled, loading } = this.props;
    const { isPressed, isHovered, isFocused } = this.state;

    const buttonTheme = this.getTheme();

    return createButtonStyles(
      buttonTheme,
      variant || 'primary',
      size || 'md',
      {
        fullWidth: fullWidth || false,
        rounded: rounded || false,
        outlined: outlined || false,
        gradient: gradient || false,
        disabled: disabled || false,
        loading: loading || false,
        isPressed: isPressed || false,
        hasFocus: isFocused || false
      }
    );
  };

  /**
   * Render loading spinner
   */
  private renderSpinner = (): ReactNode => {
    const { loading, showSpinner } = this.props;

    if (!loading || !showSpinner) {
      return null;
    }

    return (
      <span className={this.createClassName('spinner')}>
        ⟳
      </span>
    );
  };

  /**
   * Render button content
   */
  private renderButtonContent = (): ReactNode => {
    const { children, startAdornment, endAdornment, loading } = this.props;

    return (
      <>
        {startAdornment && !loading && (
          <span className={this.createClassName('adornment', 'start')}>
            {startAdornment}
          </span>
        )}

        {this.renderSpinner()}

        {children && (
          <span className={this.createClassName('content')}>
            {children}
          </span>
        )}

        {endAdornment && !loading && (
          <span className={this.createClassName('adornment', 'end')}>
            {endAdornment}
          </span>
        )}
      </>
    );
  };

  /**
   * Render component content
   */
  protected renderContent(): ReactNode {
    const { type, disabled, forwardedRef, className } = this.props;
    const buttonStyles = this.getButtonStyles();

    return (
      <button
        ref={forwardedRef}
        type={type || 'button'}
        className={cx(buttonStyles, className)}
        disabled={disabled || this.props.loading}
        onClick={this.handleClick}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        data-testid={this.getTestId()}
      >
        {this.renderButtonContent()}
      </button>
    );
  }
}

// Set display name for forwardRef wrapper
RefactoredButton.displayName = 'RefactoredButton';

export default RefactoredButton;
export { RefactoredButtonComponent as Button };
