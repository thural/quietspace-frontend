import type { EnhancedTheme } from '../src/utils/theme-utils';
import { PureComponent, ReactNode } from 'react';
/** @jsxImportSource @emotion/react */
import { css, SerializedStyles } from '@emotion/react';
import { ComponentSize } from '../src/utils/themeTokenHelpers';

interface ICustomButtonProps {
  label?: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark';
  size?: ComponentSize;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

// Enterprise emotion CSS for custom button styling with theme tokens
const getCustomButtonStyles = (
  theme?: EnhancedTheme,
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark',
  size?: ComponentSize,
  fullWidth?: boolean,
  disabled?: boolean
): SerializedStyles => {
  const sizeMap: Record<string, string> = {
    xs: `${theme?.spacing?.xs || '4px'} ${theme?.spacing?.sm || '8px'}`,
    sm: `${theme?.spacing?.sm || '8px'} ${theme?.spacing?.md || '16px'}`,
    md: `${theme?.spacing?.md || '16px'} ${theme?.spacing?.lg || '24px'}`,
    lg: `${theme?.spacing?.lg || '24px'} ${theme?.spacing?.xl || '32px'}`,
    xl: `${theme?.spacing?.xl || '32px'} ${theme?.spacing?.xl || '32px'}`
  };

  const fontSizeMap: Record<string, string> = {
    xs: theme?.typography?.fontSize?.xs || '12px',
    sm: theme?.typography?.fontSize?.sm || '14px',
    md: theme?.typography?.fontSize?.base || '16px',
    lg: theme?.typography?.fontSize?.lg || '18px',
    xl: theme?.typography?.fontSize?.xl || '20px'
  };

  const responsiveSizeMap: Record<string, string> = {
    xs: `${theme?.spacing?.xs || '4px'} ${theme?.spacing?.xs || '4px'}`,
    sm: `${theme?.spacing?.xs || '4px'} ${theme?.spacing?.sm || '8px'}`,
    md: `${theme?.spacing?.sm || '8px'} ${theme?.spacing?.md || '16px'}`,
    lg: `${theme?.spacing?.md || '16px'} ${theme?.spacing?.lg || '24px'}`,
    xl: `${theme?.spacing?.lg || '24px'} ${theme?.spacing?.lg || '24px'}`
  };

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    transition: all ${theme?.animation?.duration?.fast || '0.2s'} ${theme?.animation?.easing?.ease || 'ease'};
    font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, sans-serif'};
    font-weight: ${theme?.typography?.fontWeight?.medium || '500'};
    text-decoration: none;
    outline: none;
    
    /* Size variants using theme spacing tokens */
    padding: ${sizeMap[size || 'md']};
    
    /* Font size using theme typography tokens */
    font-size: ${fontSizeMap[size || 'md']};
    
    /* Border radius using theme radius tokens */
    border-radius: ${theme?.radius?.md || '6px'};
    
    /* Full width modifier */
    ${fullWidth && css`
      width: 100%;
    `}
    
    /* Primary variant using theme color tokens */
    ${variant === 'primary' && css`
      background-color: ${theme?.colors?.brand?.[500] || '#007bff'};
      color: ${theme?.colors?.text?.inverse || '#ffffff'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.brand?.[600] || '#0056b3'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.brand?.[300] || '#80bdff'};
        outline-offset: 2px;
      }
    `}
    
    /* Secondary variant using theme color tokens */
    ${variant === 'secondary' && css`
      background-color: ${theme?.colors?.background?.secondary || '#f8f9fa'};
      color: ${theme?.colors?.text?.primary || '#212529'};
      border: 1px solid ${theme?.colors?.border?.medium || '#6c757d'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.background?.tertiary || '#e9ecef'};
        border-color: ${theme?.colors?.border?.dark || '#495057'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.brand?.[300] || '#80bdff'};
        outline-offset: 2px;
      }
    `}
    
    /* Success variant using theme semantic tokens */
    ${variant === 'success' && css`
      background-color: ${theme?.colors?.semantic?.success || '#28a745'};
      color: ${theme?.colors?.text?.inverse || '#ffffff'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.semantic?.success || '#218838'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.semantic?.success || '#7dd87d'};
        outline-offset: 2px;
      }
    `}
    
    /* Warning variant using theme semantic tokens */
    ${variant === 'warning' && css`
      background-color: ${theme?.colors?.semantic?.warning || '#ffc107'};
      color: ${theme?.colors?.text?.primary || '#212529'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.semantic?.warning || '#e0a800'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.semantic?.warning || '#ffda6a'};
        outline-offset: 2px;
      }
    `}
    
    /* Danger variant using theme semantic tokens */
    ${variant === 'danger' && css`
      background-color: ${theme?.colors?.semantic?.error || '#dc3545'};
      color: ${theme?.colors?.text?.inverse || '#ffffff'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.semantic?.error || '#c82333'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.semantic?.error || '#f1b0b7'};
        outline-offset: 2px;
      }
    `}
    
    /* Info variant using theme semantic tokens */
    ${variant === 'info' && css`
      background-color: ${theme?.colors?.semantic?.info || '#17a2b8'};
      color: ${theme?.colors?.text?.inverse || '#ffffff'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.semantic?.info || '#138496'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.semantic?.info || '#7dd3d3'};
        outline-offset: 2px;
      }
    `}
    
    /* Light variant using theme color tokens */
    ${variant === 'light' && css`
      background-color: ${theme?.colors?.background?.secondary || '#f8f9fa'};
      color: ${theme?.colors?.text?.primary || '#212529'};
      border: 1px solid ${theme?.colors?.border?.light || '#dee2e6'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.background?.tertiary || '#e9ecef'};
        border-color: ${theme?.colors?.border?.medium || '#6c757d'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.brand?.[300] || '#80bdff'};
        outline-offset: 2px;
      }
    `}
    
    /* Dark variant using theme neutral tokens */
    ${variant === 'dark' && css`
      background-color: ${theme?.colors?.neutral?.[800] || '#343a40'};
      color: ${theme?.colors?.text?.inverse || '#ffffff'};
      
      &:hover:not(:disabled) {
        background-color: ${theme?.colors?.neutral?.[900] || '#212529'};
        transform: translateY(-1px);
        box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.brand?.[300] || '#80bdff'};
        outline-offset: 2px;
      }
    `}
    
    /* Active state */
    &:active {
      transform: translateY(0);
      box-shadow: ${theme?.shadows?.sm || '0 2px 4px rgba(0, 0, 0, 0.1)'};
    }
    
    /* Disabled state using theme tokens */
    &:disabled {
      background-color: ${theme?.colors?.border?.medium || '#6c757d'};
      color: ${theme?.colors?.text?.tertiary || '#6c757d'};
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
      opacity: 0.6;
    }
    
    /* Responsive design using theme breakpoints */
    @media (max-width: ${theme?.breakpoints?.sm || '768px'}) {
      padding: ${responsiveSizeMap[size || 'md']};
      font-size: ${theme?.typography?.fontSize?.sm || '14px'};
    }
  `;
};

class CustomButton extends PureComponent<ICustomButtonProps> {
  static defaultProps: Partial<ICustomButtonProps> = {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    disabled: false
  };

  override render(): ReactNode {
    const {
      label,
      variant,
      size,
      fullWidth,
      disabled,
      className,
      ...props
    } = this.props;

    return (
      <button
        css={getCustomButtonStyles(undefined, variant, size, fullWidth, disabled)}
        disabled={disabled}
        className={className}
        {...(props as any)}
      >
        {label}
      </button>
    );
  }
}

export default CustomButton;