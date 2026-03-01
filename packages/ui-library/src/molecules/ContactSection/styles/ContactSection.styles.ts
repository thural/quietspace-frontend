/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IContactSectionStyleConfig, ContactSectionVariant, ContactSectionLayout } from '../interfaces/IContactSection';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for ContactSection component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IContactSectionStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createContactSectionStyles = (theme: ThemeTokens, config: IContactSectionStyleConfig = {}): string => {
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
  const layoutStyles: Record<ContactSectionLayout, string> = {
    default: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
    `,
    split: css`
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: ${size.gap};
      
      @media (max-width: ${theme.breakpoints.md}) {
        grid-template-columns: 1fr;
        gap: ${theme.spacing.md};
      }
    `,
    stacked: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
      align-items: stretch;
    `,
    centered: css`
      display: flex;
      flex-direction: column;
      gap: ${size.gap};
      align-items: center;
      text-align: center;
    `,
    minimal: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
    `
  };

  return css`
    .contact-section {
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
      
      .contact-header {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        margin-bottom: ${size.spacing};
        gap: ${theme.spacing.sm};
        
        .contact-title {
          font-size: ${theme.typography.fontSize['2xl']};
          font-weight: ${theme.typography.fontWeight.bold};
          color: ${colors.text};
          margin: 0;
          line-height: 1.2;
        }
        
        .contact-subtitle {
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.textSecondary};
          margin: 0;
          line-height: 1.3;
        }
        
        .contact-description {
          font-size: ${theme.typography.fontSize.base};
          color: ${colors.textSecondary};
          margin: 0;
          line-height: 1.6;
          max-width: 800px;
        }
      }
      
      .contact-content {
        display: flex;
        flex-direction: column;
        gap: ${size.gap};
        
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
          
          .contact-form-group {
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.xs};
            
            .contact-form-label {
              font-size: ${theme.typography.fontSize.sm};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
              margin-bottom: ${theme.spacing.xs};
              
              .required-indicator {
                color: ${colors.error};
                margin-left: ${theme.spacing.xs};
              }
            }
            
            .contact-form-input,
            .contact-form-textarea,
            .contact-form-select {
              width: 100%;
              padding: ${theme.spacing.sm} ${theme.spacing.md};
              background: ${theme.colors.background.primary};
              border: 1px solid ${colors.border};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.base};
              color: ${colors.text};
              transition: all 0.2s ease;
              
              &:focus {
                outline: none;
                border-color: ${theme.colors.brand[500]};
                box-shadow: 0 0 0 2px ${colors.focus};
              }
              
              &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                background: ${colors.placeholder};
              }
              
              &.error {
                border-color: ${colors.error};
                box-shadow: 0 0 0 2px ${colors.error}20;
              }
            }
            
            .contact-form-textarea {
              min-height: 120px;
              resize: vertical;
            }
            
            .contact-form-checkbox,
            .contact-form-radio {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              
              input[type="checkbox"],
              input[type="radio"] {
                width: auto;
                margin: 0;
              }
              
              .contact-form-option-label {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.text};
                cursor: pointer;
              }
            }
            
            .contact-form-error {
              font-size: ${theme.typography.fontSize.xs};
              color: ${colors.error};
              margin-top: ${theme.spacing.xs};
            }
            
            .contact-form-help {
              font-size: ${theme.typography.fontSize.xs};
              color: ${colors.textSecondary};
              margin-top: ${theme.spacing.xs};
            }
          }
          
          .contact-form-actions {
            display: flex;
            gap: ${theme.spacing.md};
            margin-top: ${theme.spacing.lg};
            
            .contact-form-submit,
            .contact-form-reset {
              padding: ${theme.spacing.md} ${theme.spacing.lg};
              border-radius: ${theme.radius.md};
              font-size: ${theme.typography.fontSize.base};
              font-weight: ${theme.typography.fontWeight.semibold};
              cursor: pointer;
              transition: all 0.2s ease;
              border: none;
              
              &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                pointer-events: none;
              }
            }
            
            .contact-form-submit {
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              
              &:hover:not(:disabled) {
                background: ${theme.colors.brand[600]};
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
              }
            }
            
            .contact-form-reset {
              background: ${colors.background};
              color: ${colors.text};
              border: 1px solid ${colors.border};
              
              &:hover:not(:disabled) {
                background: ${colors.hover};
                border-color: ${colors.selectedBorder};
              }
            }
          }
        }
        
        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
          
          .contact-method {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.md};
            transition: all 0.2s ease;
            cursor: pointer;
            
            &:hover {
              border-color: ${colors.hover};
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            &.primary {
              border-color: ${colors.info};
              box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
            }
            
            &.disabled {
              opacity: 0.5;
              cursor: not-allowed;
              pointer-events: none;
            }
            
            .contact-method-icon {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 40px;
              height: 40px;
              background: ${colors.selected};
              border-radius: ${theme.radius.md};
              color: ${colors.icon};
              font-size: ${theme.typography.fontSize.lg};
            }
            
            .contact-method-info {
              flex: 1;
              
              .contact-method-name {
                font-size: ${theme.typography.fontSize.base};
                font-weight: ${theme.typography.fontWeight.semibold};
                color: ${colors.text};
                margin: 0 0 ${theme.spacing.xs} 0;
              }
              
              .contact-method-value {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                margin: 0;
              }
            }
          }
        }
      }
      
      .contact-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: ${theme.spacing.md};
        margin-top: ${size.spacing};
        padding-top: ${size.spacing};
        border-top: 1px solid ${colors.border};
        
        .contact-action {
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
          
          .contact-action-icon {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .contact-action-badge {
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
    
    .contact-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .contact-section-error {
      margin-top: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .contact-section-success {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      background: ${colors.success};
      color: ${theme.colors.text.inverse};
      border-radius: ${theme.radius.md};
      text-align: center;
      
      .success-icon {
        font-size: ${theme.typography.fontSize['3xl']};
        margin-bottom: ${theme.spacing.md};
      }
      
      .success-message {
        font-size: ${theme.typography.fontSize.base};
        font-weight: ${theme.typography.fontWeight.semibold};
        margin: 0;
      }
    }
    
    .contact-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.xl};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
      
      .contact-empty-icon {
        font-size: ${theme.typography.fontSize['3xl']};
        margin-bottom: ${theme.spacing.md};
        opacity: 0.5;
      }
      
      .contact-empty-text {
        margin-bottom: ${theme.spacing.md};
      }
    }
  `;
};

/**
 * Creates responsive styles for ContactSection
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    .contact-section {
      padding: ${theme.spacing.lg};
      
      .contact-header {
        .contact-title {
          font-size: ${theme.typography.fontSize.xl};
        }
        
        .contact-subtitle {
          font-size: ${theme.typography.fontSize.base};
        }
        
        .contact-description {
          font-size: ${theme.typography.fontSize.sm};
        }
      }
      
      .contact-content {
        .contact-form {
          .contact-form-actions {
            flex-direction: column;
            align-items: stretch;
          }
        }
        
        .contact-methods {
          .contact-method {
            .contact-method-icon {
              width: 36px;
              height: 36px;
              font-size: ${theme.typography.fontSize.base};
            }
          }
        }
      }
      
      .contact-actions {
        flex-direction: column;
        align-items: stretch;
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    .contact-section {
      padding: ${theme.spacing.md};
      
      .contact-header {
        .contact-title {
          font-size: ${theme.typography.fontSize.lg};
        }
        
        .contact-subtitle {
          font-size: ${theme.typography.fontSize.sm};
        }
      }
      
      .contact-content {
        .contact-form {
          .contact-form-group {
            .contact-form-input,
            .contact-form-textarea,
            .contact-form-select {
              padding: ${theme.spacing.sm};
              font-size: ${theme.typography.fontSize.sm};
            }
          }
        }
        
        .contact-methods {
          .contact-method {
            padding: ${theme.spacing.sm};
            
            .contact-method-icon {
              width: 32px;
              height: 32px;
              font-size: ${theme.typography.fontSize.sm};
            }
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for contact section
 * @returns {string} CSS string for animations
 */
export const createContactSectionAnimations = (): string => css`
  @keyframes contact-section-slide-in {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes contact-section-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes contact-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes contact-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes contact-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes contact-section-bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  @keyframes contact-section-success-pop {
    0% {
      transform: scale(0.8);
      opacity: 0;
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
`;
