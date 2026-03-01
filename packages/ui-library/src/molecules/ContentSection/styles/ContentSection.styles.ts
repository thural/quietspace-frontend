/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IContentSectionStyleConfig, ContentSectionVariant, ContentSectionLayout } from '../interfaces/IContentSection';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for ContentSection component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IContentSectionStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createContentSectionStyles = (theme: ThemeTokens, config: IContentSectionStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; borderRadius: string; spacing: string }> = {
    xs: { padding: '8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, borderRadius: theme.radius.sm, spacing: theme.spacing.xs },
    sm: { padding: '12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, borderRadius: theme.radius.sm, spacing: theme.spacing.sm },
    md: { padding: '16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, borderRadius: theme.radius.md, spacing: theme.spacing.md },
    lg: { padding: '20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.md, borderRadius: theme.radius.md, spacing: theme.spacing.lg },
    xl: { padding: '24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, borderRadius: theme.radius.lg, spacing: theme.spacing.xl }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      selected: theme.colors.brand[100],
      selectedBorder: theme.colors.brand[600],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + '20',
      selected: theme.colors.semantic.success + '10',
      selectedBorder: theme.colors.semantic.success,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  // Layout styles
  const layoutStyles: Record<ContentSectionLayout, string> = {
    default: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
    `,
    grid: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: ${size.gap};
      
      @media (max-width: ${theme.breakpoints.sm}) {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: ${theme.spacing.sm};
      }
      
      @media (max-width: ${theme.breakpoints.xs}) {
        grid-template-columns: 1fr;
        gap: ${theme.spacing.xs};
      }
    `,
    list: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
    `,
    masonry: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: ${size.gap};
      grid-auto-rows: max-content;
      
      @media (max-width: ${theme.breakpoints.sm}) {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: ${theme.spacing.sm};
      }
      
      @media (max-width: ${theme.breakpoints.xs}) {
        grid-template-columns: 1fr;
        gap: ${theme.spacing.xs};
      }
    `,
    carousel: css`
      display: flex;
      gap: ${size.gap};
      overflow-x: auto;
      overflow-y: hidden;
      scroll-snap-type: x mandatory;
      
      &::-webkit-scrollbar {
        height: 8px;
      }
      
      &::-webkit-scrollbar-track {
        background: ${theme.colors.border.light};
        border-radius: ${theme.radius.sm};
      }
      
      &::-webkit-scrollbar-thumb {
        background: ${theme.colors.border.medium};
        border-radius: ${theme.radius.sm};
      }
    `
  };

  return css`
    .content-section {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: ${size.padding};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${size.borderRadius};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      ${config.loading ? css`
        opacity: 0.7;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      .content-section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: ${size.gap};
        padding-bottom: ${size.gap};
        border-bottom: 1px solid ${colors.border};
        
        .content-section-title {
          font-size: ${theme.typography.fontSize.xl};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          margin: 0;
        }
        
        .content-section-subtitle {
          font-size: ${theme.typography.fontSize.base};
          color: ${colors.textSecondary};
          margin: 0;
        }
        
        .content-section-controls {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }
      }
      
      .content-section-filters {
        display: flex;
        flex-wrap: wrap;
        gap: ${theme.spacing.sm};
        margin-bottom: ${size.gap};
        
        .content-section-filter {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.text};
          transition: all 0.2s ease;
          
          &:hover {
            border-color: ${colors.hover};
          }
          
          &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${colors.focus};
          }
        }
      }
      
      .content-section-sort {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        margin-bottom: ${size.gap};
        
        .content-section-sort-option {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover {
            border-color: ${colors.hover};
          }
          
          &.active {
            background: ${colors.selected};
            border-color: ${colors.selectedBorder};
            color: ${colors.text};
          }
        }
      }
      
      .content-section-content {
        ${config.layout ? layoutStyles[config.layout] : ''}
        
        .content-section-item {
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${size.borderRadius};
          padding: ${size.spacing};
          transition: all 0.2s ease;
          cursor: pointer;
          
          &:hover {
            border-color: ${colors.hover};
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          
          &.featured {
            border-color: ${colors.info};
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
          }
          
          &.disabled {
            opacity: 0.5;
            cursor: not-allowed;
            pointer-events: none;
          }
          
          .content-item-image {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-radius: ${theme.radius.sm};
            margin-bottom: ${theme.spacing.sm};
          }
          
          .content-item-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 48px;
            height: 48px;
            background: ${colors.background};
            border-radius: ${theme.radius.md};
            margin-bottom: ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.lg};
            color: ${colors.icon};
          }
          
          .content-item-title {
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            margin: 0 0 ${theme.spacing.sm} 0;
            line-height: 1.3;
          }
          
          .content-item-description {
            font-size: ${theme.typography.fontSize.base};
            color: ${colors.textSecondary};
            margin: 0;
            line-height: 1.5;
          }
          
          .content-item-badge {
            position: absolute;
            top: ${theme.spacing.xs};
            right: ${theme.spacing.xs};
            background: ${colors.error};
            color: ${theme.colors.text.inverse};
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
          }
        }
      }
      
      .content-section-categories {
        display: flex;
        flex-wrap: wrap;
        gap: ${theme.spacing.sm};
        margin-bottom: ${size.gap};
        
        .content-section-category {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover {
            border-color: ${colors.hover};
          }
          
          &.active {
            background: ${colors.selected};
            border-color: ${colors.selectedBorder};
            color: ${colors.text};
          }
          
          .content-category-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 20px;
            height: 20px;
            color: ${colors.icon};
          }
        }
      }
      
      .content-section-pagination {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: ${theme.spacing.sm};
        margin-top: ${size.gap};
        padding-top: ${size.gap};
        border-top: 1px solid ${colors.border};
        
        .content-pagination-button {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            border-color: ${colors.hover};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          &.active {
            background: ${colors.selected};
            border-color: ${colors.selectedBorder};
            color: ${colors.text};
          }
        }
      }
      
      .content-section-actions {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        margin-top: ${size.gap};
        padding-top: ${size.gap};
        border-top: 1px solid ${colors.border};
        
        .content-action-button {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            border-color: ${colors.hover};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          &.primary {
            background: ${colors.info};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.info};
          }
          
          &.success {
            background: ${colors.success};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.success};
          }
          
          &.warning {
            background: ${colors.warning};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.warning};
          }
          
          &.danger {
            background: ${colors.error};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.error};
          }
        }
      }
    }
    
    .content-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .content-section-error {
      margin-top: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .content-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
      
      .content-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .content-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for ContentSection
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    .content-section {
      .content-section-content {
        .content-section-item {
          .content-item-image {
            height: 150px;
          }
          
          .content-item-title {
            font-size: ${theme.typography.fontSize.base};
          }
          
          .content-item-description {
            font-size: ${theme.typography.fontSize.sm};
          }
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    .content-section {
      padding: ${theme.spacing.md};
      
      .content-section-header {
        flex-direction: column;
        align-items: flex-start;
        gap: ${theme.spacing.sm};
      }
      
      .content-section-filters {
        flex-direction: column;
        align-items: stretch;
      }
      
      .content-section-sort {
        flex-wrap: wrap;
      }
    }
  }
`;

/**
 * Creates animation keyframes for content section
 * @returns {string} CSS string for animations
 */
export const createContentSectionAnimations = (): string => css`
  @keyframes content-section-slide-in {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes content-section-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes content-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes content-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes content-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
