/**
 * Input Box Styled - Enhanced input container with integrated styling
 * 
 * Provides a styled container for input elements with integrated
 * label, error display, and helper text. Uses atomic components.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IInputBoxStyledProps, IInputBoxStyledState } from './interfaces/IInputBoxStyled';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Input from '../../atoms/Input';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Input Box Styled Component
 * 
 * Enterprise-grade input container with integrated styling,
 * error handling, and accessibility features.
 */
class InputBoxStyled extends PureComponent<IInputBoxStyledProps, IInputBoxStyledState> {
  static defaultProps: Partial<IInputBoxStyledProps> = {
    variant: 'default',
    size: 'md',
    error: undefined,
    disabled: false,
    required: false
  };

  /**
   * Create input box styles
   */
  private createInputBoxStyles = (): string => {
    const { theme, variant = 'default', size = 'md', error, disabled } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: ${theme.spacing.xs};
      position: relative;
      width: 100%;

      /* Variant styles */
      ${variant === 'primary' && css`
        border: 1px solid ${error ? theme.colors.semantic.error : theme.colors.border.light};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.primary};
        padding: ${theme.spacing.sm};
      `}

      ${variant === 'secondary' && css`
        border: 1px solid ${error ? theme.colors.semantic.error : theme.colors.border.light};
        border-radius: ${theme.radius.md};
        background-color: ${error ? theme.colors.semantic.error : theme.colors.background.secondary};
        padding: ${theme.spacing.sm};
      `}

      /* Size variations */
      ${size === 'xs' && css`
        padding: ${theme.spacing.xs};
        font-size: ${theme.typography.fontSize.xs};
      `}

      ${size === 'sm' && css`
        padding: ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${size === 'md' && css`
        padding: ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.base};
      `}

      ${size === 'lg' && css`
        padding: ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.lg};
      `}

      /* State styles */
      ${disabled && css`
        opacity: 0.6;
        cursor: not-allowed;
        pointer-events: none;
      `}

      ${error && css`
        border-color: ${theme.colors.semantic.error};
        background-color: ${theme.colors.semantic.error}10;
      `}

      /* Focus styles */
      &:focus-within {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Create label styles
   */
  private createLabelStyles = (): string => {
    const { theme, size = 'md', required } = this.props;

    return css`
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};

      ${required && css`
        &::after {
          content: '*';
          color: ${theme.colors.semantic.error};
          margin-left: ${theme.spacing.xs};
        }
      `}

      /* Size variations */
      ${size === 'xs' && css`
        font-size: ${theme.typography.fontSize.xs};
      `}

      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.sm};
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.lg};
      `}
    `;
  };

  /**
   * Create error styles
   */
  private createErrorStyles = (): string => {
    const { theme } = this.props;

    return css`
      color: ${theme.colors.semantic.error};
      font-size: ${theme.typography.fontSize.sm};
      margin-top: ${theme.spacing.xs};
      line-height: 1.4;
    `;
  };

  /**
   * Create helper text styles
   */
  private createHelperTextStyles = (): string => {
    const { theme } = this.props;

    return css`
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.xs};
      margin-top: ${theme.spacing.xs};
      line-height: 1.4;
    `;
  };

  /**
   * Render error message
   */
  private renderError = (): ReactNode => {
    const { error, theme } = this.props;

    if (!error) return null;

    return (
      <StatusIndicator
        theme={theme}
        status="error"
        text={typeof error === 'string' ? error : error?.message}
        position="inline"
        size="sm"
        variant="subtle"
        className={this.createErrorStyles()}
      />
    );
  };

  /**
   * Render helper text
   */
  private renderHelperText = (): ReactNode => {
    const { helperText } = this.props;

    if (!helperText) return null;

    return (
      <Text variant="caption" className={this.createHelperTextStyles()}>
        {helperText}
      </Text>
    );
  };

  public override render(): ReactNode {
    const { theme, className, testId, id, style, children, label, required, error } = this.props;

    return (
      <Container variant="default"
        className={cx(
          'input-box',
          this.createInputBoxStyles(),
          className || ''
        )}
        data-testid={testId}
        id={id}
        style={style}
      >
        {label && (
          <Container variant="default" className={this.createLabelStyles()}>
            <Text variant="body2" weight="medium" as="label">
              {label}
              {required && <Text variant="body2" style={{ color: 'red', marginLeft: '4px' }}>*</Text>}
            </Text>
          </Container>
        )}

        {children}

        {this.renderError()}
        {this.renderHelperText()}
      </Container>
    );
  }
}

export default InputBoxStyled;
