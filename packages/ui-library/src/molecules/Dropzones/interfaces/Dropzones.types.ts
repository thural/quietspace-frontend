/**
 * Dropzones Interfaces
 * 
 * TypeScript interfaces for enhanced dropzone components
 * with progress indicators, file validation, and drag support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Dropzone types
 */
export type DropzoneType = 'file' | 'image' | 'video' | 'audio' | 'document' | 'custom';

/**
 * Dropzone variants
 */
export type DropzoneVariant = 'default' | 'outlined' | 'filled' | 'minimal';

/**
 * Dropzone sizes
 */
export type DropzoneSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * File validation rules
 */
export interface DropzoneValidationRule {
  /** Validation function */
  validate: (file: File) => boolean;
  /** Error message */
  message: string;
  /** Validation type */
  type: 'size' | 'type' | 'count' | 'dimensions' | 'custom';
}

/**
 * File upload progress
 */
export interface DropzoneFileProgress {
  /** File ID */
  id: string;
  /** File object */
  file: File;
  /** Upload progress percentage */
  progress: number;
  /** Upload status */
  status: 'pending' | 'uploading' | 'success' | 'error' | 'paused';
  /** Error message */
  error?: string;
  /** Upload speed in bytes/second */
  speed?: number;
  /** Estimated time remaining in seconds */
  eta?: number;
  /** File preview URL */
  preview?: string;
  /** File metadata */
  metadata?: Record<string, any>;
}

/**
 * Dropzone configuration
 */
export interface DropzoneConfig {
  /** Dropzone type */
  type?: DropzoneType;
  
  /** Accept multiple files */
  multiple?: boolean;
  
  /** Maximum file count */
  maxFiles?: number;
  
  /** Maximum file size in bytes */
  maxFileSize?: number;
  
  /** Maximum total size in bytes */
  maxTotalSize?: number;
  
  /** Accepted file types */
  accept?: string[];
  
  /** File validation rules */
  validation?: DropzoneValidationRule[];
  
  /** Show file preview */
  showPreview?: boolean;
  
  /** Show progress indicators */
  showProgress?: boolean;
  
  /** Show file list */
  showFileList?: boolean;
  
  /** Allow click to browse */
  clickToBrowse?: boolean;
  
  /** Auto upload on drop */
  autoUpload?: boolean;
  
  /** Chunk upload size in bytes */
  chunkSize?: number;
  
  /** Simultaneous uploads */
  simultaneousUploads?: number;
  
  /** Image validation dimensions */
  imageDimensions?: {
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
  };
}

/**
 * Dropzone props
 */
export interface IDropzoneProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Dropzone configuration */
  config?: DropzoneConfig;
  
  /** Current upload progress */
  progress?: DropzoneFileProgress[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Dropzone variant */
  variant?: DropzoneVariant;
  
  /** Dropzone size */
  size?: DropzoneSize;
  
  /** Dropzone is disabled */
  disabled?: boolean;
  
  /** Dropzone is readonly */
  readonly?: boolean;
  
  /** Custom dropzone content */
  children?: ReactNode;
  
  /** Custom empty state */
  emptyState?: ReactNode;
  
  /** Custom loading state */
  loadingState?: ReactNode;
  
  /** File add handler */
  onFilesAdded?: (files: File[]) => void;
  
  /** File remove handler */
  onFileRemoved?: (file: DropzoneFileProgress) => void;
  
  /** File upload handler */
  onFileUpload?: (file: File) => Promise<DropzoneFileProgress>;
  
  /** File retry handler */
  onFileRetry?: (file: DropzoneFileProgress) => void;
  
  /** File cancel handler */
  onFileCancel?: (file: DropzoneFileProgress) => void;
  
  /** File pause handler */
  onFilePause?: (file: DropzoneFileProgress) => void;
  
  /** File resume handler */
  onFileResume?: (file: DropzoneFileProgress) => void;
  
  /** Progress update handler */
  onProgress?: (progress: DropzoneFileProgress[]) => void;
  
  /** Validation error handler */
  onValidationError?: (errors: string[]) => void;
  
  /** Drop handler */
  onDrop?: (files: File[]) => void;
  
  /** Drag enter handler */
  onDragEnter?: (event: DragEvent) => void;
  
  /** Drag over handler */
  onDragOver?: (event: DragEvent) => void;
  
  /** Drag leave handler */
  onDragLeave?: (event: DragEvent) => void;
}

/**
 * Dropzone state
 */
export interface IDropzoneState {
  /** Drag is active */
  isDragActive: boolean;
  
  /** Drop is valid */
  isValidDrop: boolean;
  
  /** Upload is in progress */
  isUploading: boolean;
  
  /** Current upload progress */
  progress: DropzoneFileProgress[];
  
  /** Validation errors */
  validationErrors: string[];
  
  /** Total upload progress */
  totalProgress: number;
  
  /** Total upload speed */
  totalSpeed: number;
  
  /** Estimated time remaining */
  totalEta: number;
  
  /** Is paused */
  isPaused: boolean;
}

/**
 * File preview component props
 */
export interface IDropzoneFilePreviewProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** File progress */
  file: DropzoneFileProgress;
  
  /** Preview size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Show file info */
  showInfo?: boolean;
  
  /** Show remove button */
  showRemove?: boolean;
  
  /** Show action buttons */
  showActions?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Remove handler */
  onRemove?: (file: DropzoneFileProgress) => void;
  
  /** Retry handler */
  onRetry?: (file: DropzoneFileProgress) => void;
  
  /** Cancel handler */
  onCancel?: (file: DropzoneFileProgress) => void;
  
  /** Pause handler */
  onPause?: (file: DropzoneFileProgress) => void;
  
  /** Resume handler */
  onResume?: (file: DropzoneFileProgress) => void;
}

/**
 * Progress bar component props
 */
export interface IDropzoneProgressBarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Progress value */
  value: number;
  
  /** Progress status */
  status?: 'pending' | 'uploading' | 'success' | 'error' | 'paused';
  
  /** Show percentage */
  showPercentage?: boolean;
  
  /** Show speed */
  showSpeed?: boolean;
  
  /** Show ETA */
  showETA?: boolean;
  
  /** Show cancel button */
  showCancel?: boolean;
  
  /** Show pause/resume button */
  showPause?: boolean;
  
  /** Progress size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Cancel handler */
  onCancel?: () => void;
  
  /** Pause handler */
  onPause?: () => void;
  
  /** Resume handler */
  onResume?: () => void;
  
  /** Speed value */
  speed?: number;
  
  /** ETA value */
  eta?: number;
  
  /** Error message */
  error?: string;
}

/**
 * Dropzone overlay component props
 */
export interface IDropzoneOverlayProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Overlay is active */
  active?: boolean;
  
  /** Drop is valid */
  isValid?: boolean;
  
  /** Overlay type */
  type?: 'drag' | 'drop' | 'error' | 'success';
  
  /** Custom overlay content */
  children?: ReactNode;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * File list component props
 */
export interface IDropzoneFileListProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Files list */
  files: DropzoneFileProgress[];
  
  /** List variant */
  variant?: 'default' | 'compact' | 'detailed';
  
  /** Show file previews */
  showPreviews?: boolean;
  
  /** Show progress bars */
  showProgress?: boolean;
  
  /** Show file actions */
  showActions?: boolean;
  
  /** Sortable */
  sortable?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** File click handler */
  onFileClick?: (file: DropzoneFileProgress) => void;
  
  /** File remove handler */
  onFileRemove?: (file: DropzoneFileProgress) => void;
  
  /** File reorder handler */
  onFileReorder?: (fromIndex: number, toIndex: number) => void;
}
