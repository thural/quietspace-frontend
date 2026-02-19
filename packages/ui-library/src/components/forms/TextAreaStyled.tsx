/** @jsxImportSource @emotion/react */
import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/react';
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

interface TextAreaStyledProps extends GenericWrapper {
  name: string;
  value: string | number;
  handleChange: (value: string | number) => void;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  hidden?: boolean;
  disabled?: boolean;
  error?: boolean;
  rows?: number;
  className?: string;
  theme?: ThemeTokens;
}

/**
 * Enterprise TextArea Component
 * 
 * Replaces JSS-based TextAreaStyled with Emotion CSS
 * following theme system patterns and class component best practices.
 */
class TextAreaStyled extends PureComponent<TextAreaStyledProps> {
  static defaultProps: Partial<TextAreaStyledProps> = {
    name: "",
    value: "",
    placeholder: "",
    maxLength: 999,
    minLength: 0,
    hidden: false,
    disabled: false,
    error: false,
    rows: 4
  };

  private handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    const { handleChange } = this.props;
    handleChange(event.target.value);
  };

  private renderHelperText = (theme: ThemeTokens): ReactNode => {
    const { error } = this.props;

    if (!error) return null;

    return (
      <div style={{
        fontSize: '12px',
        marginTop: theme.spacing.xs,
        color: theme.colors.semantic.error
      }}>
        This field has an error
      </div>
    );
  };

  override render(): ReactNode {
    const {
      name,
      value,
      placeholder,
      maxLength,
      minLength,
      hidden,
      disabled,
      error,
      rows,
      className,
      theme,
      ...props
    } = this.props;

    const textAreaContainerStyles = (theme: ThemeTokens, error?: boolean) => css`
            position: relative;
            width: 100%;
            
            .textarea-field {
                width: 100%;
                resize: none;
                outline: none;
                box-sizing: border-box;
                border-radius: ${theme.radius.md};
                padding: ${theme.spacing.md} ${theme.spacing.lg};
                font-size: ${theme.typography.fontSize.base};
                font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
                font-weight: ${theme.typography.fontWeight.normal};
                color: ${theme.colors.text.primary};
                background: ${theme.colors.background.primary};
                border: ${theme.border.sm} solid ${theme.colors.border.medium};
                transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
                
                &::placeholder {
                    color: ${theme.colors.text.tertiary};
                }
                
                &:focus {
                    border-color: ${theme.colors.brand[500]};
                    box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
                    outline: none;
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
                
                ${error && css`
                    border-color: ${theme.colors.semantic.error};
                    box-shadow: 0 0 0 3px ${theme.colors.semantic.error}20;
                    
                    &:focus {
                        border-color: ${theme.colors.semantic.error};
                        box-shadow: 0 0 0 3px ${theme.colors.semantic.error}30;
                    }
                `}
            }
            
            /* Responsive design */
            @media (max-width: ${theme.breakpoints.sm}) {
                .textarea-field {
                    padding: ${theme.spacing.sm} ${theme.spacing.md};
                    font-size: ${theme.typography.fontSize.sm};
                }
            }
        `;

    return (
      <div css={textAreaContainerStyles((theme || THEME_DEFAULTS) as ThemeTokens, error)} className={className}>
        <textarea
          className="textarea-field"
          name={name}
          value={value}
          onChange={this.handleChange}
          placeholder={placeholder}
          maxLength={maxLength}
          minLength={minLength}
          hidden={hidden}
          disabled={disabled}
          style={{
            borderColor: error ? (theme || THEME_DEFAULTS as any).colors.semantic.error : undefined,
            boxShadow: error ? `0 0 0 3px ${(theme || THEME_DEFAULTS as any).colors.semantic.error}20` : undefined
          }}
          rows={rows}
          {...props}
        />
        {this.renderHelperText((theme || THEME_DEFAULTS) as ThemeTokens)}
      </div>
    );
  }
}

export default TextAreaStyled;