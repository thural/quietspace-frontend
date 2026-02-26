
import { PureComponent, ReactNode, MouseEvent } from 'react';
import { css } from '@emotion/css';
import { ButtonProps } from '../types';
import { getColor, getTypography, getRadius, getBorderWidth } from '../../utils';

/**
 * Button Component
 * 
 * A comprehensive button component with multiple variants, sizes,
 * and states for consistent user interactions.
 * 
 * @param props - Button props for styling and behavior
 * @returns JSX Element
 */
class Button extends PureComponent<ButtonProps> {
  /**
   * Create button styles using theme tokens
   */
  private createButtonStyles = (
    theme: any,
    variant: string,
    size: string,
    options: {
      fullWidth?: boolean;
      rounded?: boolean;
      outlined?: boolean;
      gradient?: boolean;
      disabled?: boolean;
    }
  ): string => {
    const { fullWidth, rounded, outlined, gradient, disabled } = options;

    return css`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: ${size === 'sm' ? '8px 16px' : size === 'lg' ? '16px 32px' : '12px 24px'};
      font-size: ${getTypography(theme, `fontSize.${size}`) || '14px'};
      font-weight: ${getTypography(theme, 'fontWeight.medium') || '500'};
      border-radius: ${rounded ? getRadius(theme, 'round') : getRadius(theme, 'md')};
      border: ${outlined ? `2px solid ${getColor(theme, `brand.500`)}` : 'none'};
      background: ${outlined ? 'transparent' : gradient
        ? `linear-gradient(45deg, ${getColor(theme, 'brand.500')}, ${getColor(theme, 'brand.600')})`
        : getColor(theme, `brand.500`)};
      color: ${outlined ? getColor(theme, `brand.500`) : getColor(theme, 'text.inverse')};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      opacity: ${disabled ? 0.6 : 1};
      transition: all 0.2s ease;
      width: ${fullWidth ? '100%' : 'auto'};
      
      &:hover {
        ${!disabled && !outlined && css`
          background: ${gradient
          ? `linear-gradient(45deg, ${getColor(theme, 'brand.600')}, ${getColor(theme, 'brand.700')})`
          : getColor(theme, `brand.600`)};
        `}
        ${!disabled && outlined && css`
          background: ${getColor(theme, `brand.500`)};
          color: ${getColor(theme, 'text.inverse')};
        `}
      }
      
      &:active {
        transform: ${disabled ? 'none' : 'scale(0.98)'};
      }
      
      &:focus {
        outline: 2px solid ${getColor(theme, `brand.500`)};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Handle button click event
   */
  private handleClick = (event: MouseEvent): void => {
    const { disabled = false, loading = false, onClick } = this.props;

    if (!disabled && !loading && onClick) {
      onClick(event);
    }
  };

  override render(): ReactNode {
    const {
      children,
      theme,
      className,
      testId,
      disabled = false,
      loading = false,
      type = 'button',
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      onFocus,
      onBlur,
      onMouseEnter,
      onMouseLeave,
      ...buttonProps
    } = this.props;

    // Theme validation
    if (!theme) {
      throw new Error('Button component requires a theme prop');
    }

    const buttonStyles = this.createButtonStyles(theme, variant, size, {
      fullWidth,
      rounded,
      outlined,
      gradient,
      disabled: disabled || loading
    });

    return (
      <button
        className={`${buttonStyles} ${className || ''}`}
        data-testid={testId}
        disabled={disabled || loading}
        type={type}
        onClick={this.handleClick}
        onFocus={onFocus}
        onBlur={onBlur}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        {...buttonProps}
      >
        {loading ? 'Loading...' : children}
      </button>
    );
  }
}

export default Button;
