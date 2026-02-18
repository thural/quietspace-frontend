/** @jsxImportSource @emotion/react */
import React, { ReactNode } from 'react';
import { css } from '@emotion/react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';
import { TextAreaStyledProps } from './interfaces';
import { createTextAreaContainerStyles } from './styles';

/**
 * Extended state interface for TextAreaStyled component
 */
interface ITextAreaStyledExtendedState extends IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise TextAreaStyled Component
 * 
 * Enhanced textarea component with BaseClassComponent pattern,
 * theme integration, and enterprise-grade features.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class TextAreaStyled extends BaseClassComponent<TextAreaStyledProps, ITextAreaStyledExtendedState> {
  static displayName = 'TextAreaStyled';

  static defaultProps: Partial<TextAreaStyledProps> = {
    maxLength: 999,
    minLength: 0,
    hidden: false,
    disabled: false,
    error: false,
    rows: 4
  };

  protected override getInitialState(): Partial<ITextAreaStyledExtendedState> {
    return {};
  }

  private handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    const { handleChange } = this.props;
    if (handleChange) {
      handleChange(event.target.value);
    }
  };

  private renderHelperText = (theme: any): ReactNode => {
    const { error } = this.props;

    if (!error) return null;

    return (
      <div css={css`
        font-size: ${theme?.spacing?.xs || '0.75rem'};
        margin-top: ${theme?.spacing?.xs || '0.25rem'};
        color: ${(theme as ThemeTokens)?.colors?.semantic?.error || '#dc3545'};
      `}>
        This field has an error
      </div>
    );
  };

  protected override renderContent(): ReactNode {
    const {
      name = "",
      value,
      placeholder,
      maxLength = 999,
      minLength = 0,
      hidden = false,
      disabled = false,
      error = false,
      rows = 4,
      className,
      testId = 'text-area-styled',
      theme,
      handleChange,
      ...rest
    } = this.props;

    return (
      <div css={createTextAreaContainerStyles(theme || {} as any, error)} className={className}>
        <textarea
          className="textarea-field"
          name={name}
          value={value}
          onChange={this.handleChange}
          placeholder={placeholder}
          maxLength={maxLength}
          minLength={minLength}
          hidden={hidden}
          disabled={disabled}
          css={css`
            border-color: ${error ? (theme as ThemeTokens)?.colors?.semantic?.error : undefined};
            box-shadow: ${error ? `0 0 0 3px ${(theme as ThemeTokens)?.colors?.semantic?.error}20` : undefined};
          `}
          rows={rows}
          data-testid={testId}
          {...rest}
        />
        {this.renderHelperText(theme || {} as any)}
      </div>
    );
  }
}

export default TextAreaStyled;
