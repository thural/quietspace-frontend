/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITabsStyleConfig } from '../interfaces/ITabs';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Tabs component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITabsStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTabsStyles = (theme: ThemeTokens, config: ITabsStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const variantStyles = {
    default: css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      
      .tab-item {
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        color: ${theme.colors.text.secondary};
        
        &:hover {
          color: ${theme.colors.text.primary};
          background: ${theme.colors.background.secondary};
        }
        
        &.active {
          color: ${theme.colors.brand[500]};
          border-bottom-color: ${theme.colors.brand[500]};
          background: ${theme.colors.background.primary};
        }
      }
    `,
    pills: css`
      background: ${theme.colors.background.secondary};
      border: none;
      border-radius: ${theme.radius.lg};
      
      .tab-item {
        background: transparent;
        border: none;
        border-radius: ${theme.radius.md};
        color: ${theme.colors.text.secondary};
        
        &:hover {
          color: ${theme.colors.text.primary};
          background: ${theme.colors.background.tertiary};
        }
        
        &.active {
          color: ${theme.colors.text.inverse};
          background: ${theme.colors.brand[500]};
        }
      }
    `,
    underline: css`
      background: transparent;
      border: none;
      border-bottom: 1px solid ${theme.colors.border.medium};
      
      .tab-item {
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        color: ${theme.colors.text.secondary};
        
        &:hover {
          color: ${theme.colors.text.primary};
        }
        
        &.active {
          color: ${theme.colors.brand[500]};
          border-bottom-color: ${theme.colors.brand[500]};
        }
      }
    `,
    segmented: css`
      background: ${theme.colors.background.secondary};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      
      .tab-item {
        background: transparent;
        border: none;
        color: ${theme.colors.text.secondary};
        
        &:hover {
          color: ${theme.colors.text.primary};
        }
        
        &.active {
          color: ${theme.colors.text.primary};
          background: ${theme.colors.background.primary};
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
      }
    `
  };

  const orientationStyles = {
    horizontal: css`
      flex-direction: row;
      
      .tab-item {
        border-bottom: 2px solid transparent;
      }
    `,
    vertical: css`
      flex-direction: column;
      
      .tab-item {
        border-bottom: none;
        border-right: 2px solid transparent;
        
        &.active {
          border-right-color: ${theme.colors.brand[500]};
        }
      }
    `
  };

  return css`
    display: flex;
    position: relative;
    width: 100%;
    background: ${variantStyles[config.variant || 'default']};
    border: 1px solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    overflow: hidden;
    
    ${config.orientation === 'vertical' ? orientationStyles.vertical : orientationStyles.horizontal}
    
    ${config.centered ? css`
      justify-content: center;
    ` : ''}
    
    ${config.grow ? css`
      .tab-item {
        flex: 1;
      }
    ` : ''}
    
    ${config.justify ? css`
      justify-content: space-between;
    ` : ''}
    
    ${config.showBorder ? css`
      border: 1px solid ${theme.colors.border.medium};
    ` : ''}
    
    ${config.scrollable ? css`
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    ` : ''}
    
    .tab-item {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${sizeMap[config.size || 'md']};
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.secondary};
      background: transparent;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
      user-select: none;
      
      &:hover {
        color: ${theme.colors.text.primary};
        background: ${theme.colors.background.secondary};
      }
      
      &.active {
        color: ${theme.colors.brand[500]};
        background: ${config.variant === 'segmented' ? theme.colors.background.primary : 'transparent'};
        
        ${config.variant === 'default' ? css`
          border-bottom-color: ${theme.colors.brand[500]};
        ` : ''}
        
        ${config.variant === 'underline' ? css`
          border-bottom-color: ${theme.colors.brand[500]};
        ` : ''}
        
        ${config.variant === 'pills' ? css`
          color: ${theme.colors.text.inverse};
          background: ${theme.colors.brand[500]};
        ` : ''}
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        
        &:hover {
          color: ${theme.colors.text.secondary};
          background: transparent;
        }
      }
    }
  `;
};

/**
 * Creates styles for tabs container
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITabsStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTabsContainerStyles = (theme: ThemeTokens, config: ITabsStyleConfig = {}): string => {
  const positionStyles = {
    top: css`
      flex-direction: column;
    `,
    right: css`
      flex-direction: row-reverse;
    `,
    bottom: css`
      flex-direction: column-reverse;
    `,
    left: css`
      flex-direction: row;
    `
  };

  return css`
    display: flex;
    width: 100%;
    height: 100%;
    
    ${config.position ? positionStyles[config.position] : ''}
    
    ${config.orientation === 'vertical' ? css`
      flex-direction: row;
      
      .tabs-list {
        flex-direction: column;
        width: 200px;
        min-width: 200px;
      }
      
      .tabs-content {
        flex: 1;
      }
    ` : css`
      flex-direction: column;
      
      .tabs-list {
        flex-direction: row;
      }
      
      .tabs-content {
        flex: 1;
      }
    `}
  `;
};

/**
 * Creates styles for tabs list
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITabsStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTabsListStyles = (theme: ThemeTokens, config: ITabsStyleConfig = {}): string => css`
  display: flex;
  position: relative;
  width: 100%;
  
  ${config.orientation === 'vertical' ? css`
    flex-direction: column;
    border-right: 1px solid ${theme.colors.border.light};
  ` : css`
    flex-direction: row;
    border-bottom: 1px solid ${theme.colors.border.light};
  `}
  
  ${config.showOverflowIndicators ? css`
    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 20px;
      pointer-events: none;
      z-index: 1;
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    
    &::before {
      left: 0;
      background: linear-gradient(to right, ${theme.colors.background.primary}, transparent);
    }
    
    &::after {
      right: 0;
      background: linear-gradient(to left, ${theme.colors.background.primary}, transparent);
    }
    
    &.scroll-left::before {
      opacity: 1;
    }
    
    &.scroll-right::after {
      opacity: 1;
    }
  ` : ''}
`;

/**
 * Creates styles for tab item
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITabsStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTabItemStyles = (theme: ThemeTokens, config: ITabsStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  return css`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${sizeMap[config.size || 'md']};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.secondary};
    background: transparent;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
    user-select: none;
    position: relative;
    
    ${config.orientation === 'vertical' ? css`
      width: 100%;
      text-align: left;
      justify-content: flex-start;
    ` : ''}
    
    &:hover {
      color: ${theme.colors.text.primary};
      background: ${theme.colors.background.secondary};
    }
    
    &.active {
      color: ${theme.colors.brand[500]};
      background: ${config.variant === 'segmented' ? theme.colors.background.primary : 'transparent'};
      
      ${config.variant === 'default' ? css`
        border-bottom-color: ${theme.colors.brand[500]};
      ` : ''}
      
      ${config.variant === 'underline' ? css`
        border-bottom-color: ${theme.colors.brand[500]};
      ` : ''}
      
      ${config.variant === 'pills' ? css`
        color: ${theme.colors.text.inverse};
        background: ${theme.colors.brand[500]};
      ` : ''}
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      
      &:hover {
        color: ${theme.colors.text.secondary};
        background: transparent;
      }
    }
    
    .tab-icon {
      margin-right: ${theme.spacing.xs};
      display: flex;
      align-items: center;
    }
    
    .tab-badge {
      margin-left: ${theme.spacing.xs};
      background: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      font-size: ${theme.typography.fontSize.xs};
      padding: 2px 6px;
      border-radius: ${theme.radius.sm};
      min-width: 18px;
      text-align: center;
    }
  `;
};

/**
 * Creates styles for tabs content
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITabsStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTabsContentStyles = (theme: ThemeTokens, config: ITabsStyleConfig = {}): string => css`
  flex: 1;
  padding: ${theme.spacing.lg};
  background: ${theme.colors.background.primary};
  
  ${config.animated ? css`
    .tab-panel {
      animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  ` : ''}
`;

/**
 * Creates styles for tab panel
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTabPanelStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: 100%;
  
  &.hidden {
    display: none;
  }
`;

/**
 * Creates styles for scroll indicators
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createScrollIndicatorStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to right, ${theme.colors.background.primary}, transparent);
  cursor: pointer;
  z-index: 2;
  transition: opacity 0.2s ease;
  
  &.left {
    left: 0;
  }
  
  &.right {
    right: 0;
    background: linear-gradient(to left, ${theme.colors.background.primary}, transparent);
  }
  
  &:hover {
    opacity: 0.8;
  }
  
  &.disabled {
    opacity: 0;
    cursor: not-allowed;
  }
`;

/**
 * Creates responsive styles for Tabs
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .tabs-container {
      .tabs-list {
        .tab-item {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          font-size: ${theme.typography.fontSize.sm};
        }
      }
      
      .tabs-content {
        padding: ${theme.spacing.md};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .tabs-container {
      .tabs-list {
        .tab-item {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          font-size: ${theme.typography.fontSize.xs};
          
          .tab-icon {
            margin-right: ${theme.spacing.xxs};
          }
          
          .tab-badge {
            margin-left: ${theme.spacing.xxs};
            font-size: 10px;
            padding: 1px 4px;
          }
        }
      }
      
      .tabs-content {
        padding: ${theme.spacing.sm};
      }
    }
  }
`;
