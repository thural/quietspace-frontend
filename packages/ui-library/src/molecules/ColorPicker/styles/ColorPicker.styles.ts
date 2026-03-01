/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IColorPickerStyleConfig, ColorPickerVariant, ColorPickerFormat } from '../interfaces/IColorPicker';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for ColorPicker component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IColorPickerStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createColorPickerStyles = (theme: ThemeTokens, config: IColorPickerStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; height: string; iconSize: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: '24px', iconSize: '14px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: '32px', iconSize: '16px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: '40px', iconSize: '18px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: '48px', iconSize: '20px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: '56px', iconSize: '24px' }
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
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      color: theme.colors.brand[500]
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
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      color: theme.colors.brand[600]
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
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      color: theme.colors.semantic.success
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
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      color: theme.colors.brand[500]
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
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      color: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    position: relative;
    
    .color-picker-wrapper {
      display: flex;
      align-items: center;
      width: 100%;
      height: ${size.height};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      &.error {
        border-color: ${colors.errorBorder};
        
        &:focus-within {
          box-shadow: 0 0 0 2px ${colors.error};
        }
      }
      
      .color-picker-input {
        flex: 1;
        width: 100%;
        height: 100%;
        background: transparent;
        border: none;
        outline: none;
        font-size: ${size.fontSize};
        color: ${colors.text};
        padding: 0 ${size.padding};
        
        &::placeholder {
          color: ${colors.placeholder};
        }
        
        &:disabled {
          cursor: not-allowed;
        }
      }
      
      .color-picker-preview {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(${size.height} - 8px);
        height: calc(${size.height} - 8px);
        margin: 4px;
        background: ${colors.background};
        border: 1px solid ${colors.border};
        border-radius: ${theme.radius.xs};
        cursor: pointer;
        transition: all 0.2s ease;
        
        &:hover {
          border-color: ${colors.hover};
        }
        
        .color-preview-swatch {
          width: 100%;
          height: 100%;
          border-radius: ${theme.radius.xs};
          background: ${config.value || 'transparent'};
        }
      }
      
      .color-picker-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(${size.height} - 2px);
        height: calc(${size.height} - 2px);
        color: ${colors.icon};
        font-size: ${size.iconSize};
        cursor: pointer;
        transition: color 0.2s ease;
        
        &:hover {
          color: ${colors.color};
        }
      }
      
      .color-picker-clear {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(${size.height} - 2px);
        height: calc(${size.height} - 2px);
        color: ${colors.textSecondary};
        font-size: ${size.iconSize};
        cursor: pointer;
        transition: color 0.2s ease;
        
        &:hover {
          color: ${colors.text};
        }
      }
    }
    
    .color-picker-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      z-index: 1000;
      margin-top: ${theme.spacing.xs};
      background: ${theme.colors.background.primary};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      
      ${!config.isOpen && css`
        display: none;
      `}
      
      .color-picker-tabs {
        display: flex;
        border-bottom: 1px solid ${colors.border};
        
        .color-picker-tab {
          flex: 1;
          padding: ${theme.spacing.sm};
          background: transparent;
          border: none;
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.textSecondary};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
          
          &.active {
            color: ${colors.text};
            border-bottom: 2px solid ${colors.color};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
      
      .color-picker-content {
        padding: ${size.padding};
        min-height: 200px;
        
        .color-picker-palette {
          display: ${config.activeTab === 'palette' ? 'block' : 'none'};
          
          .palette-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: ${size.gap};
            
            .palette-title {
              font-size: ${size.fontSize};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
            }
          }
          
          .preset-colors {
            display: grid;
            grid-template-columns: repeat(8, 1fr);
            gap: ${theme.spacing.xs};
            margin-bottom: ${size.gap};
            
            .preset-color {
              width: 24px;
              height: 24px;
              border-radius: ${theme.radius.xs};
              cursor: pointer;
              transition: all 0.2s ease;
              border: 1px solid ${colors.border};
              
              &:hover {
                transform: scale(1.1);
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
              }
              
              &.selected {
                border: 2px solid ${colors.color};
                box-shadow: 0 0 0 2px ${colors.focus};
              }
            }
          }
          
          .custom-colors {
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.sm};
            
            .color-input-group {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              
              .color-input {
                flex: 1;
                padding: ${theme.spacing.xs};
                background: ${colors.background};
                border: 1px solid ${colors.border};
                border-radius: ${theme.radius.sm};
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.text};
                
                &:focus {
                  outline: 2px solid ${theme.colors.brand[500]};
                  outline-offset: 1px;
                }
              }
              
              .color-label {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                min-width: 40px;
              }
            }
          }
        }
        
        .color-picker-slider {
          display: ${config.activeTab === 'slider' ? 'block' : 'none'};
          
          .slider-header {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: ${size.gap};
            
            .slider-title {
              font-size: ${size.fontSize};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
            }
          }
          
          .color-sliders {
            display: flex;
            flex-direction: column;
            gap: ${size.gap};
            
            .color-slider {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              
              .slider-label {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                min-width: 60px;
              }
              
              .slider-track {
                flex: 1;
                height: 8px;
                border-radius: ${theme.radius.xs};
                position: relative;
                cursor: pointer;
                
                .slider-thumb {
                  position: absolute;
                  top: 50%;
                  transform: translate(-50%, -50%);
                  width: 16px;
                  height: 16px;
                  border-radius: 50%;
                  background: ${colors.text};
                  border: 2px solid ${colors.background};
                  cursor: grab;
                  
                  &:active {
                    cursor: grabbing;
                  }
                }
              }
              
              .slider-value {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.text};
                min-width: 40px;
                text-align: right;
              }
            }
          }
          
          .alpha-slider {
            .slider-track {
              background: linear-gradient(to right, transparent, ${config.value || '#000000'});
            }
          }
        }
        
        .color-picker-wheel {
          display: ${config.activeTab === 'wheel' ? 'block' : 'none'};
          
          .wheel-header {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: ${size.gap};
            
            .wheel-title {
              font-size: ${size.fontSize};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
            }
          }
          
          .color-wheel {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: ${size.gap};
            
            .wheel-container {
              position: relative;
              width: 200px;
              height: 200px;
              border-radius: 50%;
              background: conic-gradient(
                from 0deg,
                red,
                yellow,
                lime,
                cyan,
                blue,
                magenta,
                red
              );
              cursor: crosshair;
              
              .wheel-pointer {
                position: absolute;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: ${colors.text};
                border: 2px solid ${colors.background};
                transform: translate(-50%, -50%);
                pointer-events: none;
              }
            }
            
            .brightness-slider {
              display: flex;
              flex-direction: column;
              gap: ${theme.spacing.xs};
              
              .slider-track {
                width: 20px;
                height: 200px;
                border-radius: ${theme.radius.xs};
                background: linear-gradient(to bottom, white, black);
                position: relative;
                cursor: pointer;
                
                .slider-thumb {
                  position: absolute;
                  left: 50%;
                  transform: translate(-50%, -50%);
                  width: 16px;
                  height: 16px;
                  border-radius: 50%;
                  background: ${colors.text};
                  border: 2px solid ${colors.background};
                  cursor: grab;
                  
                  &:active {
                    cursor: grabbing;
                  }
                }
              }
            }
          }
          
          .alpha-wheel {
            margin-top: ${size.gap};
            
            .alpha-track {
              width: 100%;
              height: 8px;
              border-radius: ${theme.radius.xs};
              background: linear-gradient(to right, transparent, ${config.value || '#000000'});
              position: relative;
              cursor: pointer;
              
              .alpha-thumb {
                position: absolute;
                top: 50%;
                transform: translate(-50%, -50%);
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: ${colors.text};
                border: 2px solid ${colors.background};
                cursor: grab;
                
                &:active {
                  cursor: grabbing;
                }
              }
            }
          }
        }
      }
    }
    
    .color-picker-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: ${size.height};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .color-picker-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.errorBorder};
      line-height: 1.4;
    }
  `;
};

/**
 * Creates responsive styles for ColorPicker
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .color-picker-dropdown {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 90vw;
      max-width: 320px;
      max-height: 80vh;
      overflow-y: auto;
    }
    
    .preset-colors {
      grid-template-columns: repeat(6, 1fr) !important;
    }
    
    .color-wheel {
      flex-direction: column !important;
      
      .wheel-container {
        width: 160px !important;
        height: 160px !important;
      }
      
      .brightness-slider {
        .slider-track {
          width: 100% !important;
          height: 20px !important;
          background: linear-gradient(to right, white, black) !important;
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .color-picker-wrapper {
      height: 36px;
    }
    
    .color-picker-input {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .color-picker-dropdown {
      width: 95vw;
    }
    
    .preset-colors {
      grid-template-columns: repeat(4, 1fr) !important;
    }
    
    .color-wheel {
      .wheel-container {
        width: 140px !important;
        height: 140px !important;
      }
    }
  }
`;

/**
 * Creates animation keyframes for color picker
 * @returns {string} CSS string for animations
 */
export const createColorPickerAnimations = (): string => css`
  @keyframes color-picker-dropdown-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes color-picker-dropdown-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes color-picker-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes color-picker-swatch-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
  }
  
  @keyframes color-picker-wheel-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes color-picker-slider-slide {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
