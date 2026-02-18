/** @jsxImportSource @emotion/react */
import { BaseClassComponent, IBaseComponentState } from '../components/base/BaseClassComponent';
import { ChangeEvent, ReactNode } from 'react';
import { ITextInputStyledProps, ITextInputStyledState } from './TextInputStyled/interfaces';
import { TextInputStyles } from './styles/TextInputStyled.styles';

/**
 * Enterprise TextInputStyled Component
 * 
 * Replaces styled-components based TextInput with Emotion CSS
 * following theme system patterns and class component best practices.
 * Follows enterprise architecture patterns with proper decoupling.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class TextInputStyled extends BaseClassComponent<ITextInputStyledProps, ITextInputStyledState> {
  static displayName = 'TextInputStyled';

  static defaultProps: Partial<ITextInputStyledProps> = {
    maxLength: "999",
    minLength: "0",
    hidden: false,
    isStyled: true
  };

  protected override getInitialState(): Partial<ITextInputStyledState> {
    return {};
  }

  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { handleChange } = this.props;
    if (handleChange) {
      handleChange(event.target.value);
    }
  };

  protected override renderContent(): ReactNode {
    const {
      name = "",
      value,
      placeholder,
      maxLength = "999",
      minLength = "0",
      hidden = false,
      isStyled = true,
      className,
      testId = 'text-input-styled',
      theme,
      handleChange,
      ...rest
    } = this.props;

    return (
      <input
        css={isStyled ? TextInputStyles(theme || {} as any) : undefined}
        type='text'
        name={name}
        placeholder={placeholder ? placeholder : name}
        value={value}
        onChange={this.handleChange}
        hidden={hidden}
        maxLength={parseInt(maxLength)}
        minLength={parseInt(minLength)}
        className={className}
        data-testid={testId}
        {...rest}
      />
    );
  }
}

export default TextInputStyled;
