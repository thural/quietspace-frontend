/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { DragDropZone, FileUploadProgress } from '../interfaces/DragDropSystem.types';

/**
 * Creates base drag and drop styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Drag and drop configuration options
 * @returns {string} CSS class name
 */
export const createDragDropStyles = (
  theme: ThemeTokens,
  options: {
    zone?: DragDropZone;
    active?: boolean;
    isValid?: boolean;
    multiple?: boolean;
  } = {}
): string => css`
  /* Drag and drop container */
  position: relative;
  width: 100%;
  min-height: 200px;
  
  /* Zone-specific styles */
  ${options.zone === 'upload' && css`
    border: 2px dashed ${options.isValid === false ? theme.colors.semantic?.error || '#ef4444' : theme.colors.border.primary};
    border-radius: ${theme.radius.lg};
    background: ${options.active ? theme.colors.background.secondary : theme.colors.background.primary};
    transition: all 0.3s ease;
    cursor: pointer;
    
    &:hover {
      background: ${theme.colors.background.secondary};
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    }
    
    ${options.active && css`
      background: ${theme.colors.background.secondary};
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      transform: scale(1.02);
    `}
    
    ${options.isValid === false && css`
      background: ${theme.colors.semantic?.error || '#ef4444'}10;
      border-color: ${theme.colors.semantic?.error || '#ef4444'};
    `}
  `}
  
  ${options.zone === 'reorder' && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
    
    .drag-item {
      display: flex;
      align-items: center;
      padding: ${theme.spacing.md};
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.primary};
      border-radius: ${theme.radius.md};
      cursor: grab;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.secondary};
        border-color: ${theme.colors.border.secondary};
      }
      
      &.dragging {
        opacity: 0.5;
        cursor: grabbing;
        transform: rotate(5deg);
      }
      
      &.drag-handle {
        cursor: grab;
        
        &::before {
          content: '⋮⋮';
          color: ${theme.colors.text.secondary};
          margin-right: ${theme.spacing.sm};
        }
      }
    }
  `}
`;

/**
 * Creates drag handle styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createDragHandleStyles = (theme: ThemeTokens): string => css`
  /* Drag handle */
  position: absolute;
  top: ${theme.spacing.sm};
  right: ${theme.spacing.sm};
  width: 20px;
  height: 20px;
  background: ${theme.colors.brand?.['500'] || '#3b82f6'};
  border-radius: ${theme.radius.sm};
  cursor: grab;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${theme.colors.brand?.['600'] || '#2563eb'};
  }
  
  &:active {
    cursor: grabbing;
    background: ${theme.colors.brand?.['700'] || '#1d4ed8'};
  }
`;

/**
 * Creates drop zone overlay styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Overlay configuration options
 * @returns {string} CSS class name
 */
export const createDropOverlayStyles = (
  theme: ThemeTokens,
  options: {
    active?: boolean;
    valid?: boolean;
  } = {}
): string => css`
  /* Drop overlay */
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${options.active ? (options.valid ? 'rgba(59, 130, 246, 0.1)' : 'rgba(239, 68, 68, 0.1)') : 'transparent'};
  border: 2px dashed ${options.valid === false ? theme.colors.semantic?.error || '#ef4444' : (options.active ? theme.colors.brand?.['500'] || '#3b82f6' : 'transparent')};
  border-radius: ${theme.radius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  opacity: ${options.active ? 1 : 0};
  transition: all 0.3s ease;
  
  /* Overlay content */
  .overlay-content {
    text-align: center;
    color: ${theme.colors.text.primary};
    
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
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.lg};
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
      }
    }
  `}
  
  /* Remove button */
  .remove-button {
    background: none;
    border: none;
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.semantic?.error || '#ef4444'};
      color: white;
    }
  }
`;

/**
 * Creates progress bar styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Progress bar configuration options
 * @returns {string} CSS class name
 */
export const createProgressBarStyles = (
  theme: ThemeTokens,
  options: {
    status?: 'pending' | 'uploading' | 'success' | 'error';
    showPercentage?: boolean;
    showETA?: boolean;
    showSpeed?: boolean;
  } = {}
): string => css`
  /* Progress bar container */
  width: 100%;
  height: 8px;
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
  ${(options.showETA || options.showSpeed) && css`
    .progress-details {
      display: flex;
      justify-content: space-between;
      margin-top: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      
      .progress-eta,
      .progress-speed {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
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
  
  /* Animations */
  @keyframes progress-stripes {
    0% { background-position: 0 0; }
    100% { background-position: 20px 20px; }
  }
`;

/**
 * Creates drag preview styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Drag preview configuration options
 * @returns {string} CSS class name
 */
export const createDragPreviewStyles = (
  theme: ThemeTokens,
  options: {
    position?: { x: number; y: number };
    size?: { width: number; height: number };
  } = {}
): string => css`
  /* Drag preview */
  position: fixed;
  top: ${options.position?.y || 0}px;
  left: ${options.position?.x || 0}px;
  width: ${options.size?.width || 200}px;
  height: ${options.size?.height || 100}px;
  background: ${theme.colors.background.primary};
  border: 2px solid ${theme.colors.brand?.['500'] || '#3b82f6'};
  border-radius: ${theme.radius.md};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  pointer-events: none;
  opacity: 0.8;
  transform: rotate(-5deg);
  transition: all 0.1s ease;
  
  /* Preview content */
  .preview-content {
    padding: ${theme.spacing.sm};
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/* Utility functions */
const getProgressColor = (theme: ThemeTokens, status: string): string => {
  switch (status) {
    case 'uploading':
      return theme.colors.brand?.['500'] || '#3b82f6';
    case 'success':
      return theme.colors.semantic?.success || '#10b981';
    case 'error':
      return theme.colors.semantic?.error || '#ef4444';
    default:
      return theme.colors.border.primary;
  }
};
