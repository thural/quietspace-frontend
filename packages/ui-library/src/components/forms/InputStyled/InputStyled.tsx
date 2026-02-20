/** @jsxImportSource @emotion/react */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';
import { withForwardedRefAndErrBoundary } from '../../hooks';
import { IInputStyledProps } from './interfaces';
import { createInputStyledContainerStyles } from './styles';
import Input from '../../interactive/Input';

/**
 * InputStyled Component
 * 
 * An enhanced input component with multiple variants, sizes, and states.
 * Provides enterprise styling with theme integration and accessibility.
 */
class InputStyled extends PureComponent<IInputStyledProps> {
  static defaultProps: Partial<IInputStyledProps> = {
    isStyled: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    error: false
  };

  private handleFocus = (event: React.FocusEvent): void => {
    const { onFocus } = this.props;
    onFocus?.(event);
  };

  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    onChange?.(event);
  };

  private handleBlur = (event: React.FocusEvent): void => {
    const { onBlur } = this.props;
    onBlur?.(event);
  };

  private renderHelperText = (): ReactNode => {
    const { error, helperText, theme } = this.props;

    if (!helperText) return null;

    return (
      <div
        css={css`
          font-size: ${(theme || THEME_DEFAULTS).typography?.fontSize?.xs || '0.75rem'};
          margin-top: ${(theme || THEME_DEFAULTS).spacing?.xs || '0.25rem'};
          color: ${error ? '#dc2626' : (theme || THEME_DEFAULTS).colors?.text?.tertiary || '#6b7280'};
        `}
      >
        {helperText}
      </div>
    );
  };

  override render(): ReactNode {
    const {
      isStyled,
      forwardedRef,
      placeholder,
      variant,
      size,
      disabled,
      error,
      theme,
      ...props
    } = this.props;

    if (isStyled) {
      return (
        <div
          css={createInputStyledContainerStyles(theme, variant, size, error)}
        >
          <input
            ref={forwardedRef}
            className="input-field"
            placeholder={placeholder}
            disabled={disabled}
            onFocus={this.handleFocus}
            onChange={this.handleChange}
            onBlur={this.handleBlur}
            {...props}
          />
          {this.renderHelperText()}
        </div>
      );
    }

    const inputProps: any = {
      placeholder: placeholder || '',
      onFocus: this.handleFocus,
      onChange: this.handleChange,
      onBlur: this.handleBlur,
      ...props
    };

    if (forwardedRef) {
      inputProps.ref = forwardedRef;
    }

    return <Input {...inputProps} css={createInputStyledContainerStyles(theme || THEME_DEFAULTS, variant, size, error)} />;
  }
}

export default withForwardedRefAndErrBoundary(InputStyled);
