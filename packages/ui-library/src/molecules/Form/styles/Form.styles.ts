/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IFormStyleConfig, FormVariant, FormLayout } from '../interfaces/IForm';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Form component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IFormStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createFormStyles = (theme: ThemeTokens, config: IFormStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; inputHeight: string; labelGap: string }> = {
    xs: { padding: '8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, inputHeight: '24px', labelGap: '4px' },
    sm: { padding: '12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, inputHeight: '32px', labelGap: '6px' },
    md: { padding: '16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, inputHeight: '40px', labelGap: '8px' },
    lg: { padding: '20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, inputHeight: '48px', labelGap: '10px' },
    xl: { padding: '24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, inputHeight: '56px', labelGap: '12px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      label: theme.colors.text.primary,
      placeholder: theme.colors.text.secondary,
      button: theme.colors.brand[500],
      buttonHover: theme.colors.brand[600]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      label: theme.colors.brand[700],
      placeholder: theme.colors.text.secondary,
      button: theme.colors.brand[600],
      buttonHover: theme.colors.brand[700]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + '20',
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      label: theme.colors.semantic.success,
      placeholder: theme.colors.text.secondary,
      button: theme.colors.semantic.success,
      buttonHover: theme.colors.semantic.success + '80'
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      label: theme.colors.text.primary,
      placeholder: theme.colors.text.secondary,
      button: theme.colors.brand[500],
      buttonHover: theme.colors.brand[600]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      label: theme.colors.text.primary,
      placeholder: theme.colors.text.secondary,
      button: theme.colors.brand[500],
      buttonHover: theme.colors.brand[600]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    background: ${colors.background};
    border: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
    border-radius: ${theme.radius.md};
    padding: ${size.padding};
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    .form-container {
      display: flex;
      flex-direction: column;
      width: 100%;
      gap: ${size.gap};
      
      ${config.layout === 'horizontal' && css`
        flex-direction: row;
        flex-wrap: wrap;
        align-items: flex-end;
      `}
      
      ${config.layout === 'inline' && css`
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
      `}
      
      ${config.layout === 'grid' && css`
        display: grid;
        grid-template-columns: repeat(${config.gridColumns || 1}, 1fr);
        gap: ${config.gridGap || size.gap};
      `}
    }
    
    .form-field {
      display: flex;
      flex-direction: column;
      width: 100%;
      
      ${config.layout === 'horizontal' && css`
        flex-direction: row;
        align-items: center;
        gap: ${size.gap};
      `}
      
      ${config.layout === 'inline' && css`
        flex-direction: row;
        align-items: center;
        gap: ${size.gap};
      `}
      
      .form-field-label {
        display: flex;
        align-items: center;
        font-size: ${size.fontSize};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${colors.label};
        margin-bottom: ${config.layout === 'vertical' ? size.labelGap : '0'};
        line-height: 1.4;
        
        ${config.layout === 'horizontal' && css`
          min-width: 120px;
          margin-bottom: 0;
        `}
        
        .required-indicator {
          color: ${theme.colors.semantic.error};
          margin-left: 2px;
        }
      }
      
      .form-field-input-wrapper {
        display: flex;
        flex-direction: column;
        width: 100%;
        position: relative;
        
        ${config.layout === 'horizontal' && css`
          flex: 1;
        `}
        
        ${config.layout === 'inline' && css`
          flex: 1;
        `}
        
        .form-field-input {
          width: 100%;
          height: ${size.inputHeight};
          padding: 0 ${size.padding};
          font-size: ${size.fontSize};
          color: ${colors.text};
          background: ${theme.colors.background.primary};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          transition: all 0.2s ease;
          
          &::placeholder {
            color: ${colors.placeholder};
          }
          
          &:hover {
            border-color: ${colors.hover};
          }
          
          &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${colors.focus};
          }
          
          &.error {
            border-color: ${colors.errorBorder};
            
            &:focus {
              box-shadow: 0 0 0 2px ${colors.error};
            }
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
        
        .form-field-textarea {
          min-height: 80px;
          resize: vertical;
        }
        
        .form-field-select {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right ${size.padding} center;
          background-size: 16px;
          padding-right: calc(${size.padding} + 20px);
        }
        
        .form-field-checkbox,
        .form-field-radio {
          width: auto;
          height: auto;
          margin: 0;
        }
        
        .form-field-prefix,
        .form-field-suffix {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          color: ${colors.textSecondary};
          font-size: ${size.fontSize};
        }
        
        .form-field-prefix {
          left: ${size.padding};
        }
        
        .form-field-suffix {
          right: ${size.padding};
        }
        
        .form-field-icon {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          color: ${colors.textSecondary};
          font-size: ${size.fontSize};
        }
      }
      
      .form-field-help {
        font-size: ${theme.typography.fontSize.sm};
        color: ${colors.textSecondary};
        margin-top: 4px;
        line-height: 1.4;
      }
      
      .form-field-error {
        font-size: ${theme.typography.fontSize.sm};
        color: ${colors.errorBorder};
        margin-top: 4px;
        line-height: 1.4;
      }
      
      .form-field-extra {
        font-size: ${theme.typography.fontSize.sm};
        color: ${colors.textSecondary};
        margin-top: 4px;
        line-height: 1.4;
      }
    }
    
    .form-actions {
      display: flex;
      gap: ${size.gap};
      margin-top: ${size.gap};
      
      ${config.layout === 'horizontal' && css`
        margin-top: 0;
        margin-left: calc(120px + ${size.gap});
      `}
      
      ${config.layout === 'inline' && css`
        margin-top: 0;
      `}
      
      .form-button {
        padding: ${size.padding} calc(${size.padding} * 2);
        font-size: ${size.fontSize};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.inverse};
        background: ${colors.button};
        border: none;
        border-radius: ${theme.radius.sm};
        cursor: pointer;
        transition: all 0.2s ease;
        
        &:hover:not(:disabled) {
          background: ${colors.buttonHover};
        }
        
        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 2px;
        }
        
        &.secondary {
          background: ${colors.background};
          color: ${colors.text};
          border: 1px solid ${colors.border};
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
        }
      }
    }
    
    .form-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .form-success {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      background: ${theme.colors.semantic.success + '20'};
      color: ${theme.colors.semantic.success};
      border-radius: ${theme.radius.md};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
    }
  `;
};

/**
 * Creates responsive styles for Form
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .form-container[layout="horizontal"],
    .form-container[layout="inline"] {
      flex-direction: column;
      align-items: stretch;
    }
    
    .form-field-label {
      margin-bottom: 8px;
      min-width: auto !important;
    }
    
    .form-actions {
      margin-left: 0 !important;
      margin-top: 16px;
      flex-direction: column;
      
      .form-button {
        width: 100%;
      }
    }
    
    .form-container[layout="grid"] {
      grid-template-columns: 1fr;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .form-field-input {
      padding: 0 12px;
      font-size: ${theme.typography.fontSize.sm};
      height: 36px;
    }
    
    .form-field-label {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .form-button {
      padding: 12px 16px;
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

/**
 * Creates animation keyframes for form
 * @returns {string} CSS string for animations
 */
export const createFormAnimations = (): string => css`
  @keyframes form-field-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes form-field-error {
    0%, 100% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(-5px);
    }
    75% {
      transform: translateX(5px);
    }
  }
  
  @keyframes form-success-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.8;
    }
  }
  
  @keyframes form-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

/**
 * Creates form action styles (organism feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Action variant
 * @returns {string} CSS string for action styling
 */
export const createFormActionStyles = (theme: ThemeTokens, variant: string = 'primary'): string => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  margin: ${theme.spacing.xs};
  border: none;
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  ${variant === 'primary' ? css`
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.brand[600]};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  ` : ''}
  
  ${variant === 'secondary' ? css`
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border: 1px solid ${theme.colors.border.medium};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.tertiary};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  ` : ''}
  
  ${variant === 'danger' ? css`
    background: ${theme.colors.semantic.error};
    color: ${theme.colors.text.inverse};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.semantic.error};
      filter: brightness(0.9);
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  ` : ''}
  
  ${variant === 'ghost' ? css`
    background: transparent;
    color: ${theme.colors.text.primary};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.secondary};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  ` : ''}
`;

/**
 * Creates form field input styles (organism feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for input styling
 */
export const createFormFieldInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.base};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 2px ${theme.colors.brand[200]};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${theme.colors.background.secondary};
  }
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * Creates form field label styles (organism feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for label styling
 */
export const createFormFieldLabelStyles = (theme: ThemeTokens): string => css`
  display: block;
  margin-bottom: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates form field error styles (organism feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createFormFieldErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.xs};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates form field help text styles (organism feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for help text styling
 */
export const createFormFieldHelpTextStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.xs};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates form actions container styles (organism feature)
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions container styling
 */
export const createFormActionsContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.md};
  justify-content: flex-end;
`;

/**
 * Creates comprehensive form styles with all organism features
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} options - Style options
 * @returns {string} Complete CSS string for form styling
 */
export const createUnifiedFormStyles = (
  theme: ThemeTokens,
  options: {
    variant?: FormVariant;
    size?: ComponentSize;
    layout?: FormLayout;
    bordered?: boolean;
    disabled?: boolean;
    loading?: boolean;
    gridColumns?: number;
    gridGap?: string;
    showLabels?: boolean;
    showErrors?: boolean;
    showHelpText?: boolean;
  } = {}
): string => {
  const {
    variant = 'default',
    size = 'md',
    layout = 'vertical',
    bordered = false,
    disabled = false,
    loading = false,
    gridColumns = 1,
    gridGap = '16px',
    showLabels = true,
    showErrors = true,
    showHelpText = true
  } = options;

  const baseStyles = createFormStyles(theme, {
    variant,
    size,
    layout,
    bordered,
    disabled,
    loading,
    gridColumns,
    gridGap
  });

  return css`
    ${baseStyles}
    
    ${!showLabels ? css`
      .form-field-label {
        display: none;
      }
    ` : ''}
    
    ${!showErrors ? css`
      .form-field-error {
        display: none;
      }
    ` : ''}
    
    ${!showHelpText ? css`
      .form-field-help {
        display: none;
      }
    ` : ''}
  `;
};
