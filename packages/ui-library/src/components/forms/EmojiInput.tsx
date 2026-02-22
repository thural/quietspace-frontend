
/**
 * EmojiInput Component
 * 
 * An input component with emoji support using proper
 * theme prop pattern and separated concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { PureComponent, ReactNode } from 'react';
import InputEmoji from "react-input-emoji";
import { css } from '@emotion/css';
import { IEmojiInputProps } from './interfaces';
import { createEmojiInputWrapperStyles } from './styles';

class EmojiInput extends PureComponent<IEmojiInputProps> {
  static defaultProps: Partial<IEmojiInputProps> = {
    isEnabled: true,
    maxLength: 255,
    fontSize: 15,
    size: 'md',
    placeholder: 'Type a message...'
  };

  override render(): ReactNode {
    const {
      forwardedRef,
      value,
      onChange,
      fontSize,
      maxLength,
      onEnter,
      variant,
      size,
      placeholder,
      disabled,
      theme,
      ...props
    } = this.props;

    const wrapperStyles = createEmojiInputWrapperStyles(theme, variant, size);

    return (
      <div css={wrapperStyles}>
        <InputEmoji
          ref={forwardedRef}
          value={value || ''}
          onChange={onChange || (() => { })}
          fontSize={fontSize}
          maxLength={maxLength}
          cleanOnEnter
          background="transparent"
          onEnter={onEnter || (() => { })}
          theme="auto"
          shouldReturn={true}
          shouldConvertEmojiToImage={false}
          placeholder={placeholder}
          disabled={disabled}
          {...props}
        />
      </div>
    );
  }
}

export default EmojiInput;