/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { DropzoneType, DropzoneVariant, DropzoneSize } from '../interfaces/Dropzones.types';

/**
 * Creates base dropzone styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Dropzone configuration options
 * @returns {string} CSS class name
 */
export const createDropzoneStyles = (
  theme: ThemeTokens,
  options: {
    variant?: DropzoneVariant;
    size?: DropzoneSize;
    active?: boolean;
    isValid?: boolean;
    disabled?: boolean;
    readonly?: boolean;
  } = {}
): string => css`
  /* Dropzone container */
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px dashed ${getDropzoneBorderColor(theme, options.active, options.isValid, options.disabled)};
  border-radius: ${theme.radius.lg};
  background: ${getDropzoneBackground(theme, options.active, options.isValid, options.disabled)};
  color: ${theme.colors.text.primary};
  cursor: ${options.disabled || options.readonly ? 'not-allowed' : 'pointer'};
  transition: all 0.3s ease;
  overflow: hidden;
  
  /* Size variations */
  ${options.size === 'sm' && css`
    min-height: 120px;
    padding: ${theme.spacing.md};
  `}
  
  ${options.size === 'md' && css`
    min-height: 200px;
    padding: ${theme.spacing.lg};
  `}
  
  ${options.size === 'lg' && css`
    min-height: 300px;
    padding: ${theme.spacing.xl};
  `}
  
  ${options.size === 'xl' && css`
    min-height: 400px;
    padding: ${theme.spacing['2xl']};
  `}
  
  /* Variant styles */
  ${options.variant === 'outlined' && css`
    background: transparent;
    border-width: 2px;
  `}
  
  ${options.variant === 'filled' && css`
    background: ${options.active ? theme.colors.background.secondary : theme.colors.background.primary};
    border-style: solid;
  `}
  
  ${options.variant === 'minimal' && css`
    border: none;
    background: transparent;
    padding: 0;
    min-height: auto;
  `}
  
  /* State styles */
  ${options.active && css`
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    transform: scale(1.02);
  `}
  
  ${options.isValid === false && css`
    background: ${theme.colors.semantic?.error || '#ef4444'}10;
    border-color: ${theme.colors.semantic?.error || '#ef4444'};
  `}
  
  ${options.disabled && css`
    opacity: 0.6;
    cursor: not-allowed;
    background: ${theme.colors.background.disabled || '#f3f4f6'};
    border-color: ${theme.colors.border.disabled || '#e5e7eb'};
  `}
  
  ${options.readonly && css`
    cursor: default;
    background: ${theme.colors.background.disabled || '#f3f4f6'};
    border-color: ${theme.colors.border.disabled || '#e5e7eb'};
  `}
  
  /* Hover styles */
  &:hover:not(:disabled):not(:readonly) {
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
  }
`;

/**
 * Creates dropzone overlay styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Overlay configuration options
 * @returns {string} CSS class name
 */
export const createDropzoneOverlayStyles = (
  theme: ThemeTokens,
  options: {
    active?: boolean;
    isValid?: boolean;
    type?: 'drag' | 'drop' | 'error' | 'success';
  } = {}
): string => css`
  /* Overlay container */
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${getOverlayBackground(theme, options.type, options.active, options.isValid)};
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${options.active ? 1 : 0};
  visibility: ${options.active ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  z-index: 10;
  
  /* Overlay content */
  .overlay-content {
    text-align: center;
    color: ${getOverlayTextColor(theme, options.type)};
    
    .overlay-icon {
      font-size: 3rem;
      margin-bottom: ${theme.spacing.md};
      opacity: 0.8;
    }
    
    .overlay-text {
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      margin-bottom: ${theme.spacing.sm};
    }
    
    .overlay-subtext {
      font-size: ${theme.typography.fontSize.base};
      color: ${theme.colors.text.secondary};
      margin-top: ${theme.spacing.xs};
    }
  }
`;

/**
 * Creates file preview styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Preview configuration options
 * @returns {string} CSS class name
 */
