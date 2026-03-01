/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IHeroSectionStyleConfig, HeroSectionVariant, HeroSectionLayout } from '../interfaces/IHeroSection';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for HeroSection component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IHeroSectionStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createHeroSectionStyles = (theme: ThemeTokens, config: IHeroSectionStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; borderRadius: string; spacing: string; height: string }> = {
    xs: { padding: '16px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, borderRadius: theme.radius.sm, spacing: theme.spacing.md, height: '200px' },
    sm: { padding: '24px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, borderRadius: theme.radius.md, spacing: theme.spacing.lg, height: '300px' },
    md: { padding: '32px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.md, borderRadius: theme.radius.md, spacing: theme.spacing.xl, height: '400px' },
    lg: { padding: '40px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.lg, borderRadius: theme.radius.lg, spacing: theme.spacing.xl, height: '500px' },
    xl: { padding: '48px', fontSize: theme.typography.fontSize['2xl'], gap: theme.spacing.xl, borderRadius: theme.radius.lg, spacing: theme.spacing['3xl'], height: '600px' }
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
  const layoutStyles: Record<HeroSectionLayout, string> = {
    default: css`
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      text-align: left;
      gap: ${size.gap};
    `,
    centered: css`
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: ${size.gap};
    `,
    split: css`
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: ${size.gap};
      align-items: center;
      
      .hero-content {
        grid-column: 1;
      }
      
      .hero-actions {
        grid-column: 2;
        justify-self: center;
      }
    `,
    stacked: css`
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: center;
      text-align: center;
      gap: ${size.gap};
    `
  };

  return css`
    .hero-section {
      display: flex;
      flex-direction: column;
      width: 100%;
      min-height: ${config.height || size.height};
      padding: ${size.padding};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${size.borderRadius};
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
      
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
        box-shadow: 0 0 0 0 2px ${colors.focus};
      }
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      .hero-background {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: -1;
        
        img, video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .hero-gradient {
          width: 100%;
          height: 100%;
        }
        
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.3);
        }
      }
      
      .hero-content {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: ${size.gap};
        max-width: 1200px;
        margin: 0 auto;
      }
      
      .hero-title {
        font-size: ${theme.typography.fontSize['3xl']};
        font-weight: ${theme.typography.fontWeight.bold};
        color: ${colors.text};
        margin: 0;
        line-height: 1.2;
        transition: all 0.2s ease;
        
        &:hover {
          color: ${colors.info};
        }
      }
      
      .hero-subtitle {
        font-size: ${theme.typography.fontSize.xl};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${colors.textSecondary};
        margin: 0;
        line-height: 1.3;
        transition: all 0.2s ease;
        
        &:hover {
          color: ${colors.text};
        }
      }
      
      .hero-description {
        font-size: ${theme.typography.fontSize.base};
        color: ${colors.textSecondary};
        margin: 0;
        line-height: 1.6;
        max-width: 800px;
      }
      
      .hero-actions {
        display: flex;
        gap: ${theme.spacing.md};
        flex-wrap: wrap;
        align-items: center;
        margin-top: ${theme.spacing.lg};
      }
      
      .hero-action {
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
          box-shadow: 0 0 0 0 2px ${colors.focus};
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
        
        .hero-action-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .hero-action-badge {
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
    
    .hero-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .hero-section-error {
      margin-top: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .hero-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
      
      .hero-empty-icon {
        font-size: ${theme.typography.fontSize['3xl']};
        margin-bottom: ${theme.spacing.md};
        opacity: 0.5;
      }
      
      .hero-empty-text {
        margin-bottom: ${theme.spacing.md};
      }
    }
  `;
};

/**
 * Creates responsive styles for HeroSection
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    .hero-section {
      padding: ${theme.spacing.lg};
      min-height: 300px;
      
      .hero-content {
        .hero-title {
          font-size: ${theme.typography.fontSize['2xl']};
        }
        
        .hero-subtitle {
          font-size: ${theme.typography.fontSize.lg};
        }
        
        .hero-actions {
          flex-direction: column;
          align-items: stretch;
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    .hero-section {
      padding: ${theme.spacing.md};
      min-height: 250px;
      
      .hero-content {
        .hero-title {
          font-size: ${theme.typography.fontSize.xl};
        }
        
        .hero-subtitle {
          font-size: ${theme.typography.fontSize.base};
        }
        
        .hero-description {
          font-size: ${theme.typography.fontSize.sm};
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for hero section
 * @returns {string} CSS string for animations
 */
export const createHeroSectionAnimations = (): string => css`
  @keyframes hero-section-slide-in {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes hero-section-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes hero-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes hero-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes hero-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes hero-section-background-parallax {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(-50px);
    }
  }
`;
