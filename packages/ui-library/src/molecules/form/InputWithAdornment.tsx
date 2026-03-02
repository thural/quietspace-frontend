/**
 * Input With Adornment Molecule - Input component with prefix/suffix adornments
 * 
 * Composes Input atom with additional adornment support, icons, and actions
 * to create an enhanced input experience with visual elements.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent, FocusEvent, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Icon from '../../atoms/icon/Icon';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Adornment position type
 */
export type AdornmentPosition = 'start' | 'end';

/**
 * Adornment variant type
 */
export type AdornmentVariant = 'icon' | 'text' | 'button' | 'custom';

/**
 * Adornment interface
 */
export interface IAdornment {
  /** Adornment content */
  content: ReactNode;

  /** Adornment position */
  position: AdornmentPosition;

  /** Adornment variant */
  variant: AdornmentVariant;

  /** Click handler for button variant */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;

  /** Button variant for button adornment */
  buttonVariant?: 'primary' | 'secondary' | 'ghost';

  /** Icon size for icon variant */
  iconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  /** Icon color for icon variant */
  iconColor?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'gray' | 'inherit';

  /** Custom className */
  className?: string;
}

/**
 * Input with adornment props interface
 */
export interface IInputWithAdornmentProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Input identifier */
  id: string;

  /** Input value */
  value?: string | number;

  /** Default value */
  defaultValue?: string | number;

  /** Placeholder text */
  placeholder?: string;

  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

  /** Component size */
  size?: ComponentSize;

  /** Whether input is disabled */
  disabled?: boolean;

  /** Whether input is readonly */
  readonly?: boolean;

  /** Whether input is required */
  required?: boolean;

  /** Error message */
  error?: string;

  /** Help text */
  helpText?: string;

  /** Maximum length */
  maxLength?: number;

  /** Show character count */
  showCharacterCount?: boolean;

  /** Adornments */
  adornments?: IAdornment[];

  /** Change handler */
  onChange?: (value: string | number) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Clear handler */
  onClear?: () => void;

  /** Show clear button */
  showClearButton?: boolean;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Input with adornment state interface
 */
export interface IInputWithAdornmentState {
  /** Whether input is focused */
  focused: boolean;
  /** Whether input has been touched */
  touched: boolean;
  /** Internal value */
  internalValue: string | number;
}

/**
 * Input With Adornment Component - Molecule for enhanced inputs
 */
class InputWithAdornment extends PureComponent<IInputWithAdornmentProps, IInputWithAdornmentState> {
  constructor(props: IInputWithAdornmentProps) {
    super(props);

    this.state = {
      focused: false,
      touched: false,
      internalValue: props.value || props.defaultValue || ''
    };
  }

