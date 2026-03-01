/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IFileUploaderStyleConfig, FileUploaderVariant, FileUploaderMode } from '../interfaces/IFileUploader';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for FileUploader component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IFileUploaderStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createFileUploaderStyles = (theme: ThemeTokens, config: IFileUploaderStyleConfig = {}): string => {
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
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning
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
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning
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
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning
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
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning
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
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    position: relative;
    
    .file-uploader-wrapper {
      display: flex;
      flex-direction: column;
      width: 100%;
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
      
      &.dragging {
        border-color: ${colors.success};
        background: ${colors.success} + '10';
      }
      
      &.error {
        border-color: ${colors.errorBorder};
        
        &:focus-within {
          box-shadow: 0 0 0 2px ${colors.error};
        }
      }
      
      .file-uploader-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .file-uploader-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
        }
        
        .file-uploader-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .file-uploader-button {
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
      
      .file-uploader-content {
        padding: ${size.padding};
        
        .file-uploader-dropzone {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 120px;
          background: ${colors.background};
          border: 2px dashed ${colors.border};
          border-radius: ${theme.radius.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          ${config.showDragDrop && css`
            &:hover {
              border-color: ${colors.hover};
              background: ${colors.hover} + '20';
            }
          `}
          
          ${config.isDragging && css`
            border-color: ${colors.success};
            background: ${colors.success} + '20';
          `}
          
          .file-uploader-icon {
            font-size: ${size.iconSize};
            color: ${colors.icon};
            margin-bottom: ${theme.spacing.sm};
          }
          
          .file-uploader-text {
            font-size: ${size.fontSize};
            color: ${colors.text};
            text-align: center;
            margin-bottom: ${theme.spacing.sm};
          }
          
          .file-uploader-hint {
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.textSecondary};
            text-align: center;
          }
          
          .file-uploader-input {
            display: none;
          }
        }
        
        .file-uploader-list {
          display: ${config.showFileList ? 'block' : 'none'};
          margin-top: ${size.gap};
          
          .file-uploader-item {
            display: flex;
            align-items: center;
            padding: ${theme.spacing.sm};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            margin-bottom: ${theme.spacing.xs};
            transition: all 0.2s ease;
            
            &:hover {
              background: ${colors.hover};
            }
            
            &.uploading {
              border-color: ${colors.warning};
            }
            
            &.success {
              border-color: ${colors.success};
            }
            
            &.error {
              border-color: ${colors.errorBorder};
            }
            
            .file-uploader-preview {
              display: ${config.showPreview ? 'flex' : 'none'};
              align-items: center;
              justify-content: center;
              width: 40px;
              height: 40px;
              margin-right: ${theme.spacing.sm};
              background: ${colors.background};
              border: 1px solid ${colors.border};
              border-radius: ${theme.radius.xs};
              overflow: hidden;
              
              .file-preview-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
              
              .file-preview-icon {
                font-size: ${theme.typography.fontSize.lg};
                color: ${colors.icon};
              }
            }
            
            .file-uploader-info {
              flex: 1;
              min-width: 0;
              
              .file-uploader-name {
                font-size: ${size.fontSize};
                font-weight: ${theme.typography.fontWeight.semibold};
                color: ${colors.text};
                margin-bottom: ${theme.spacing.xs};
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
              
              .file-uploader-details {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                
                .file-uploader-size {
                  white-space: nowrap;
                }
                
                .file-uploader-type {
                  white-space: nowrap;
                }
              }
              
              .file-uploader-error {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.errorBorder};
                margin-top: ${theme.spacing.xs};
              }
            }
            
            .file-uploader-progress {
              display: ${config.showProgress ? 'block' : 'none'};
              width: 100%;
              margin-top: ${theme.spacing.sm};
              
              .progress-bar {
                height: 4px;
                background: ${colors.border};
                border-radius: ${theme.radius.xs};
                overflow: hidden;
                
                .progress-fill {
                  height: 100%;
                  background: ${colors.success};
                  border-radius: ${theme.radius.xs};
                  transition: width 0.3s ease;
                }
              }
              
              .progress-text {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                text-align: center;
                margin-top: ${theme.spacing.xs};
              }
            }
            
            .file-uploader-actions {
              display: flex;
              gap: ${theme.spacing.xs};
              margin-left: ${theme.spacing.sm};
              
              .file-uploader-action {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 24px;
                height: 24px;
                background: transparent;
                border: none;
                border-radius: ${theme.radius.xs};
                color: ${colors.textSecondary};
                cursor: pointer;
                transition: all 0.2s ease;
                
                &:hover {
                  color: ${colors.text};
                  background: ${colors.hover};
                }
                
                &.remove {
                  &:hover {
                    color: ${colors.errorBorder};
                  }
                }
                
                &.retry {
                  &:hover {
                    color: ${colors.warning};
                  }
                }
              }
            }
          }
        }
      }
    }
    
    .file-uploader-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${size.padding};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .file-uploader-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.errorBorder};
      line-height: 1.4;
    }
  `;
};

/**
 * Creates responsive styles for FileUploader
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .file-uploader-wrapper {
      .file-uploader-content {
        .file-uploader-dropzone {
          min-height: 100px;
          padding: ${theme.spacing.md};
          
          .file-uploader-text {
            font-size: ${theme.typography.fontSize.sm};
          }
          
          .file-uploader-hint {
            font-size: ${theme.typography.fontSize.xs};
          }
        }
        
        .file-uploader-list {
          .file-uploader-item {
            padding: ${theme.spacing.xs};
            
            .file-uploader-preview {
              width: 32px;
              height: 32px;
            }
            
            .file-uploader-info {
              .file-uploader-name {
                font-size: ${theme.typography.fontSize.sm};
              }
              
              .file-uploader-details {
                font-size: ${theme.typography.fontSize.xs};
              }
            }
            
            .file-uploader-actions {
              .file-uploader-action {
                width: 20px;
                height: 20px;
              }
            }
          }
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .file-uploader-wrapper {
      .file-uploader-header {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        .file-uploader-title {
          font-size: ${theme.typography.fontSize.sm};
        }
        
        .file-uploader-actions {
          width: 100%;
          justify-content: center;
          
          .file-uploader-button {
            flex: 1;
          }
        }
      }
      
      .file-uploader-content {
        padding: ${theme.spacing.sm};
        
        .file-uploader-dropzone {
          min-height: 80px;
          padding: ${theme.spacing.sm};
          
          .file-uploader-text {
            font-size: ${theme.typography.fontSize.xs};
          }
        }
        
        .file-uploader-list {
          .file-uploader-item {
            flex-direction: column;
            align-items: flex-start;
            gap: ${theme.spacing.xs};
            
            .file-uploader-preview {
              margin-right: 0;
              margin-bottom: ${theme.spacing.xs};
            }
            
            .file-uploader-info {
              width: 100%;
            }
            
            .file-uploader-actions {
              margin-left: 0;
              align-self: flex-end;
            }
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for file uploader
 * @returns {string} CSS string for animations
 */
export const createFileUploaderAnimations = (): string => css`
  @keyframes file-uploader-dropzone-in {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes file-uploader-dropzone-out {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.9);
    }
  }
  
  @keyframes file-uploader-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes file-uploader-progress-fill {
    from {
      width: 0%;
    }
    to {
      width: 100%;
    }
  }
  
  @keyframes file-uploader-item-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes file-uploader-item-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes file-uploader-error-shake {
    0%, 100% {
      transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-2px);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(2px);
    }
  }
`;
