import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { ComponentSize } from '../src/utils/themeTokenHelpers';
import { useThemeTokens } from '../src/contexts/ThemeContext';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  getSpacing,
  getTypography,
  getRadius,
  getShadowValue,
  getTransitionValue,
  getBreakpointValue
} from '../src/components/utils';

interface ICustomButtonProps {
  label?: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark';
  size?: ComponentSize;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  testId?: string;
}

// Enterprise emotion CSS for custom button styling with theme tokens
const getCustomButtonStyles = (
  theme: ThemeTokens,
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark',
  size?: ComponentSize,
  fullWidth?: boolean,
  disabled?: boolean
): string => {
  const sizeMap: Record<string, string> = {
    xs: `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}`,
    sm: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
    md: `${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')}`,
    lg: `${getSpacing(theme, 'lg')} ${getSpacing(theme, 'xl')}`,
    xl: `${getSpacing(theme, 'xl')} ${getSpacing(theme, 'xl')}`
  };

  const fontSizeMap: Record<string, string> = {
    xs: getTypography(theme, 'fontSize', 'xs'),
    sm: getTypography(theme, 'fontSize', 'sm'),
    md: getTypography(theme, 'fontSize', 'base'),
    lg: getTypography(theme, 'fontSize', 'lg'),
    xl: getTypography(theme, 'fontSize', 'xl')
  };

  const responsiveSizeMap: Record<string, string> = {
    xs: `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'xs')}`,
    sm: `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}`,
    md: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
    lg: `${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')}`,
    xl: `${getSpacing(theme, 'lg')} ${getSpacing(theme, 'lg')}`
  };

  const baseStyles = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    transition: ${getTransitionValue(theme)};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-weight: ${theme.typography.fontWeight.medium};
    text-decoration: none;
    outline: none;
    
    /* Size variants using theme spacing tokens */
    padding: ${sizeMap[size || 'md']};
    
    /* Font size using theme typography tokens */
    font-size: ${fontSizeMap[size || 'md']};
    
    /* Border radius using theme radius tokens */
    border-radius: ${getRadius(theme, 'md')};
    
    /* Full width modifier */
    ${fullWidth ? 'width: 100%;' : ''}
    
    /* Active state */
    &:active {
      transform: translateY(0);
      box-shadow: ${getShadowValue(theme, 'sm')};
    }
    
    /* Disabled state using theme tokens */
    ${disabled ? `
      background-color: ${theme.colors.border.medium};
      color: ${theme.colors.text.tertiary};
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
      opacity: 0.6;
    ` : ''}
    
    /* Responsive design using theme breakpoints */
    @media (max-width: ${getBreakpointValue(theme, 'sm')}) {
      padding: ${responsiveSizeMap[size || 'md']};
      font-size: ${getTypography(theme, 'fontSize', 'sm')};
    }
  `;

  const variantStyles: Record<string, string> = {
    primary: `
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.brand[600]};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
      }
    `,

    secondary: `
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.medium};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.dark};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
      }
    `,

    success: `
      background-color: ${theme.colors.semantic.success};
      color: ${theme.colors.text.inverse};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.semantic.success};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.semantic.success};
        outline-offset: 2px;
      }
    `,

    warning: `
      background-color: ${theme.colors.semantic.warning};
      color: ${theme.colors.text.primary};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.semantic.warning};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.semantic.warning};
        outline-offset: 2px;
      }
    `,

    danger: `
      background-color: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.semantic.error};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.semantic.error};
        outline-offset: 2px;
      }
    `,

    info: `
      background-color: ${theme.colors.semantic.info};
      color: ${theme.colors.text.inverse};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.semantic.info};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.semantic.info};
        outline-offset: 2px;
      }
    `,

    light: `
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.light};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.medium};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
      }
    `,

    dark: `
      background-color: ${theme.colors.neutral[800]};
      color: ${theme.colors.text.inverse};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.neutral[900]};
        transform: translateY(-1px);
        box-shadow: ${getShadowValue(theme, 'md')};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
      }
    `
  };

  return css`${baseStyles} ${variant && variantStyles[variant] ? variantStyles[variant] : variantStyles.primary}`;
};

class CustomButton extends PureComponent<ICustomButtonProps> {
  static defaultProps: Partial<ICustomButtonProps> = {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    disabled: false
  };

  private getTheme(): ThemeTokens {
    try {
      return useThemeTokens();
    } catch (error) {
      // Fallback to default light theme if hook is not available
      return {
        colors: {
          primary: '#3b82f6',
          secondary: '#64748b',
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
          info: '#06b6d4',
          background: {
            primary: '#ffffff',
            secondary: '#f8fafc',
            tertiary: '#f1f5f9',
          },
          text: {
            primary: '#1e293b',
            secondary: '#475569',
            tertiary: '#64748b',
            inverse: '#ffffff',
          },
          border: {
            light: '#e2e8f0',
            medium: '#cbd5e1',
            dark: '#94a3b8',
          },
          brand: {
            '50': '#eff6ff',
            '100': '#dbeafe',
            '200': '#bfdbfe',
            '300': '#93c5fd',
            '400': '#60a5fa',
            '500': '#3b82f6',
            '600': '#2563eb',
            '700': '#1d4ed8',
            '800': '#1e40af',
            '900': '#1e3a8a',
          },
          semantic: {
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#06b6d4',
          },
          neutral: {
            '800': '#343a40',
            '900': '#212529',
          }
        },
        spacing: {
          xs: '0.25rem',
          sm: '0.5rem',
          md: '1rem',
          lg: '1.5rem',
          xl: '2rem',
        },
        typography: {
          fontSize: {
            xs: '0.75rem',
            sm: '0.875rem',
            base: '1rem',
            lg: '1.125rem',
            xl: '1.25rem',
          },
          fontWeight: {
            medium: '500',
          },
          fontFamily: {
            sans: ['system-ui', 'sans-serif'],
          },
        },
        radius: {
          md: '0.375rem',
        },
        shadows: {
          sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
          md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        },
        animation: {
          duration: {
            fast: '150ms',
          },
          easing: {
            ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
          },
        },
        breakpoints: {
          sm: '640px',
        },
      } as ThemeTokens;
    }
  }

  override render(): ReactNode {
    const {
      label,
      variant,
      size,
      fullWidth,
      disabled,
      className,
      testId,
      ...props
    } = this.props;

    const theme = this.getTheme();
    const buttonStyles = getCustomButtonStyles(theme, variant, size, fullWidth, disabled);

    return (
      <button
        className={`${buttonStyles} ${className || ''}`}
        disabled={disabled}
        data-testid={testId}
        {...(props as any)}
      >
        {label}
      </button>
    );
  }
}

export default CustomButton;