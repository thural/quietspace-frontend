/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IPricingSectionStyleConfig, PricingSectionVariant, PricingSectionLayout } from '../interfaces/IPricingSection';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for PricingSection component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPricingSectionStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createPricingSectionStyles = (theme: ThemeTokens, config: IPricingSectionStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; borderRadius: string; spacing: string }> = {
    xs: { padding: '16px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.sm, borderRadius: theme.radius.sm, spacing: theme.spacing.md },
    sm: { padding: '20px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, borderRadius: theme.radius.md, spacing: theme.spacing.lg },
    md: { padding: '24px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.md, borderRadius: theme.radius.md, spacing: theme.spacing.xl },
    lg: { padding: '32px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.lg, borderRadius: theme.radius.lg, spacing: theme.spacing.xl },
    xl: { padding: '40px', fontSize: theme.typography.fontSize['2xl'], gap: theme.spacing.xl, borderRadius: theme.radius.lg, spacing: theme.spacing['3xl'] }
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
  const layoutStyles: Record<PricingSectionLayout, string> = {
    default: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
    `,
    grid: css`
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: ${size.gap};
      
      @media (max-width: ${theme.breakpoints.md}) {
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: ${theme.spacing.md};
      }
      
      @media (max-width: ${theme.breakpoints.sm}) {
        grid-template-columns: 1fr;
        gap: ${theme.spacing.sm};
      }
    `,
    list: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
    `,
    comparison: css`
      display: grid;
      grid-template-columns: 200px repeat(auto-fit, minmax(250px, 1fr));
      gap: ${size.gap};
      
      @media (max-width: ${theme.breakpoints.lg}) {
        grid-template-columns: 1fr;
        gap: ${theme.spacing.md};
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
    .pricing-section {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: ${size.padding};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${size.borderRadius};
      transition: all 0.3s ease;
      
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
      
      .pricing-header {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        margin-bottom: ${size.spacing};
        gap: ${theme.spacing.sm};
        
        .pricing-title {
          font-size: ${theme.typography.fontSize['2xl']};
          font-weight: ${theme.typography.fontWeight.bold};
          color: ${colors.text};
          margin: 0;
          line-height: 1.2;
        }
        
        .pricing-subtitle {
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.textSecondary};
          margin: 0;
          line-height: 1.3;
        }
        
        .pricing-description {
          font-size: ${theme.typography.fontSize.base};
          color: ${colors.textSecondary};
          margin: 0;
          line-height: 1.6;
          max-width: 800px;
        }
      }
      
      .pricing-billing-toggle {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: ${theme.spacing.md};
        margin-bottom: ${size.spacing};
        
        .billing-option {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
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
      
      .pricing-categories {
        display: flex;
        flex-wrap: wrap;
        gap: ${theme.spacing.sm};
        margin-bottom: ${size.spacing};
        justify-content: center;
        
        .pricing-category {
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
          
          .pricing-category-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 20px;
            height: 20px;
            color: ${colors.icon};
          }
        }
      }
      
      .pricing-content {
        ${config.layout ? layoutStyles[config.layout] : ''}
        
        .pricing-plan {
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${size.borderRadius};
          padding: ${size.spacing};
          transition: all 0.3s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
          position: relative;
          
          &:hover {
            border-color: ${colors.hover};
            transform: translateY(-4px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          }
          
          &.popular {
            border-color: ${colors.info};
            box-shadow: 0 8px 24px rgba(59, 130, 246, 0.2);
          }
          
          &.featured {
            border-color: ${colors.success};
            box-shadow: 0 8px 24px rgba(34, 197, 94, 0.2);
          }
          
          &.disabled {
            opacity: 0.5;
            cursor: not-allowed;
            pointer-events: none;
          }
          
          .pricing-plan-header {
            text-align: center;
            margin-bottom: ${theme.spacing.lg};
            
            .pricing-plan-name {
              font-size: ${theme.typography.fontSize.xl};
              font-weight: ${theme.typography.fontWeight.bold};
              color: ${colors.text};
              margin: 0 0 ${theme.spacing.sm} 0;
              line-height: 1.3;
            }
            
            .pricing-plan-description {
              font-size: ${theme.typography.fontSize.base};
              color: ${colors.textSecondary};
              margin: 0;
              line-height: 1.5;
            }
          }
          
          .pricing-plan-price {
            text-align: center;
            margin-bottom: ${theme.spacing.lg};
            
            .pricing-price-amount {
              font-size: ${theme.typography.fontSize['3xl']};
              font-weight: ${theme.typography.fontWeight.bold};
              color: ${colors.text};
              line-height: 1.2;
            }
            
            .pricing-price-currency {
              font-size: ${theme.typography.fontSize.lg};
              color: ${colors.textSecondary};
              margin-right: ${theme.spacing.xs};
            }
            
            .pricing-price-period {
              font-size: ${theme.typography.fontSize.sm};
              color: ${colors.textSecondary};
              margin-left: ${theme.spacing.xs};
            }
            
            .pricing-price-original {
              font-size: ${theme.typography.fontSize.base};
              color: ${colors.placeholder};
              text-decoration: line-through;
              margin-bottom: ${theme.spacing.xs};
            }
          }
          
          .pricing-plan-features {
            flex: 1;
            
            .pricing-feature {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              padding: ${theme.spacing.sm} 0;
              border-bottom: 1px solid ${colors.border};
              
              &:last-child {
                border-bottom: none;
              }
              
              .pricing-feature-icon {
                color: ${colors.success};
                font-size: ${theme.typography.fontSize.sm};
              }
              
              .pricing-feature-text {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.text};
                line-height: 1.4;
              }
            }
          }
          
          .pricing-plan-button {
            width: 100%;
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.md};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            text-decoration: none;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
              border-color: ${colors.selectedBorder};
              color: ${colors.text};
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            &:focus {
              outline: none;
              border-color: ${theme.colors.brand[500]};
              box-shadow: 0 0 0 2px ${colors.focus};
            }
            
            &.primary {
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.info};
              
              &:hover:not(:disabled) {
                background: ${theme.colors.brand[600]};
                border-color: ${theme.colors.brand[600]};
              }
            }
            
            &.disabled {
              opacity: 0.5;
              cursor: not-allowed;
              pointer-events: none;
            }
          }
          
          .pricing-plan-badge {
            position: absolute;
            top: ${theme.spacing.sm};
            right: ${theme.spacing.sm};
            background: ${colors.error};
            color: ${theme.colors.text.inverse};
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
          }
          
          .pricing-plan-popular {
            position: absolute;
            top: -12px;
            left: 50%;
            transform: translateX(-50%);
            background: ${colors.info};
            color: ${theme.colors.text.inverse};
            padding: ${theme.spacing.xs} ${theme.spacing.md};
            border-radius: ${theme.radius.full};
            font-size: ${theme.typography.fontSize.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
          }
          
          .pricing-plan-featured {
            position: absolute;
            top: -12px;
            left: 50%;
            transform: translateX(-50%);
            background: ${colors.success};
            color: ${theme.colors.text.inverse};
            padding: ${theme.spacing.xs} ${theme.spacing.md};
            border-radius: ${theme.radius.full};
            font-size: ${theme.typography.fontSize.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
          }
        }
      }
      
      .pricing-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: ${theme.spacing.md};
        margin-top: ${size.spacing};
        padding-top: ${size.spacing};
        border-top: 1px solid ${colors.border};
        
        .pricing-action {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.md};
          font-size: ${theme.typography.fontSize.base};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          text-decoration: none;
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
            border-color: ${colors.selectedBorder};
            color: ${colors.text};
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          
          &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${colors.focus};
          }
          
          &.primary {
            background: ${colors.info};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.info};
            
            &:hover:not(:disabled) {
              background: ${theme.colors.brand[600]};
              border-color: ${theme.colors.brand[600]};
            }
          }
          
          &.secondary {
            background: ${colors.success};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.success};
            
            &:hover:not(:disabled) {
              background: ${colors.success};
              border-color: ${colors.success};
              filter: brightness(0.9);
            }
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
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
            pointer-events: none;
          }
          
          .pricing-action-icon {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .pricing-action-badge {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            background: ${colors.error};
            color: ${theme.colors.text.inverse};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
            min-width: 20px;
            min-height: 20px;
          }
        }
      }
    }
    
    .pricing-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .pricing-section-error {
      margin-top: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .pricing-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
      
      .pricing-empty-icon {
        font-size: ${theme.typography.fontSize['3xl']};
        margin-bottom: ${theme.spacing.md};
        opacity: 0.5;
      }
      
      .pricing-empty-text {
        margin-bottom: ${theme.spacing.md};
      }
    }
  `;
};

/**
 * Creates responsive styles for PricingSection
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    .pricing-section {
      padding: ${theme.spacing.lg};
      
      .pricing-header {
        .pricing-title {
          font-size: ${theme.typography.fontSize.xl};
        }
        
        .pricing-subtitle {
          font-size: ${theme.typography.fontSize.base};
        }
        
        .pricing-description {
          font-size: ${theme.typography.fontSize.sm};
        }
      }
      
      .pricing-content {
        .pricing-plan {
          padding: ${theme.spacing.md};
          
          .pricing-plan-header {
            .pricing-plan-name {
              font-size: ${theme.typography.fontSize.lg};
            }
            
            .pricing-plan-description {
              font-size: ${theme.typography.fontSize.sm};
            }
          }
          
          .pricing-plan-price {
            .pricing-price-amount {
              font-size: ${theme.typography.fontSize['2xl']};
            }
          }
        }
      }
      
      .pricing-actions {
        flex-direction: column;
        align-items: stretch;
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    .pricing-section {
      padding: ${theme.spacing.md};
      
      .pricing-header {
        .pricing-title {
          font-size: ${theme.typography.fontSize.lg};
        }
        
        .pricing-subtitle {
          font-size: ${theme.typography.fontSize.sm};
        }
      }
      
      .pricing-content {
        .pricing-plan {
          padding: ${theme.spacing.sm};
          
          .pricing-plan-header {
            .pricing-plan-name {
              font-size: ${theme.typography.fontSize.base};
            }
            
            .pricing-plan-description {
              font-size: ${theme.typography.fontSize.xs};
            }
          }
          
          .pricing-plan-price {
            .pricing-price-amount {
              font-size: ${theme.typography.fontSize.xl};
            }
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for pricing section
 * @returns {string} CSS string for animations
 */
export const createPricingSectionAnimations = (): string => css`
  @keyframes pricing-section-slide-in {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes pricing-section-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes pricing-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes pricing-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes pricing-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes pricing-section-bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  @keyframes pricing-section-price-pop {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
  }
`;
