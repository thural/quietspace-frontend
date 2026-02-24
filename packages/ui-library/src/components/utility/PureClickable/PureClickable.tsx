/**
 * PureClickable Component - Enterprise Class-Based Implementation
 * 
 * Pure UI utility component for clickable elements with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No business logic or service imports
 * - All data and handlers injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPureClickableProps,
  IPureClickableState
} from './interfaces/IPureClickable';
import {
  createClickableStyles,
  clickable,
  disabled,
  loading
} from './styles/PureClickable.styles';

import Container from '../../layout/Container';
import { Text } from '../../typography/Text';
import { LoadingSpinner } from '../../feedback/LoadingSpinner';

/**
 * PureClickable class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All clickable logic is handled by the parent container.
 */
class PureClickable extends PureComponent<IPureClickableProps, IPureClickableState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureClickableProps> = {
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    className: '',
    testId: 'pure-clickable'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureClickableProps} props - Component props
   */
  constructor(props: IPureClickableProps) {
    super(props);

    this.state = {
      isPressed: false
    };

    // Explicit method binding for enterprise patterns
    this.handleClick = this.handleClick.bind(this);
    this.handleMouseDown = this.handleMouseDown.bind(this);
    this.handleMouseUp = this.handleMouseUp.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleFocus = this.handleFocus.bind(this);
    this.handleBlur = this.handleBlur.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureClickable: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles click events
   * @param {React.MouseEvent} event - Mouse event
   */
  private handleClick = (event: React.MouseEvent): void => {
    const { disabled, loading, onClick } = this.props;

    if (disabled || loading) {
      event.preventDefault();
      return;
    }

    // Notify parent of click
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handles mouse down events
   */
  private handleMouseDown = (): void => {
    const { disabled, loading } = this.props;

    if (!disabled && !loading) {
      this.setState({ isPressed: true });
    }
  };

  /**
   * Handles mouse up events
   */
  private handleMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handles key down events
   * @param {React.KeyboardEvent} event - Keyboard event
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    const { disabled, loading } = this.props;

    if (disabled || loading) {
      return;
    }

    // Handle Enter and Space keys for accessibility
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.setState({ isPressed: true });
    }
  };

  /**
   * Handles key up events
   * @param {React.KeyboardEvent} event - Keyboard event
   */
  private handleKeyUp = (event: React.KeyboardEvent): void => {
    const { disabled, loading, onClick } = this.props;

    if (disabled || loading) {
      return;
    }

    // Handle Enter and Space keys for accessibility
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.setState({ isPressed: false });

      if (onClick) {
        onClick(event as any);
      }
    }
  };

  /**
   * Handles focus events
   */
  private handleFocus = (): void => {
    const { onFocus } = this.props;

    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handles blur events
   */
  private handleBlur = (): void => {
    this.setState({ isPressed: false });

    const { onBlur } = this.props;

    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme, loadingText } = this.props;
    const loadingStyles = loading({ theme });

    return (
      <div className={loadingStyles}>
        <LoadingSpinner size="sm" />
        {loadingText && (
          <Text variant="caption" color="secondary" style={{ marginLeft: theme.spacing.sm }}>
            {loadingText}
          </Text>
        )}
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const {
      theme,
      variant,
      size,
      disabled,
      loading,
      className,
      testId,
      children,
      leftIcon,
      rightIcon,
      fullWidth
    } = this.props;

    const { isPressed } = this.state;
    const clickableStyles = createClickableStyles({ theme, variant, size, disabled, loading, isPressed, fullWidth });

    if (loading) {
      return this.renderLoading();
    }

    return (
      <div
        className={cx(clickableStyles, className)}
        data-testid={testId}
        onClick={this.handleClick}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onMouseLeave={this.handleMouseUp}
        onKeyDown={this.handleKeyDown}
        onKeyUp={this.handleKeyUp}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        aria-label={this.props['aria-label']}
      >
        <Container variant="default" style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm }}>
          {leftIcon && (
            <span style={{ display: 'flex', alignItems: 'center' }}>
              {leftIcon}
            </span>
          )}

          {children && (
            <Text variant="body2" color={disabled ? 'secondary' : 'primary'}>
              {children}
            </Text>
          )}

          {rightIcon && (
            <span style={{ display: 'flex', alignItems: 'center' }}>
              {rightIcon}
            </span>
          )}
        </Container>
      </div>
    );
  }
}

export default PureClickable;
