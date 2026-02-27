import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../base/BaseClassComponent';
import { ChangeEvent, ReactNode } from 'react';
import { ITextInputStyledProps, ITextInputStyledState } from './interfaces';
import { createTextInputStyles } from './styles';

/**
 * Extended props interface for TextInputStyled component
 */
interface ITextInputStyledExtendedProps extends ITextInputStyledProps, IBaseComponentProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Extended state interface for TextInputStyled component
 */
interface ITextInputStyledExtendedState extends ITextInputStyledState, IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise TextInputStyled Component
 * 
 * Uses Emotion CSS with theme system patterns and class component
 * best practices. Follows enterprise architecture patterns with
 * proper decoupling and theme integration.
 */
export class TextInputStyled extends BaseClassComponent<ITextInputStyledExtendedProps, ITextInputStyledExtendedState> {
  static defaultProps: Partial<ITextInputStyledExtendedProps> = {
    maxLength: "999",
    minLength: "0",
    hidden: false,
    isStyled: true
  };

  protected override getInitialState(): Partial<ITextInputStyledExtendedState> {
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
      value = '',
      placeholder = '',
      disabled = false,
      maxLength = '999',
      minLength = '0',
      hidden = false,
      isStyled = true,
      className,
      testId
    } = this.props;

    const styles = createTextInputStyles({
      value,
      placeholder,
      disabled,
      maxLength,
      minLength,
      hidden,
      isStyled
    });

    return (
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={parseInt(maxLength)}
        minLength={parseInt(minLength)}
        className={`${styles} ${className || ''}`}
        data-testid={testId}
        onChange={this.handleChange}
      />
    );
  }
}