export const createFilePreviewStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'sm' | 'md' | 'lg';
    showInfo?: boolean;
    showActions?: boolean;
  } = {}
): string => css`
  /* File preview container */
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.md};
  transition: all 0.2s ease;
  
  /* Size variations */
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.sm};
    gap: ${theme.spacing.sm};
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.lg};
    gap: ${theme.spacing.lg};
  `}
  
  /* File preview image */
  .preview-image {
    width: ${options.size === 'sm' ? '40px' : options.size === 'lg' ? '80px' : '60px'};
    height: ${options.size === 'sm' ? '40px' : options.size === 'lg' ? '80px' : '60px'};
    border-radius: ${theme.radius.md};
    object-fit: cover;
    background: ${theme.colors.background.secondary};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${theme.colors.text.secondary};
    font-size: ${options.size === 'sm' ? '1rem' : options.size === 'lg' ? '2rem' : '1.5rem'};
    flex-shrink: 0;
  }
  
  /* File preview info */
  ${options.showInfo !== false && css`
    .preview-info {
      flex: 1;
      min-width: 0;
      
      .file-name {
        font-size: ${theme.typography.fontSize.sm};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
        margin-bottom: ${theme.spacing.xs};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      
      .file-size {
        font-size: ${theme.typography.fontSize.xs};
        color: ${theme.colors.text.secondary};
        margin-bottom: ${theme.spacing.xs};
      }
      
      .file-status {
        font-size: ${theme.typography.fontSize.xs};
        font-weight: ${theme.typography.fontWeight.medium};
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        border-radius: ${theme.radius.sm};
        display: inline-block;
      }
      
      .status-pending {
        background: ${theme.colors.background.secondary};
        color: ${theme.colors.text.secondary};
      }
      
      .status-uploading {
        background: ${theme.colors.brand?.['500'] || '#3b82f6'};
        color: white;
      }
      
      .status-success {
        background: ${theme.colors.semantic?.success || '#10b981'};
        color: white;
      }
      
      .status-error {
        background: ${theme.colors.semantic?.error || '#ef4444'};
        color: white;
      }
      
      .status-paused {
        background: ${theme.colors.semantic?.warning || '#f59e0b'};
        color: white;
      }
    }
  `}
  
  /* File preview actions */
  ${options.showActions && css`
    .preview-actions {
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      margin-left: auto;
    }
    
    .action-button {
      background: none;
      border: none;
      color: ${theme.colors.text.secondary};
      cursor: pointer;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
      }
      
      &.remove {
        &:hover {
          background: ${theme.colors.semantic?.error || '#ef4444'};
          color: white;
        }
      }
      
      &.retry {
        &:hover {
          background: ${theme.colors.brand?.['500'] || '#3b82f6'};
          color: white;
        }
      }
      
      &.cancel {
        &:hover {
          background: ${theme.colors.semantic?.warning || '#f59e0b'};
          color: white;
        }
      }
      
      &.pause {
        &:hover {
          background: ${theme.colors.semantic?.warning || '#f59e0b'};
          color: white;
        }
      }
      
      &.resume {
        &:hover {
          background: ${theme.colors.semantic?.success || '#10b981'};
          color: white;
        }
      }
    }
  `}
`;

/**
 * Creates progress bar styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Progress bar configuration options
 * @returns {string} CSS class name
 */
export const createDropzoneProgressStyles = (
  theme: ThemeTokens,
  options: {
    status?: 'pending' | 'uploading' | 'success' | 'error' | 'paused';
    showPercentage?: boolean;
    showSpeed?: boolean;
    showETA?: boolean;
    showCancel?: boolean;
    showPause?: boolean;
    size?: 'sm' | 'md' | 'lg';
  } = {}
): string => css`
  /* Progress bar container */
  width: 100%;
    height: ${options.size === 'sm' ? '4px' : options.size === 'lg' ? '8px' : '6px'};
    background: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.full};
    overflow: hidden;
    position: relative;
  
  /* Progress bar fill */
  .progress-fill {
    height: 100%;
    background: ${getProgressColor(theme, options.status || 'pending')};
    border-radius: ${theme.radius.full};
    transition: width 0.3s ease;
    position: relative;
    
    /* Animated stripes for uploading */
    ${options.status === 'uploading' && css`
      background-image: linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.15) 25%,
        transparent 25%,
        transparent 50%,
        rgba(255, 255, 255, 0.15) 50%,
        rgba(255, 255, 255, 0.15) 75%,
        transparent 75%,
        transparent
      );
      background-size: 20px 20px;
      animation: progress-stripes 1s linear infinite;
    `}
  }
  
  /* Progress percentage */
  ${options.showPercentage && css`
    .progress-percentage {
      position: absolute;
      top: -24px;
      right: 0;
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.secondary};
    }
  `}
  
  /* Progress details */
  ${(options.showSpeed || options.showETA) && css`
    .progress-details {
      display: flex;
      justify-content: space-between;
      margin-top: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      
      .progress-speed,
      .progress-eta {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
      }
    }
  `}
  
  /* Progress actions */
  ${(options.showCancel || options.showPause) && css`
    .progress-actions {
      position: absolute;
      top: 50%;
      right: ${theme.spacing.sm};
      transform: translateY(-50%);
      display: flex;
      gap: ${theme.spacing.xs};
    }
    
    .progress-button {
      background: none;
      border: none;
      color: ${theme.colors.text.secondary};
      cursor: pointer;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
      }
      
      &.cancel {
        &:hover {
          background: ${theme.colors.semantic?.error || '#ef4444'};
          color: white;
        }
      }
      
      &.pause {
        &:hover {
          background: ${theme.colors.semantic?.warning || '#f59e0b'};
          color: white;
        }
      }
      
      &.resume {
        &:hover {
          background: ${theme.colors.semantic?.success || '#10b981'};
          color: white;
        }
      }
    }
  `}
  
  /* Error state */
  ${options.status === 'error' && css`
    .progress-fill {
      background: ${theme.colors.semantic?.error || '#ef4444'};
      animation: none;
    }
  `}
  
  /* Success state */
  ${options.status === 'success' && css`
    .progress-fill {
      background: ${theme.colors.semantic?.success || '#10b981'};
      animation: none;
    }
  `}
  
  /* Paused state */
  ${options.status === 'paused' && css`
    .progress-fill {
      background: ${theme.colors.semantic?.warning || '#f59e0b'};
      animation: none;
    }
  `}
  
  /* Animations */
  @keyframes progress-stripes {
    0% { background-position: 0 0; }
    100% { background-position: 20px 20px; }
  }
