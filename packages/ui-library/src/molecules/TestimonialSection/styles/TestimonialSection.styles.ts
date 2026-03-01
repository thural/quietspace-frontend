/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITestimonialSectionStyleConfig, TestimonialSectionVariant, TestimonialSectionLayout } from '../interfaces/ITestimonialSection';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for TestimonialSection component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITestimonialSectionStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTestimonialSectionStyles = (theme: ThemeTokens, config: ITestimonialSectionStyleConfig = {}): string => {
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
  const layoutStyles: Record<TestimonialSectionLayout, string> = {
    default: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
    `,
    grid: css`
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: ${size.gap};
      
      @media (max-width: ${theme.breakpoints.md}) {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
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
    masonry: css`
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: ${size.gap};
      grid-auto-rows: max-content;
      
      @media (max-width: ${theme.breakpoints.md}) {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: ${theme.spacing.md};
      }
      
      @media (max-width: ${theme.breakpoints.sm}) {
        grid-template-columns: 1fr;
        gap: ${theme.spacing.sm};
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
    .testimonial-section {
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
      
      .testimonial-header {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        margin-bottom: ${size.spacing};
        gap: ${theme.spacing.sm};
        
        .testimonial-title {
          font-size: ${theme.typography.fontSize['2xl']};
          font-weight: ${theme.typography.fontWeight.bold};
          color: ${colors.text};
          margin: 0;
          line-height: 1.2;
        }
        
        .testimonial-subtitle {
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.textSecondary};
          margin: 0;
          line-height: 1.3;
        }
        
        .testimonial-description {
          font-size: ${theme.typography.fontSize.base};
          color: ${colors.textSecondary};
          margin: 0;
          line-height: 1.6;
          max-width: 800px;
        }
      }
      
      .testimonial-categories {
        display: flex;
        flex-wrap: wrap;
        gap: ${theme.spacing.sm};
        margin-bottom: ${size.spacing};
        justify-content: center;
        
        .testimonial-category {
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
          
          .testimonial-category-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 20px;
            height: 20px;
            color: ${colors.icon};
          }
        }
      }
      
      .testimonial-content {
        ${config.layout ? layoutStyles[config.layout] : ''}
        
        .testimonial-item {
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
          
          &.featured {
            border-color: ${colors.info};
            box-shadow: 0 8px 24px rgba(59, 130, 246, 0.2);
          }
          
          &.disabled {
            opacity: 0.5;
            cursor: not-allowed;
            pointer-events: none;
          }
          
          .testimonial-quote {
            font-size: ${theme.typography.fontSize.lg};
            font-style: italic;
            color: ${colors.text};
            line-height: 1.6;
            margin: 0;
            position: relative;
            padding-left: ${theme.spacing.lg};
            
            &::before {
              content: '"';
              position: absolute;
              left: 0;
              top: 0;
              font-size: ${theme.typography.fontSize['3xl']};
              color: ${colors.icon};
              opacity: 0.3;
            }
          }
          
          .testimonial-rating {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            margin-top: ${theme.spacing.sm};
            
            .testimonial-star {
              color: ${colors.warning};
              font-size: ${theme.typography.fontSize.lg};
            }
            
            .testimonial-star-empty {
              color: ${colors.placeholder};
              font-size: ${theme.typography.fontSize.lg};
            }
            
            .testimonial-rating-text {
              font-size: ${theme.typography.fontSize.sm};
              color: ${colors.textSecondary};
              margin-left: ${theme.spacing.xs};
            }
          }
          
          .testimonial-author {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.md};
            margin-top: ${theme.spacing.md};
            
            .testimonial-author-avatar {
              width: 48px;
              height: 48px;
              border-radius: ${theme.radius.full};
              object-fit: cover;
              border: 2px solid ${colors.border};
            }
            
            .testimonial-author-info {
              flex: 1;
              
              .testimonial-author-name {
                font-size: ${theme.typography.fontSize.base};
                font-weight: ${theme.typography.fontWeight.semibold};
                color: ${colors.text};
                margin: 0;
                line-height: 1.3;
              }
              
              .testimonial-author-title {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                margin: 0;
                line-height: 1.4;
              }
              
              .testimonial-author-company {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                margin: 0;
                line-height: 1.4;
              }
            }
            
            .testimonial-verification {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.xs};
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              background: ${colors.success};
              color: ${theme.colors.text.inverse};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.xs};
              font-weight: ${theme.typography.fontWeight.semibold};
            }
          }
          
          .testimonial-date {
            font-size: ${theme.typography.fontSize.xs};
            color: ${colors.textSecondary};
            margin-top: ${theme.spacing.sm};
          }
          
          .testimonial-badge {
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
        }
      }
      
      .testimonial-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: ${theme.spacing.md};
        margin-top: ${size.spacing};
        padding-top: ${size.spacing};
        border-top: 1px solid ${colors.border};
        
        .testimonial-action {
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
          
          .testimonial-action-icon {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .testimonial-action-badge {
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
    
    .testimonial-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .testimonial-section-error {
      margin-top: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .testimonial-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
      
      .testimonial-empty-icon {
        font-size: ${theme.typography.fontSize['3xl']};
        margin-bottom: ${theme.spacing.md};
        opacity: 0.5;
      }
      
      .testimonial-empty-text {
        margin-bottom: ${theme.spacing.md};
      }
    }
  `;
};

/**
 * Creates responsive styles for TestimonialSection
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    .testimonial-section {
      padding: ${theme.spacing.lg};
      
      .testimonial-header {
        .testimonial-title {
          font-size: ${theme.typography.fontSize.xl};
        }
        
        .testimonial-subtitle {
          font-size: ${theme.typography.fontSize.base};
        }
        
        .testimonial-description {
          font-size: ${theme.typography.fontSize.sm};
        }
      }
      
      .testimonial-content {
        .testimonial-item {
          padding: ${theme.spacing.md};
          
          .testimonial-quote {
            font-size: ${theme.typography.fontSize.base};
          }
          
          .testimonial-author {
            .testimonial-author-avatar {
              width: 40px;
              height: 40px;
            }
            
            .testimonial-author-info {
              .testimonial-author-name {
                font-size: ${theme.typography.fontSize.sm};
              }
              
              .testimonial-author-title {
                font-size: ${theme.typography.fontSize.xs};
              }
            }
          }
        }
      }
      
      .testimonial-actions {
        flex-direction: column;
        align-items: stretch;
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    .testimonial-section {
      padding: ${theme.spacing.md};
      
      .testimonial-header {
        .testimonial-title {
          font-size: ${theme.typography.fontSize.lg};
        }
        
        .testimonial-subtitle {
          font-size: ${theme.typography.fontSize.sm};
        }
      }
      
      .testimonial-content {
        .testimonial-item {
          padding: ${theme.spacing.sm};
          
          .testimonial-quote {
            font-size: ${theme.typography.fontSize.sm};
          }
          
          .testimonial-author {
            flex-direction: column;
            align-items: flex-start;
            gap: ${theme.spacing.sm};
            
            .testimonial-author-avatar {
              width: 36px;
              height: 36px;
            }
            
            .testimonial-author-info {
              .testimonial-author-name {
                font-size: ${theme.typography.fontSize.sm};
              }
              
              .testimonial-author-title {
                font-size: ${theme.typography.fontSize.xs};
              }
            }
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for testimonial section
 * @returns {string} CSS string for animations
 */
export const createTestimonialSectionAnimations = (): string => css`
  @keyframes testimonial-section-slide-in {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes testimonial-section-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes testimonial-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes testimonial-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes testimonial-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes testimonial-section-bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  @keyframes testimonial-section-star-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
  }
`;
