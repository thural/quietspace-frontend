/** @jsxImportSource @emotion/react */
import React, { ReactNode } from 'react';
import { css } from '@emotion/react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { getSpacing, getColor } from '../../utils';
import { TextAreaStyledProps } from './interfaces';
import { createTextAreaContainerStyles } from './styles';

/**
 * Extended props interface for TextAreaStyled component
 */
interface ITextAreaStyledExtendedProps extends TextAreaStyledProps, IBaseComponentProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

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
 */
export class TextAreaStyled extends BaseClassComponent<ITextAreaStyledExtendedProps, ITextAreaStyledExtendedState> {
  static defaultProps: Partial<ITextAreaStyledExtendedProps> = {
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
        font-size: ${getSpacing(theme, 12)};
        margin-top: ${getSpacing(theme, 4)};
        color: ${getColor(theme, 'semantic.error')};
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
            border-color: ${error ? getColor(theme || {} as any, 'semantic.error') : undefined};
            box-shadow: ${error ? `0 0 0 3px ${getColor(theme || {} as any, 'semantic.error')}20` : undefined};
          `}
          rows={rows}
          {...rest}
        />
        {this.renderHelperText(theme || {} as any)}
      </div>
    );
  }
}

export default TextAreaStyled;
