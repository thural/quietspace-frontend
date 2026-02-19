/** @jsxImportSource @emotion/react */
import withForwardedRefAndErrBoundary from "@/shared/hooks/withForwardedRef";
import { GenericWrapperWithRef } from "../types";
import Input from "../interactive/Input";
import { css } from '@emotion/react';
import React, { PureComponent, ReactNode } from 'react';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

// Enterprise Emotion CSS for enhanced input styling with theme tokens
const inputStyledContainerStyles = (theme: ThemeTokens, variant?: 'default' | 'outlined' | 'filled', size?: string, error?: boolean) => css`
  position: relative;
  display: flex;
  align-items: center;
  
  .input-field {
    width: 100%;
    font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
    font-weight: ${theme.typography.fontWeight.normal};
    color: ${theme.colors.text.primary};
    background: ${theme.colors.background.primary};
    border: ${theme.border.xs} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    outline: none;
    
    /* Size variants using theme spacing tokens */
    ${(() => {
    const currentSize = size || 'md';
    const paddingMap = {
      xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
      sm: `${theme.spacing.sm} ${theme.spacing.md}`,
      md: `${theme.spacing.md} ${theme.spacing.lg}`,
      lg: `${theme.spacing.lg} ${theme.spacing.xl}`,
      xl: `${theme.spacing.xl} ${theme.spacing.xxl}`
    };
    return css`padding: ${(paddingMap as any)[currentSize]};`;
  })()}
    
    /* Font size using theme typography tokens */
    ${(() => {
    const currentSize = size || 'md';
    const fontSizeMap = {
      xs: theme.typography.fontSize.xs,
      sm: theme.typography.fontSize.sm,
      md: theme.typography.fontSize.base,
      lg: theme.typography.fontSize.lg,
      xl: theme.typography.fontSize.xl
    };
    return css`font-size: ${(fontSizeMap as any)[currentSize]};`;
  })()}
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
    
    &:focus {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
    }
    
    &:hover:not(:focus):not(:disabled) {
      border-color: ${theme.colors.border.dark};
    }
    
    &:disabled {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.tertiary};
      cursor: not-allowed;
      opacity: 0.6;
    }
    
    /* Error state using theme semantic tokens */
    ${error && css`
      border-color: ${theme.colors.semantic.error};
      
      &:focus {
        border-color: ${theme.colors.semantic.error};
        box-shadow: 0 0 0 3px ${theme.colors.semantic.error};
      }
    `}
    
    /* Variant styles */
    ${variant === 'outlined' && css`
      background: transparent;
      border-width: ${theme.border.sm};
    `}
    
    ${variant === 'filled' && css`
      background: ${theme.colors.background.tertiary};
      border: none;
      
      &:focus {
        background: ${theme.colors.background.primary};
        border: ${theme.border.xs} solid ${theme.colors.brand[500]};
      }
    `}
  }
  
  /* Responsive design using theme breakpoints */
  @media (max-width: ${theme.breakpoints.sm}) {
    .input-field {
      ${(() => {
    const currentSize = size || 'md';
    const paddingMap = {
      xs: `${theme.spacing.xs} ${theme.spacing.xs}`,
      sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
      md: `${theme.spacing.sm} ${theme.spacing.md}`,
      lg: `${theme.spacing.md} ${theme.spacing.lg}`,
      xl: `${theme.spacing.lg} ${theme.spacing.lg}`
    };
    return css`padding: ${(paddingMap as any)[currentSize]};`;
  })()}
        
        font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

interface IInputStyledProps extends GenericWrapperWithRef {
  isStyled?: boolean;
  placeholder?: string;
  onFocus?: (event: React.FocusEvent) => void;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent) => void;
  variant?: 'default' | 'outlined' | 'filled';
  size?: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  id?: string; // Restrict id to string only for HTML input compatibility
  theme?: ThemeTokens;
}

class InputStyled extends PureComponent<IInputStyledProps> {
  static defaultProps: Partial<IInputStyledProps> = {
    isStyled: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    error: false
  };

  private handleFocus = (event: React.FocusEvent): void => {
    const { onFocus } = this.props;
    onFocus?.(event);
  };

  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    onChange?.(event);
  };

  private handleBlur = (event: React.FocusEvent): void => {
    const { onBlur } = this.props;
    onBlur?.(event);
  };

  private renderHelperText = (): ReactNode => {
    const { error, helperText, theme } = this.props;
    const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;

    if (!helperText) return null;

    return (
      <div
        style={{
          fontSize: themeTyped.typography.fontSize.xs,
          marginTop: themeTyped.spacing.xs,
          color: error ? themeTyped.colors.semantic.error : themeTyped.colors.text.tertiary
        }}
      >
        {helperText}
      </div>
    );
  };

  override render(): ReactNode {
    const {
      isStyled,
      forwardedRef,
      placeholder,
      variant,
      size,
      disabled,
      error,
      theme,
      ...props
    } = this.props;

    if (isStyled) {
      const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;
      return (
        <div
          css={inputStyledContainerStyles(themeTyped, variant, size, error)}
        >
          <input
            ref={forwardedRef}
            className="input-field"
            placeholder={placeholder}
            disabled={disabled}
            onFocus={this.handleFocus}
            onChange={this.handleChange}
            onBlur={this.handleBlur}
            {...props}
          />
          {this.renderHelperText()}
        </div>
      );
    }

    const inputProps: any = {
      placeholder: placeholder || '',
      onFocus: this.handleFocus,
      onChange: this.handleChange,
      onBlur: this.handleBlur,
      ...props
    };

    if (forwardedRef) {
      inputProps.ref = forwardedRef;
    }

    return <Input {...inputProps} />;
  }
}

export default withForwardedRefAndErrBoundary(InputStyled);