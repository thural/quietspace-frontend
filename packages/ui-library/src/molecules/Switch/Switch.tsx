/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ISwitchProps, ISwitchState } from './interfaces/ISwitch';
import {
  createSwitchStyles,
  createResponsiveStyles,
  createSwitchAnimations
} from './styles/Switch.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Switch Component
 * 
 * Enterprise-grade switch component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Switch extends React.PureComponent<ISwitchProps, ISwitchState> {
  static defaultProps: Partial<ISwitchProps> = {
    checked: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    readOnly: false,
    labelPosition: 'right',
    showText: false,
    showIcon: false,
    ariaLive: 'polite'
  };

  private inputRef = React.createRef<HTMLInputElement>();
  private buttonRef = React.createRef<HTMLButtonElement>();

  constructor(props: ISwitchProps) {
    super(props);

    this.state = {
      isMounted: false,
      isFocused: false,
      isPressed: false,
      internalChecked: props.checked || props.defaultChecked || false
    };
  }

  /**
   * Component did mount - set up switch
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ISwitchProps): void {
    const { checked } = this.props;
    const { internalChecked } = this.state;

    // Update internal state if controlled component
    if (prevProps.checked !== checked && checked !== undefined) {
      this.setState({ internalChecked: checked });
    }
  }

  /**
   * Component will unmount - clean up switch
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Get current checked state
   */
  private getCheckedState = (): boolean => {
    const { checked } = this.props;
    const { internalChecked } = this.state;

    // Use controlled state if provided, otherwise use internal state
    return checked !== undefined ? checked : internalChecked;
  };

  /**
   * Handle switch change
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) {
      return;
    }

    const newChecked = event.target.checked;

    // Update internal state for uncontrolled component
    if (this.props.checked === undefined) {
      this.setState({ internalChecked: newChecked });
    }

    // Call onChange callback
    if (onChange) {
      onChange(newChecked, event);
    }
  };

  /**
   * Handle switch click
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onClick, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) {
      event.preventDefault();
      return;
    }

    // Trigger input change
    if (this.inputRef.current) {
      this.inputRef.current.click();
    }

    // Call onClick callback
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    const { onFocus } = this.props;

    this.setState({ isFocused: true });

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLButtonElement>): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });

    if (onBlur) {
      onBlur(event);
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    const { onKeyDown, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) {
      return;
    }

    // Handle space key to toggle
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.handleClick(event as any);
    }

    if (onKeyDown) {
      onKeyDown(event);
    }
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (): void => {
    this.setState({ isPressed: true });
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Render switch thumb content
   */
  private renderThumbContent = (): ReactNode => {
    const { showIcon, checkedIcon, uncheckedIcon } = this.props;
    const isChecked = this.getCheckedState();

    if (showIcon) {
      return isChecked ? checkedIcon : uncheckedIcon;
    }

    return null;
  };

  /**
   * Render switch text
   */
  private renderSwitchText = (): ReactNode => {
    const { showText, checkedText, uncheckedText } = this.props;
    const isChecked = this.getCheckedState();

    if (!showText) {
      return null;
    }

    return (
      <>
        {checkedText && (
          <Text variant="caption" className="switch-text switch-text-checked">
            {checkedText}
          </Text>
        )}
        {uncheckedText && (
          <Text variant="caption" className="switch-text switch-text-unchecked">
            {uncheckedText}
          </Text>
        )}
      </>
    );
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
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Switch Error
        </div>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          🔄 Reload
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      checked,
      defaultChecked,
      variant = 'default',
      size = 'md',
      disabled = false,
      loading = false,
      readOnly = false,
      label,
      labelPosition = 'right',
      description,
      showText = false,
      checkedText,
      uncheckedText,
      checkedIcon,
      uncheckedIcon,
      showIcon = false,
      onChange,
      onClick,
      onBlur,
      onFocus,
      onKeyDown,
      name,
      value,
      form,
      required,
      autoFocus,
      tabIndex,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaChecked,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isFocused } = this.state;

    if (!isMounted) {
      return null;
    }

    const isChecked = this.getCheckedState();

    const switchStyles = createSwitchStyles(theme, {
      variant,
      size,
      checked: isChecked,
      disabled,
      loading,
      labelPosition,
      showText,
      showIcon
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createSwitchAnimations();

    return (
      <Container variant="default" className={css`${switchStyles} ${responsiveStyles} ${animations}`}>
        <label className={css`switch-label ${className || ''}`}>
          {label && labelPosition === 'left' && (
            <Container variant="default" className="switch-label-content">
              <Text variant="body2" className="switch-label-text">{label}</Text>
              {description && (
                <Text variant="caption" className="switch-description">{description}</Text>
              )}
            </Container>
          )}

          <Container variant="default" className="switch-wrapper">
            <input
              ref={this.inputRef}
              type="checkbox"
              className="switch-input"
              checked={isChecked}
              defaultChecked={defaultChecked}
              onChange={this.handleChange}
              disabled={disabled}
              readOnly={readOnly}
              name={name}
              value={value}
              form={form}
              required={required}
              autoFocus={autoFocus}
              aria-checked={ariaChecked !== undefined ? ariaChecked : isChecked}
              aria-label={ariaLabel}
              aria-describedby={ariaDescribedBy}
              aria-live={ariaLive}
              data-testid={testId}
              id={id}
            />

            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              className="switch-track"
              role="switch"
              aria-checked={ariaChecked !== undefined ? ariaChecked : isChecked}
              aria-label={ariaLabel}
              aria-describedby={ariaDescribedBy}
              disabled={disabled || loading}
              tabIndex={tabIndex}
              onClick={this.handleClick}
              onFocus={this.handleFocus}
              onBlur={this.handleBlur}
              onKeyDown={this.handleKeyDown}
              onMouseDown={this.handleMouseDown}
              onMouseUp={this.handleMouseUp}
              onMouseLeave={this.handleMouseLeave}
              data-focused={isFocused}
            >
              <Container variant="default" className="switch-thumb">
                {this.renderThumbContent()}
              </Container>
              {this.renderSwitchText()}
            </Button>
          </Container>

          {label && labelPosition === 'right' && (
            <Container variant="default" className="switch-label-content">
              <Text variant="body2" className="switch-label-text">{label}</Text>
              {description && (
                <Text variant="caption" className="switch-description">{description}</Text>
              )}
            </Container>
          )}
        </label>
      </Container>
    );
  }
}

export default Switch;
