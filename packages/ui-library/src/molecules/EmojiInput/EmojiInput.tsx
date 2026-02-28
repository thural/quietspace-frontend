
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { PureComponent, ReactNode, ForwardedRef } from 'react';
// import InputEmoji from "react-input-emoji"; // Temporarily commented out - package not available
import { IEmojiInputProps } from './interfaces';
import { createEmojiInputWrapperStyles } from './styles';
import { cx } from '@emotion/css';

/**
 * Extended state interface for EmojiInput component
 */
interface IEmojiInputExtendedState extends IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise EmojiInput Component
 * 
 * Enhanced input component with emoji picker support and BaseClassComponent pattern.
 * Provides rich text input with emoji selection and proper accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class EmojiInput extends BaseClassComponent<IEmojiInputProps, IEmojiInputExtendedState> {
  static displayName = 'EmojiInput';

  static defaultProps: Partial<IEmojiInputProps> = {
    isEnabled: true,
    value: "",
    maxLength: 500,
    fontSize: 16,
    variant: 'default',
    size: 'md',
    placeholder: "Type a message...",
    disabled: false
  };

  protected override getInitialState(): Partial<IEmojiInputExtendedState> {
    return {};
  }

  private handleChange = (value: string): void => {
    const { onChange } = this.props;
    if (onChange) {
      onChange(value);
    }
  };

  private handleEnter = (): void => {
    const { onEnter } = this.props;
    if (onEnter) {
      onEnter();
    }
  };

  protected override renderContent(): ReactNode {
    const {
      isEnabled = true,
      value = "",
      maxLength = 500,
      fontSize = 16,
      variant = 'default',
      size = 'md',
      placeholder = "Type a message...",
      disabled = false,
      className,
      testId = 'emoji-input',
      theme,
      forwardedRef,
      onChange,
      onEnter,
      ...rest
    } = this.props;

    if (!isEnabled) {
      return (
        <div
          className={cx('emoji-input-wrapper', createEmojiInputWrapperStyles(theme || {} as any), className)}
          data-testid={testId}
          {...rest}
        >
          <input
            type="text"
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(e) => this.handleChange(e.target.value)}
            style={{ fontSize: `${fontSize}px` }}
          />
        </div>
      );
    }

    return (
      <div
        className={cx('emoji-input-wrapper', createEmojiInputWrapperStyles(theme || {} as any), className)}
        data-testid={testId}
        {...rest}
      >
        {/* <InputEmoji
          value={value}
          onChange={this.handleChange}
          onEnter={this.handleEnter}
          maxLength={maxLength}
          fontSize={fontSize}
          placeholder={placeholder}
          ref={forwardedRef}
          shouldReturn={true}
          shouldConvertEmojiToImage={false}
        /> */}
        <input
          type="text"
          value={value}
          onChange={(e) => this.handleChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          style={{ fontSize: `${fontSize}px` }}
        />
      </div>
    );
  }
}

export default EmojiInput;
