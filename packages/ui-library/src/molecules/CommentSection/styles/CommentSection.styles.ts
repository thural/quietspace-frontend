/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICommentSectionStyleConfig, CommentSectionVariant, CommentSectionLayout } from '../interfaces/ICommentSection';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for CommentSection component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICommentSectionStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createCommentSectionStyles = (theme: ThemeTokens, config: ICommentSectionStyleConfig = {}): string => {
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
  const layoutStyles: Record<CommentSectionLayout, string> = {
    threaded: css`
      .comment-section-thread {
        margin-left: ${theme.spacing.lg};
        border-left: 2px solid ${colors.border};
        padding-left: ${theme.spacing.md};
      }
    `,
    flat: css`
      .comment-section-thread {
        margin-left: 0;
        border-left: none;
        padding-left: 0;
      }
    `,
    compact: css`
      .comment-section-comment {
        padding: ${theme.spacing.sm};
      }
      
      .comment-section-avatar {
        width: 32px;
        height: 32px;
      }
      
      .comment-section-content {
        font-size: ${theme.typography.fontSize.sm};
      }
    `,
    detailed: css`
      .comment-section-comment {
        padding: ${theme.spacing.lg};
      }
      
      .comment-section-avatar {
        width: 48px;
        height: 48px;
      }
      
      .comment-section-content {
        font-size: ${theme.typography.fontSize.lg};
        line-height: 1.6;
      }
    `
  };

  return css`
    .comment-section {
      display: flex;
      flex-direction: column;
      width: 100%;
      position: relative;
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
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
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      .comment-section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .comment-section-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          margin: 0;
        }
        
        .comment-section-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .comment-section-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
      }
      
      .comment-section-content {
        display: flex;
        flex: 1;
        position: relative;
        min-height: 200px;
        
        .comment-section-comments {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          
          .comment-section-comment {
            display: flex;
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.md};
            border-radius: ${theme.radius.md};
            transition: all 0.2s ease;
            
            &:hover {
              background: ${colors.hover};
            }
            
            &.selected {
              background: ${colors.selected};
              border-color: ${colors.selectedBorder};
            }
            
            .comment-section-avatar {
              flex-shrink: 0;
              width: 40px;
              height: 40px;
              border-radius: 50%;
              overflow: hidden;
              
              .comment-section-avatar-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
              
              .comment-section-avatar-placeholder {
                width: 100%;
                height: 100%;
                background: ${colors.border};
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: ${theme.typography.fontSize.lg};
                color: ${colors.textSecondary};
              }
            }
            
            .comment-section-avatar-wrapper {
              position: relative;
              cursor: pointer;
              
              .comment-section-verification-badge {
                position: absolute;
                bottom: -2px;
                right: -2px;
                width: 16px;
                height: 16px;
                background: ${colors.info};
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 10px;
                color: ${theme.colors.text.inverse};
                border: 2px solid ${colors.background};
              }
            }
            
            .comment-section-body {
              flex: 1;
              display: flex;
              flex-direction: column;
              gap: ${theme.spacing.sm};
              
              .comment-section-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: ${theme.spacing.xs};
                
                .comment-section-author {
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.sm};
                  
                  .comment-section-author-name {
                    font-size: ${theme.typography.fontSize.sm};
                    font-weight: ${theme.typography.fontWeight.semibold};
                    color: ${colors.text};
                    margin: 0;
                  }
                  
                  .comment-section-author-username {
                    font-size: ${theme.typography.fontSize.xs};
                    color: ${colors.textSecondary};
                    margin: 0;
                  }
                  
                  .comment-section-verification-badge {
                    width: 14px;
                    height: 14px;
                    background: ${colors.info};
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 8px;
                    color: ${theme.colors.text.inverse};
                  }
                }
                
                .comment-section-timestamp {
                  font-size: ${theme.typography.fontSize.xs};
                  color: ${colors.textSecondary};
                  white-space: nowrap;
                }
              }
              
              .comment-section-content-text {
                font-size: ${theme.typography.fontSize.base};
                color: ${colors.text};
                line-height: 1.5;
                margin: 0;
                word-wrap: break-word;
              }
              
              .comment-section-actions {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                margin-top: ${theme.spacing.sm};
                
                .comment-section-action {
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.xs};
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  background: transparent;
                  border: none;
                  border-radius: ${theme.radius.sm};
                  font-size: ${theme.typography.fontSize.xs};
                  color: ${colors.textSecondary};
                  cursor: pointer;
                  transition: all 0.2s ease;
                  
                  &:hover:not(:disabled) {
                    background: ${colors.hover};
                    color: ${colors.text};
                  }
                  
                  &:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                  }
                  
                  &.like {
                    color: ${colors.success};
                    
                    &.liked {
                      color: ${colors.info};
                    }
                  }
                  
                  &.reply {
                    color: ${colors.info};
                  }
                  
                  &.edit {
                    color: ${colors.warning};
                  }
                  
                  &.delete {
                    color: ${colors.error};
                  }
                }
              }
            }
            
            .comment-section-thread {
              margin-top: ${theme.spacing.md};
              margin-left: ${theme.spacing.lg};
            }
          }
        }
      }
      
      .comment-section-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-top: 1px solid ${colors.border};
        
        .comment-section-pagination {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          
          .comment-section-pagination-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
            
            &.active {
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.info};
            }
          }
        }
        
        .comment-section-load-more {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.md};
          background: ${colors.info};
          color: ${theme.colors.text.inverse};
          border: none;
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
    }
    
    .comment-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .comment-section-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .comment-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .comment-section-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .comment-section-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for CommentSection
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .comment-section {
      .comment-section-header {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        .comment-section-title {
          font-size: ${theme.typography.fontSize.base};
        }
      }
      
      .comment-section-content {
        min-height: 150px;
        
        .comment-section-comments {
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm};
          
          .comment-section-comment {
            padding: ${theme.spacing.sm};
            gap: ${theme.spacing.sm};
            
            .comment-section-avatar {
              width: 32px;
              height: 32px;
            }
            
            .comment-section-body {
              .comment-section-header {
                .comment-section-author {
                  .comment-section-author-name {
                    font-size: ${theme.typography.fontSize.sm};
                  }
                }
                
                .comment-section-timestamp {
                  font-size: ${theme.typography.fontSize.xs};
                }
              }
              
              .comment-section-content-text {
                font-size: ${theme.typography.fontSize.sm};
              }
            }
          }
        }
      }
      
      .comment-section-footer {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .comment-section {
      .comment-section-content {
        .comment-section-comments {
          .comment-section-comment {
            flex-direction: column;
            gap: ${theme.spacing.sm};
            
            .comment-section-body {
              .comment-section-header {
                flex-direction: column;
                align-items: flex-start;
                gap: ${theme.spacing.xs};
              }
              
              .comment-section-actions {
                margin-top: ${theme.spacing.sm};
              }
            }
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for comment section
 * @returns {string} CSS string for animations
 */
export const createCommentSectionAnimations = (): string => css`
  @keyframes comment-section-fade-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes comment-section-slide-in {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes comment-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes comment-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes comment-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
