
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { ITextAreaStyledProps, ITextAreaStyledState } from './interfaces/TextAreaStyled';
import {
  createTextAreaStyles,
  createHelperStyles,
  createResponsiveStyles
} from './styles/TextAreaStyled.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * TextAreaStyled Molecule Component
 * 
 * Enterprise-grade textarea component with atomic composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class TextAreaStyled extends PureComponent<ITextAreaStyledProps, ITextAreaStyledState> {
  constructor(props: ITextAreaStyledProps) {
    super(props);
    this.state = {
      isFocused: false,
      characterCount: props.value?.length || 0
    };
  }

  /**
   * Handle input change
   */
  private handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    const value = event.target.value;
    this.setState({ characterCount: value.length });

    if (this.props.onChange) {
      this.props.onChange(value, event);
    }
  };

  /**
   * Handle input focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLTextAreaElement>): void => {
    this.setState({ isFocused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLTextAreaElement>): void => {
    this.setState({ isFocused: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Get textarea CSS classes
   */
  private getTextAreaClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className, disabled = false, error = false } = this.props;
    const { isFocused } = this.state;

    const baseStyles = createTextAreaStyles(theme, variant, size, disabled, error);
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
   * Render character count
   */
  private renderCharacterCount = (): ReactNode => {
    const { theme, maxLength, showCharacterCount = false } = this.props;
    const { characterCount } = this.state;

    if (!showCharacterCount || !maxLength) return null;

    const isNearLimit = characterCount >= maxLength * 0.9;
    const isOverLimit = characterCount > maxLength;

    return (
      <div className={css`
        font-size: ${theme.typography.fontSize.xs};
        color: ${isOverLimit ? theme.colors.semantic.error : isNearLimit ? theme.colors.semantic.warning : theme.colors.text.tertiary};
        margin-top: ${theme.spacing.xs};
        text-align: right;
        font-weight: ${theme.typography.fontWeight.medium};
      `}>
        {characterCount}/{maxLength}
      </div>
    );
  };

  /**
   * Render helper text
   */
  private renderHelperText = (): ReactNode => {
    const { theme, helperText, error } = this.props;

    if (!helperText && !error) return null;

    const helperStyles = createHelperStyles(theme, !!error);

    return (
      <div className={helperStyles}>
        {error || helperText}
      </div>
    );
  };

  /**
   * Render resize handle
   */
  private renderResizeHandle = (): ReactNode => {
    const { theme, autoResize = false, disabled = false } = this.props;

    if (!autoResize || disabled) return null;

    return (
      <Container variant="default" className={css`
        position: absolute;
        bottom: 8px;
        right: 8px;
        width: 16px;
        height: 16px;
        cursor: nwse-resize;
        display: flex;
        align-items: center;
        justify-content: center;
        color: ${theme.colors.text.secondary};
        font-size: ${theme.typography.fontSize.xs};
        
        &:hover {
          background: ${theme.colors.neutral[300]};
          color: ${theme.colors.text.primary};
        }
      `}>
        <Text variant="caption">⤡</Text>
      </Container>
    );
  };

  render(): ReactNode {
    const {
      theme,
      name = '',
      value = '',
      placeholder,
      maxLength = 999,
      minLength = 0,
      rows = 4,
      minHeight = 120,
      autoResize = false,
      showCharacterCount = false,
      className,
      testId,
      disabled = false,
      error = false,
      ...rest
    } = this.props;

    return (
      <div
        test-id={testId}
        className={this.getTextAreaClasses()}
        role="group"
      >
        <Container variant="default" className={css`
          position: relative;
        `}>
          <textarea
            name={name}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            maxLength={maxLength}
            minLength={minLength}
            rows={rows}
            className={css`
              width: 100%;
              min-height: ${minHeight}px;
              resize: ${autoResize ? 'both' : 'vertical'};
              padding: ${theme.spacing.md};
              border: 1px solid ${error ? theme.colors.semantic.error : theme.colors.neutral[300]};
              border-radius: ${theme.radius.md};
              font-size: ${theme.typography.fontSize.base};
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
              
              &::selection {
                background-color: ${theme.colors.brand[100]};
                color: ${theme.colors.brand[900]};
              }
            `}
            onChange={(e: any) => this.handleChange(e)}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            aria-label={placeholder}
            aria-invalid={!!error}
            aria-describedby={error ? `${testId}-error` : undefined}
            {...rest}
          />

          {this.renderResizeHandle()}
        </Container>

        {this.renderCharacterCount()}
        {this.renderHelperText()}
      </div>
    );
  }
}

export default TextAreaStyled;