`;

/**
 * Creates file list styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - File list configuration options
 * @returns {string} CSS class name
 */
export const createFileListStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'compact' | 'detailed';
    showPreviews?: boolean;
    showProgress?: boolean;
    showActions?: boolean;
  } = {}
): string => css`
  /* File list container */
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  max-height: 300px;
  overflow-y: auto;
  
  /* Variant styles */
  ${options.variant === 'compact' && css`
    gap: ${theme.spacing.xs};
    
    .file-item {
      padding: ${theme.spacing.sm};
    }
  `}
  
  ${options.variant === 'detailed' && css`
    gap: ${theme.spacing.md};
    
    .file-item {
      padding: ${theme.spacing.lg};
      border: 1px solid ${theme.colors.border.primary};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
    }
  `}
  
  /* File item */
  .file-item {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.md};
    padding: ${theme.spacing.md};
    border-radius: ${theme.radius.md};
    transition: all 0.2s ease;
    cursor: pointer;
    
    &:hover {
      background: ${theme.colors.background.secondary};
    }
  }
`;

/* Utility functions */
const getDropzoneBorderColor = (
  theme: ThemeTokens,
  active?: boolean,
  isValid?: boolean,
  disabled?: boolean
): string => {
  if (disabled) return theme.colors.border.disabled || '#e5e7eb';
  if (isValid === false) return theme.colors.semantic?.error || '#ef4444';
  if (active) return theme.colors.brand?.['500'] || '#3b82f6';
  return theme.colors.border.primary;
};

const getDropzoneBackground = (
  theme: ThemeTokens,
  active?: boolean,
  isValid?: boolean,
  disabled?: boolean
): string => {
  if (disabled) return theme.colors.background.disabled || '#f3f4f6';
  if (isValid === false) return `${theme.colors.semantic?.error || '#ef4444'}10`;
  if (active) return theme.colors.background.secondary;
  return theme.colors.background.primary;
};

const getOverlayBackground = (
  theme: ThemeTokens,
  type?: 'drag' | 'drop' | 'error' | 'success',
  active?: boolean,
  isValid?: boolean
): string => {
  if (!active) return 'transparent';
  
  switch (type) {
    case 'error':
      return `${theme.colors.semantic?.error || '#ef4444'}90`;
    case 'success':
      return `${theme.colors.semantic?.success || '#10b981'}90`;
    case 'drag':
      return `${theme.colors.brand?.['500'] || '#3b82f6'}20`;
    case 'drop':
    default:
      return `${theme.colors.brand?.['500'] || '#3b82f6'}20`;
  }
};

const getOverlayTextColor = (
  theme: ThemeTokens,
  type?: 'drag' | 'drop' | 'error' | 'success'
): string => {
  switch (type) {
    case 'error':
      return theme.colors.semantic?.error || '#ef4444';
    case 'success':
      return theme.colors.semantic?.success || '#10b981';
    default:
      return theme.colors.text.primary;
  }
};

const getProgressColor = (theme: ThemeTokens, status: string): string => {
  switch (status) {
    case 'uploading':
      return theme.colors.brand?.['500'] || '#3b82f6';
    case 'success':
      return theme.colors.semantic?.success || '#10b981';
    case 'error':
      return theme.colors.semantic?.error || '#ef4444';
    case 'paused':
      return theme.colors.semantic?.warning || '#f59e0b';
    default:
      return theme.colors.border.primary;
  }
};
