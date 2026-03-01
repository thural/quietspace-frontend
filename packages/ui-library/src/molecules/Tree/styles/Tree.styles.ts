/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITreeStyleConfig, TreeVariant } from '../interfaces/ITree';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Tree component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITreeStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTreeStyles = (theme: ThemeTokens, config: ITreeStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { fontSize: string; lineHeight: string; padding: string; gap: string; indent: string }> = {
    xs: { fontSize: theme.typography.fontSize.xs, lineHeight: '1.2', padding: '2px 4px', gap: theme.spacing.xs, indent: '16px' },
    sm: { fontSize: theme.typography.fontSize.sm, lineHeight: '1.3', padding: '4px 6px', gap: theme.spacing.xs, indent: '20px' },
    md: { fontSize: theme.typography.fontSize.base, lineHeight: '1.4', padding: '6px 8px', gap: theme.spacing.sm, indent: '24px' },
    lg: { fontSize: theme.typography.fontSize.lg, lineHeight: '1.5', padding: '8px 12px', gap: theme.spacing.sm, indent: '28px' },
    xl: { fontSize: theme.typography.fontSize.xl, lineHeight: '1.6', padding: '10px 16px', gap: theme.spacing.md, indent: '32px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      color: theme.colors.text.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      line: theme.colors.border.medium,
      expandIcon: theme.colors.text.secondary
    },
    primary: {
      background: theme.colors.brand[50],
      color: theme.colors.text.primary,
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      selected: theme.colors.brand[200],
      selectedColor: theme.colors.brand[800],
      line: theme.colors.brand[300],
      expandIcon: theme.colors.brand[500]
    },
    secondary: {
      background: theme.colors.background.secondary,
      color: theme.colors.text.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      selected: theme.colors.semantic.success + '20',
      selectedColor: theme.colors.semantic.success,
      line: theme.colors.border.medium,
      expandIcon: theme.colors.semantic.success
    },
    outline: {
      background: 'transparent',
      color: theme.colors.text.primary,
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      line: theme.colors.border.medium,
      expandIcon: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      color: theme.colors.text.primary,
      border: 'transparent',
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      line: theme.colors.border.light,
      expandIcon: theme.colors.text.secondary
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    background: ${colors.background};
    border: 1px solid ${colors.border};
    border-radius: ${theme.radius.md};
    overflow: hidden;
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    .tree-container {
      display: flex;
      flex-direction: column;
      width: 100%;
      max-height: ${config.virtual ? `${config.virtualHeight || 400}px` : 'none'};
      overflow-y: ${config.virtual ? 'auto' : 'visible'};
    }
    
    .tree-list {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: ${theme.spacing.sm};
    }
    
    .tree-node {
      display: flex;
      flex-direction: column;
      width: 100%;
      position: relative;
      
      .tree-node-content {
        display: flex;
        align-items: center;
        gap: ${size.gap};
        padding: ${size.padding};
        font-size: ${size.fontSize};
        line-height: ${size.lineHeight};
        color: ${colors.color};
        cursor: pointer;
        transition: all 0.2s ease;
        border-radius: ${theme.radius.sm};
        user-select: none;
        
        &:hover {
          background: ${colors.hover};
        }
        
        &.selected {
          background: ${colors.selected};
          color: ${colors.selectedColor};
          font-weight: ${theme.typography.fontWeight.semibold};
        }
        
        &.disabled {
          opacity: 0.5;
          cursor: not-allowed;
          pointer-events: none;
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 1px;
        }
      }
      
      .tree-node-children {
        display: flex;
        flex-direction: column;
        width: 100%;
        margin-left: ${size.indent};
        position: relative;
        
        ${config.showLine && css`
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: -${size.indent};
            width: 1px;
            height: 100%;
            background: ${colors.line};
          }
        `}
      }
    }
    
    .tree-expand-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      color: ${colors.expandIcon};
      cursor: pointer;
      transition: transform 0.2s ease;
      
      &.expanded {
        transform: rotate(90deg);
      }
      
      &:hover {
        color: ${theme.colors.brand[500]};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 1px;
        border-radius: 50%;
      }
    }
    
    .tree-node-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${colors.expandIcon};
      font-size: ${size.fontSize};
    }
    
    .tree-node-title {
      flex: 1;
      display: flex;
      align-items: center;
      line-height: ${size.lineHeight};
    }
    
    .tree-node-checkbox {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border: 2px solid ${colors.border};
      border-radius: ${theme.radius.xs};
      background: ${theme.colors.background.primary};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &.checked {
        background: ${theme.colors.brand[500]};
        border-color: ${theme.colors.brand[500]};
        
        &::after {
          content: '✓';
          color: ${theme.colors.text.inverse};
          font-size: 10px;
          font-weight: bold;
        }
      }
      
      &.indeterminate {
        background: ${theme.colors.brand[500]};
        border-color: ${theme.colors.brand[500]};
        
        &::after {
          content: '−';
          color: ${theme.colors.text.inverse};
          font-size: 10px;
          font-weight: bold;
        }
      }
      
      &:hover {
        border-color: ${theme.colors.brand[500]};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 1px;
      }
    }
    
    .tree-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .tree-empty {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
    }
    
    /* Drag and drop styles */
    .tree-node.dragging {
      opacity: 0.5;
    }
    
    .tree-node.drag-over {
      background: ${colors.hover};
      border: 2px dashed ${theme.colors.brand[500]};
    }
    
    .tree-node.drag-over-before {
      border-top: 2px solid ${theme.colors.brand[500]};
    }
    
    .tree-node.drag-over-after {
      border-bottom: 2px solid ${theme.colors.brand[500]};
    }
  `;
};

/**
 * Creates responsive styles for Tree
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .tree-node-content {
      padding: 4px 6px;
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .tree-node-children {
      margin-left: 20px;
    }
    
    .tree-expand-icon {
      width: 14px;
      height: 14px;
    }
    
    .tree-node-checkbox {
      width: 14px;
      height: 14px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .tree-node-content {
      padding: 2px 4px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .tree-node-children {
      margin-left: 16px;
    }
    
    .tree-expand-icon {
      width: 12px;
      height: 12px;
    }
    
    .tree-node-checkbox {
      width: 12px;
      height: 12px;
    }
  }
`;

/**
 * Creates animation keyframes for tree
 * @returns {string} CSS string for animations
 */
export const createTreeAnimations = (): string => css`
  @keyframes tree-node-expand {
    from {
      opacity: 0;
      max-height: 0;
    }
    to {
      opacity: 1;
      max-height: 1000px;
    }
  }
  
  @keyframes tree-node-collapse {
    from {
      opacity: 1;
      max-height: 1000px;
    }
    to {
      opacity: 0;
      max-height: 0;
    }
  }
  
  @keyframes tree-node-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes tree-node-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.02);
    }
  }
  
  @keyframes tree-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
