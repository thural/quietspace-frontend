
/**
 * InputStyled Component
 * 
 * An enhanced input component with variants, sizes, and theme integration.
 * Uses proper theme prop pattern and separated concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import withForwardedRefAndErrBoundary from "../../hooks/withForwardedRefAndErrBoundary";
import { GenericWrapperWithRef } from "../types";
import Input from "../interactive/Input";
import { css } from '@emotion/css';
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IInputStyledProps } from './interfaces/IInputStyled';
import { createInputStyledContainerStyles } from './styles/InputStyled.styles';

class InputStyled extends PureComponent<IInputStyledProps> {
  static defaultProps: Partial<IInputStyledProps> = {
    isStyled: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    error: false
  };

  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onFocus } = this.props;
    onFocus?.(event);
  };

  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    onChange?.(event);
  };

  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur } = this.props;
    onBlur?.(event);
  };

  private renderHelperText = (): ReactNode => {
    const { theme, error, helperText } = this.props;

    if (!helperText) return null;

    return (
      <div className={`input-helper-text ${error ? 'error' : ''}`}>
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
      if (!theme) {
        throw new Error('InputStyled component requires a theme prop');
      }
      const containerStyles = createInputStyledContainerStyles(theme, {
        variant,
        size,
        error
      });

      return (
        <div className={containerStyles}>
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

    return <Input {...inputProps} />;
  }
}

export default withForwardedRefAndErrBoundary(InputStyled);