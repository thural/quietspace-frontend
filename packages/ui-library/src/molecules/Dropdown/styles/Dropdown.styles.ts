/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IDropdownStyleConfig, DropdownVariant, DropdownPosition } from '../interfaces/IDropdown';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Dropdown component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IDropdownStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createDropdownStyles = (theme: ThemeTokens, config: IDropdownStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { height: string; padding: string; fontSize: string; iconSize: string }> = {
    xs: { height: '28px', padding: '4px 8px', fontSize: theme.typography.fontSize.xs, iconSize: '12px' },
    sm: { height: '32px', padding: '6px 12px', fontSize: theme.typography.fontSize.sm, iconSize: '14px' },
    md: { height: '40px', padding: '8px 16px', fontSize: theme.typography.fontSize.base, iconSize: '16px' },
    lg: { height: '48px', padding: '12px 20px', fontSize: theme.typography.fontSize.lg, iconSize: '18px' },
    xl: { height: '56px', padding: '16px 24px', fontSize: theme.typography.fontSize.xl, iconSize: '20px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.medium,
      color: theme.colors.text.primary,
      hover: {
        background: theme.colors.background.secondary,
        border: theme.colors.brand[400]
      },
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[200]}`
      }
    },
    primary: {
      background: theme.colors.brand[500],
      border: theme.colors.brand[500],
      color: theme.colors.text.inverse,
      hover: {
        background: theme.colors.brand[600],
        border: theme.colors.brand[600]
      },
      focus: {
        border: theme.colors.brand[600],
        boxShadow: `0 0 0 2px ${theme.colors.brand[200]}`
      }
    },
    secondary: {
      background: theme.colors.background.tertiary,
      border: theme.colors.border.medium,
      color: theme.colors.text.primary,
      hover: {
        background: theme.colors.background.secondary,
        border: theme.colors.border.light
      },
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[200]}`
      }
    },
    outline: {
      background: 'transparent',
      border: theme.colors.brand[500],
      color: theme.colors.brand[500],
      hover: {
        background: theme.colors.brand[50],
        border: theme.colors.brand[600]
      },
      focus: {
        border: theme.colors.brand[600],
        boxShadow: `0 0 0 2px ${theme.colors.brand[200]}`
      }
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      color: theme.colors.text.primary,
      hover: {
        background: theme.colors.background.secondary,
        border: 'transparent'
      },
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[200]}`
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    position: relative;
    display: inline-block;
    width: 100%;
    
    .dropdown-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: ${sizeMap[config.size || 'md'].height};
      padding: ${sizeMap[config.size || 'md'].padding};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      color: ${colors.color};
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      line-height: 1;
      cursor: ${config.disabled ? 'not-allowed' : 'pointer'};
      transition: all 0.2s ease;
      
      ${config.disabled ? css`
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      ` : ''}
      
      ${config.loading ? css`
        opacity: 0.7;
        cursor: wait;
      ` : ''}
      
      &:hover:not(:disabled):not(.loading) {
        background: ${colors.hover.background};
        border-color: ${colors.hover.border};
      }
      
      &:focus-visible {
        outline: none;
        border-color: ${colors.focus.border};
        box-shadow: ${colors.focus.boxShadow};
      }
      
      .dropdown-trigger-content {
        display: flex;
        align-items: center;
        flex: 1;
        min-width: 0;
        
        .dropdown-placeholder {
          color: ${theme.colors.text.secondary};
        }
        
        .dropdown-value {
          color: inherit;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .dropdown-multi-value {
          display: flex;
          flex-wrap: wrap;
          gap: ${theme.spacing.xs};
          align-items: center;
          
          .dropdown-multi-item {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            padding: 2px ${theme.spacing.xs};
            background: ${theme.colors.brand[100]};
            color: ${theme.colors.brand[700]};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.xs};
            
            .dropdown-multi-item-remove {
              cursor: pointer;
              opacity: 0.7;
              transition: opacity 0.2s ease;
              
              &:hover {
                opacity: 1;
              }
            }
          }
        }
      }
      
      .dropdown-trigger-icons {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
        
        .dropdown-clear {
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.2s ease;
          
          &:hover {
            opacity: 1;
          }
        }
        
        .dropdown-arrow {
          transition: transform 0.2s ease;
          
          &.open {
            transform: rotate(180deg);
          }
        }
        
        .dropdown-loading {
          animation: dropdown-spin 1s linear infinite;
        }
      }
    }
    
    .dropdown-menu {
      position: absolute;
      z-index: 1000;
      min-width: 100%;
      max-width: 300px;
      max-height: 300px;
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      box-shadow: ${theme.shadows.lg};
      overflow: hidden;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-8px);
      transition: all 0.2s ease;
      
      ${config.open ? css`
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      ` : ''}
      
      ${config.position === 'bottom-left' ? css`
        top: 100%;
        left: 0;
        margin-top: ${theme.spacing.xs};
      ` : ''}
      
      ${config.position === 'bottom-right' ? css`
        top: 100%;
        right: 0;
        margin-top: ${theme.spacing.xs};
      ` : ''}
      
      ${config.position === 'top-left' ? css`
        bottom: 100%;
        left: 0;
        margin-bottom: ${theme.spacing.xs};
      ` : ''}
      
      ${config.position === 'top-right' ? css`
        bottom: 100%;
        right: 0;
        margin-bottom: ${theme.spacing.xs};
      ` : ''}
      
      .dropdown-search {
        padding: ${theme.spacing.sm};
        border-bottom: 1px solid ${theme.colors.border.light};
        
        .dropdown-search-input {
          width: 100%;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          
          &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
          }
        }
      }
      
      .dropdown-select-all {
        padding: ${theme.spacing.sm};
        border-bottom: 1px solid ${theme.colors.border.light};
        
        .dropdown-select-all-checkbox {
          cursor: pointer;
        }
      }
      
      .dropdown-content {
        max-height: 250px;
        overflow-y: auto;
        
        .dropdown-group {
          .dropdown-group-label {
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.secondary};
            background: ${theme.colors.background.secondary};
            border-bottom: 1px solid ${theme.colors.border.light};
          }
          
          .dropdown-group-options {
            .dropdown-option {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              padding: ${theme.spacing.sm} ${theme.spacing.md};
              cursor: pointer;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: ${theme.colors.background.secondary};
              }
              
              &.highlighted {
                background: ${theme.colors.brand[50]};
              }
              
              &.selected {
                background: ${theme.colors.brand[100]};
                color: ${theme.colors.brand[700]};
              }
              
              &.disabled {
                opacity: 0.5;
                cursor: not-allowed;
                pointer-events: none;
              }
              
              .dropdown-option-checkbox {
                margin-right: ${theme.spacing.xs};
              }
              
              .dropdown-option-icon {
                flex-shrink: 0;
                opacity: 0.7;
              }
              
              .dropdown-option-content {
                flex: 1;
                min-width: 0;
                
                .dropdown-option-label {
                  font-weight: ${theme.typography.fontWeight.medium};
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }
                
                .dropdown-option-description {
                  font-size: ${theme.typography.fontSize.sm};
                  color: ${theme.colors.text.secondary};
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }
              }
            }
          }
        }
      }
      
      .dropdown-empty,
      .dropdown-loading,
      .dropdown-no-results {
        padding: ${theme.spacing.lg};
        text-align: center;
        color: ${theme.colors.text.secondary};
        font-size: ${theme.typography.fontSize.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for Dropdown
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .dropdown-trigger {
      height: 36px;
      padding: 6px 12px;
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .dropdown-menu {
      max-width: 280px;
      max-height: 250px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .dropdown-trigger {
      height: 32px;
      padding: 4px 8px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .dropdown-menu {
      max-width: 260px;
      max-height: 200px;
    }
  }
`;

/**
 * Creates animation keyframes for dropdown
 * @returns {string} CSS string for animations
 */
export const createDropdownAnimations = (): string => css`
  @keyframes dropdown-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes dropdown-fade-in {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes dropdown-fade-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-8px);
    }
  }
`;
