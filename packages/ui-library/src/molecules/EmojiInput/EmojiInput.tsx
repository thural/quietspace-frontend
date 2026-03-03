
import { PureComponent, ReactNode, ForwardedRef } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IEmojiInputProps, IEmojiInputState } from './interfaces/IEmojiInput';
import { createEmojiInputStyles, createResponsiveStyles } from './styles/EmojiInput.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Input from '../../atoms/Input';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * EmojiInput Molecule Component
 * 
 * Enterprise-grade emoji input component with atomic composition.
 * Refactored to use Input and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class EmojiInput extends PureComponent<IEmojiInputProps, IEmojiInputState> {
  constructor(props: IEmojiInputProps) {
    super(props);
    this.state = {
      value: props.value || '',
      isFocused: false,
      showEmojiPicker: false
    };
  }

  /**
   * Handle input change
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const value = event.target.value;
    this.setState({ value });

    if (this.props.onChange) {
      this.props.onChange(value, event);
    }
  };

  /**
   * Handle input focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ isFocused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ isFocused: false, showEmojiPicker: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle key press
   */
  private handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter' && this.props.onEnter) {
      this.props.onEnter();
    }
  };

  /**
   * Handle emoji picker toggle
   */
  private toggleEmojiPicker = (): void => {
    this.setState(prevState => ({ showEmojiPicker: !prevState.showEmojiPicker }));
  };

  /**
   * Handle emoji select
   */
  private handleEmojiSelect = (emoji: string): void => {
    const newValue = this.state.value + emoji;
    this.setState({ value: newValue, showEmojiPicker: false });

    if (this.props.onChange) {
      this.props.onChange(newValue);
    }
  };

  /**
   * Get emoji input CSS classes
   */
  private getEmojiInputClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className, disabled = false } = this.props;
    const { isFocused } = this.state;

    const baseStyles = createEmojiInputStyles(theme, variant, size, disabled);
    const responsiveStyles = createResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${isFocused && css`
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      `}
      ${className || ''}
    `;
  };

  /**
   * Render emoji picker button
   */
  private renderEmojiButton = (): ReactNode => {
    const { theme, showEmojiButton = true, disabled = false } = this.props;

    if (!showEmojiButton) return null;

    return (
      <Button
        variant="ghost"
        size="sm"
        theme={theme}
        className={css`
          background: none;
          border: none;
          padding: ${theme.spacing.sm};
          cursor: pointer;
          color: ${theme.colors.text.secondary};
          font-size: ${theme.typography.fontSize.lg};
          transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
          
          &:hover {
            color: ${theme.colors.brand[500]};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        `}
        onClick={this.toggleEmojiPicker}
        disabled={disabled}
        aria-label="Toggle emoji picker"
      >
        <Text variant="body1">😊</Text>
      </Button>
    );
  };

  /**
   * Render emoji picker
   */
  private renderEmojiPicker = (): ReactNode => {
    const { theme } = this.props;
    const { showEmojiPicker } = this.state;

    if (!showEmojiPicker) return null;

    const commonEmojis = ['😀', '😂', '😍', '🤔', '😎', '👍', '👎', '❤️', '🔥', '✨', '🎉'];

    return (
      <Container variant="default" className={css`
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: ${theme.colors.background.primary};
        border: 1px solid ${theme.colors.neutral[200]};
        border-radius: ${theme.radius.md};
        box-shadow: ${theme.shadows.lg};
        z-index: 1000;
        padding: ${theme.spacing.md};
        max-height: 200px;
        overflow-y: auto;
      `}>
        <div className={css`
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
          gap: ${theme.spacing.sm};
        `}>
          {commonEmojis.map((emoji, index) => (
            <Button
              key={index}
              variant="ghost"
              size="xs"
              theme={theme}
              className={css`
                background: none;
                border: none;
                padding: ${theme.spacing.sm};
                cursor: pointer;
                font-size: ${theme.typography.fontSize.lg};
                border-radius: ${theme.radius.sm};
                transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                
                &:hover {
                  background-color: ${theme.colors.neutral[100]};
                  transform: scale(1.1);
                }
              `}
              onClick={() => this.handleEmojiSelect(emoji)}
            >
              <Text variant="body1">{emoji}</Text>
            </Button>
          ))}
        </div>
      </Container>
    );
  };

  render(): ReactNode {
    const {
      theme,
      placeholder = 'Type a message...',
      maxLength = 500,
      fontSize = 16,
      className,
      testId,
      forwardedRef,
      disabled = false,
      showEmojiButton = true,
      ...rest
    } = this.props;

    const { value } = this.state;

    return (
      <Container variant="default"
        test-id={testId}
        className={this.getEmojiInputClasses()}
        role="group"
      >
        <Container variant="default" className={css`
          position: relative;
          display: flex;
          align-items: center;
        `}>
          <Input
            theme={theme}
            ref={forwardedRef}
            type="text"
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            maxLength={maxLength}
            className={css`
              flex: 1;
              padding: ${theme.spacing.md};
              border: 1px solid ${theme.colors.neutral[300]};
              border-radius: ${theme.radius.md};
              font-size: ${fontSize}px;
              font-family: ${theme.typography.fontFamily.sans[0]};
              background-color: ${theme.colors.background.primary};
              color: ${theme.colors.text.primary};
              outline: none;
              transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
              
              &:focus {
                border-color: ${theme.colors.brand[500]};
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
              }
              
              &:disabled {
                opacity: 0.6;
                cursor: not-allowed;
                background-color: ${theme.colors.neutral[100]};
              }
              
              &::placeholder {
                color: ${theme.colors.text.secondary};
              }
            `}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            onKeyPress={this.handleKeyPress}
            aria-label={placeholder}
            {...rest}
          />

          {this.renderEmojiButton()}
        </Container>

        {this.renderEmojiPicker()}
      </Container>
    );
  }
}

export default EmojiInput;
