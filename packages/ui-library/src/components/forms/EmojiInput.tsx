/** @jsxImportSource @emotion/react */
import { withForwardedRefAndErrBoundary } from '../hooks';
import { PureComponent, ReactNode } from 'react';
import InputEmoji from "react-input-emoji";
import { css } from '@emotion/css';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

// Enterprise Emotion CSS using theme system
const emojiInputWrapperStyles = (theme: ThemeTokens) => css`
  position: relative;
  
  .react-input-emoji--container {
    background: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    &:focus-within {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px solid ${theme.colors.brand[200]};
    }
  }
  
  .react-emoji-picker--wrapper {
    position: absolute;
    top: 48px;
    right: 0;
    height: 435px;
    width: 352px;
    overflow: hidden;
    z-index: 10;
    background: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.lg};
    box-shadow: ${theme.shadows.xl};
  }
  
  .react-input-emoji--button {
    color: ${theme.colors.text.secondary};
    right: 0;
    width: fit-content;
    display: flex;
    padding: ${theme.spacing.md};
    position: absolute;
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    z-index: 1;
    background: none;
    border: none;
    cursor: pointer;
    border-radius: ${theme.radius.md};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
    }
    
    &:active {
      transform: scale(0.95);
    }
  }
  
  .react-input-emoji--input {
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.base};
    font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
    color: ${theme.colors.text.primary};
    background: transparent;
    border: none;
    outline: none;
    width: 100%;
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    .react-emoji-picker--wrapper {
      width: 280px;
      height: 350px;
    }
  }
`;

interface IEmojiInputProps {
  forwardedRef?: React.Ref<any>;
  isEnabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  maxLength?: number;
  fontSize?: number;
  onEnter?: () => void;
  variant?: 'default' | 'outlined' | 'filled';
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
  disabled?: boolean;
  theme?: ThemeTokens;
}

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

    return (
      <div css={css`
        position: relative;
  
        .react-input-emoji--container {
          background: ${(theme || THEME_DEFAULTS).colors?.background?.primary || '#ffffff'};
          border: ${(theme || THEME_DEFAULTS).border?.sm || '1px'} solid ${(theme || THEME_DEFAULTS).colors?.border?.medium || '#d1d5db'};
          border-radius: ${(theme || THEME_DEFAULTS).radius?.md || '8px'};
          transition: all ${(theme || THEME_DEFAULTS).animation?.duration?.normal || '200ms'} ${(theme || THEME_DEFAULTS).animation?.easing?.ease || 'ease'};
        }
        
        @media (max-width: ${(theme || THEME_DEFAULTS).breakpoints?.sm || '640px'}) {
          .react-input-emoji--wrapper {
            width: 280px;
            height: 350px;
          }
        }
      `}>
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
          {...props}
        />
      </div>
    );
  }
}

export default withForwardedRefAndErrBoundary(EmojiInput);