  /**
   * Handle input change
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    this.setState({
      internalValue: value,
      touched: true
    });

    if (this.props.onChange) {
      this.props.onChange(value);
    }
  };

  /**
   * Handle input focus
   */
  private handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    this.setState({ focused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    this.setState({ focused: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle clear button click
   */
  private handleClear = () => {
    this.setState({
      internalValue: '',
      touched: true
    });

    if (this.props.onClear) {
      this.props.onClear();
    }

    if (this.props.onChange) {
      this.props.onChange('');
    }
  };

  /**
   * Get character count
   */
  private getCharacterCount = (): number => {
    const { internalValue } = this.state;
    return String(internalValue).length;
  };

  /**
   * Get adornments by position
   */
  private getAdornmentsByPosition = (position: AdornmentPosition): IAdornment[] => {
    const { adornments = [] } = this.props;
    return adornments.filter(adornment => adornment.position === position);
  };

  /**
   * Render adornment
   */
  private renderAdornment = (adornment: IAdornment, index: number): ReactNode => {
    const { theme } = this.props;
    const { focused } = this.state;

    switch (adornment.variant) {
      case 'icon':
        return (
          <div
            key={index}
            className={cx(
              'input-adornment',
              'input-adornment-icon',
              adornment.className
            )}
          >
            <Icon
              size={adornment.iconSize || 'sm'}
              color={adornment.iconColor || 'gray'}
              theme={theme}
            >
              {adornment.content}
            </Icon>
          </div>
        );

      case 'text':
        return (
          <Container variant="default"
            key={index}
            className={cx(
              'input-adornment',
              'input-adornment-text',
              adornment.className
            )}
          >
            <Text variant="body2">{adornment.content}</Text>
          </Container>
        );

      case 'button':
        return (
          <Button
            key={index}
            variant="ghost"
            size="sm"
            theme={this.props.theme}
            className={cx(
              'input-adornment',
              'input-adornment-button',
              `input-adornment-button-${adornment.buttonVariant || 'ghost'}`,
              adornment.className
            )}
            onClick={adornment.onClick}
            disabled={this.props.disabled}
          >
            <Text variant="body2">{adornment.content}</Text>
          </Button>
        );

      case 'custom':
        return (
          <Container variant="default"
            key={index}
            className={cx(
              'input-adornment',
              'input-adornment-custom',
              adornment.className
            )}
          >
            {adornment.content}
          </Container>
        );

      default:
        return null;
    }
  };

  /**
   * Create input with adornment styles
   */
  private createInputWithAdornmentStyles = (): string => {
    const { theme, size = 'md', disabled, error, className = '' } = this.props;
    const { focused } = this.state;

    const sizeMap = {
      xs: { padding: '6px 8px', fontSize: '12px' },
      sm: { padding: '8px 12px', fontSize: '13px' },
      md: { padding: '10px 16px', fontSize: '14px' },
      lg: { padding: '12px 20px', fontSize: '15px' },
      xl: { padding: '14px 24px', fontSize: '16px' }
    };

    const currentSize = sizeMap[size] || sizeMap.md;

    return css`
      .input-with-adornment {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
        
        /* Input field */
        .input-field {
          flex: 1;
          border: 1px solid ${error ? theme.colors.semantic.error : theme.colors.border.medium};
          border-radius: ${theme.radius.md};
          background-color: ${theme.colors.background.primary};
          color: ${theme.colors.text.primary};
          font-size: ${currentSize.fontSize};
          padding: ${currentSize.padding};
          outline: none;
          transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
          
          ${focused && css`
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
          `}
          
          ${disabled && css`
            background-color: ${theme.colors.background.secondary};
            border-color: ${theme.colors.border.light};
            color: ${theme.colors.neutral[400]};
            cursor: not-allowed;
          `}
          
          &::placeholder {
            color: ${theme.colors.neutral[400]};
          }
        }
        
        /* Adornments */
        .input-adornment {
          display: flex;
          align-items: center;
          color: ${theme.colors.neutral[500]};
          
          &.input-adornment-icon {
            padding: 0 ${theme.spacing.xs};
          }
          
          &.input-adornment-text {
            padding: 0 ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.neutral[600]};
          }
          
          &.input-adornment-button {
            padding: 0;
            background: none;
            border: none;
            cursor: pointer;
            border-radius: ${theme.radius.sm};
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &.input-adornment-button-ghost {
              color: ${theme.colors.neutral[500]};
              
              &:hover {
                background-color: ${theme.colors.background.secondary};
                color: ${theme.colors.text.primary};
              }
            }
            
            &.input-adornment-button-primary {
              color: ${theme.colors.brand[500]};
              
              &:hover {
                background-color: ${theme.colors.brand[50]};
              }
            }
            
            &.input-adornment-button-secondary {
              color: ${theme.colors.neutral[600]};
              
              &:hover {
                background-color: ${theme.colors.background.secondary};
              }
            }
            
            &:disabled {
              cursor: not-allowed;
              opacity: 0.5;
            }
          }
          
          &.input-adornment-custom {
            padding: 0 ${theme.spacing.sm};
          }
        }
        
        /* Start adornments */
        .input-start-adornments {
          display: flex;
          align-items: center;
          order: 1;
        }
        
        /* End adornments */
        .input-end-adornments {
          display: flex;
          align-items: center;
          order: 3;
        }
        
        /* Adjust input padding based on adornments */
        .input-with-start-adornment .input-field {
          padding-left: 0;
          border-top-left-radius: 0;
          border-bottom-left-radius: 0;
        }
        
        .input-with-end-adornment .input-field {
          padding-right: 0;
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
        }
        
        /* Character count */
        .input-character-count {
          font-size: ${theme.typography.fontSize.xs};
          color: ${theme.colors.neutral[500]};
          margin-top: ${theme.spacing.xs};
          text-align: right;
          
          ${error && css`
            color: ${theme.colors.semantic.error};
          `}
        }
        
        /* Help text */
        .input-help-text {
          font-size: ${theme.typography.fontSize.xs};
          color: ${error ? theme.colors.semantic.error : theme.colors.neutral[500]};
          margin-top: ${theme.spacing.xs};
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      id,
      placeholder,
      type = 'text',
      size = 'md',
      disabled,
      readonly,
      required,
      error,
      helpText,
      maxLength,
      showCharacterCount = false,
      showClearButton = false,
      className = '',
      testId
    } = this.props;

    const { internalValue } = this.state;

    const startAdornments = this.getAdornmentsByPosition('start');
    const endAdornments = this.getAdornmentsByPosition('end');

    // Add clear button to end adornments if needed
    if (showClearButton && internalValue && !disabled && !readonly) {
      endAdornments.push({
        content: '✕',
        position: 'end',
        variant: 'button',
        buttonVariant: 'ghost',
        onClick: this.handleClear,
        className: 'input-clear-button'
      });
    }

    const hasStartAdornments = startAdornments.length > 0;
    const hasEndAdornments = endAdornments.length > 0;

    return (
      <Container variant="default"
        className={cx(
          'input-with-adornment',
          hasStartAdornments && 'input-with-start-adornment',
          hasEndAdornments && 'input-with-end-adornment',
          this.createInputWithAdornmentStyles(),
          className
        )}
        data-testid={testId}
      >
        {/* Start adornments */}
        {startAdornments.length > 0 && (
          <Container variant="default" className="input-start-adornments">
            {startAdornments.map((adornment, index) => this.renderAdornment(adornment, index))}
          </Container>
        )}

        {/* Input field */}
        <input
          id={id}
          type={type}
          value={internalValue}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readonly}
          required={required}
          maxLength={maxLength}
          className="input-field"
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
        />

        {/* End adornments */}
        {endAdornments.length > 0 && (
          <Container variant="default" className="input-end-adornments">
            {endAdornments.map((adornment, index) => this.renderAdornment(adornment, index))}
          </Container>
        )}

        {/* Character count */}
        {showCharacterCount && maxLength && (
          <Container variant="default" className="input-character-count">
            <Text variant="caption">{this.getCharacterCount()}/{maxLength}</Text>
          </Container>
        )}

        {/* Help text */}
        {helpText && (
          <Container variant="default" className="input-help-text">
            <Text variant="caption">{helpText}</Text>
          </Container>
        )}
      </Container>
    );
  }
}

/**
 * Forward ref wrapper for InputWithAdornment
 */
const InputWithAdornmentWithRef = forwardRef<HTMLInputElement, IInputWithAdornmentProps>(
  (props, ref) => {
    return <InputWithAdornment {...props} ref={ref as any} />;
  }
);

InputWithAdornmentWithRef.displayName = 'InputWithAdornment';

export default InputWithAdornmentWithRef;
