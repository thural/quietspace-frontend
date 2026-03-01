/**
 * FileUploader Component Interface
 * 
 * Enterprise-grade interface for file uploader component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * FileUploader variant types
 */
export type FileUploaderVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * FileUploader mode types
 */
export type FileUploaderMode = 'single' | 'multiple';

/**
 * FileUploader status types
 */
export type FileUploaderStatus = 'idle' | 'uploading' | 'success' | 'error';

/**
 * FileUploader file type
 */
export interface FileUploaderFile {
  /** File ID */
  id: string;
  /** File name */
  name: string;
  /** File size in bytes */
  size: number;
  /** File type */
  type: string;
  /** Upload progress (0-100) */
  progress?: number;
  /** Upload status */
  status?: FileUploaderStatus;
  /** Error message */
  error?: string;
  /** File URL (after upload) */
  url?: string;
  /** File preview URL */
  preview?: string;
  /** File metadata */
  metadata?: Record<string, any>;
}

/**
 * FileUploader component props interface
 */
export interface IFileUploaderProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** FileUploader variant for visual styling */
  variant?: FileUploaderVariant;
  /** FileUploader size for responsive design */
  size?: ComponentSize;
  /** FileUploader mode */
  mode?: FileUploaderMode;
  /** FileUploader is bordered */
  bordered?: boolean;
  /** FileUploader is disabled */
  disabled?: boolean;
  /** FileUploader is readonly */
  readonly?: boolean;
  /** FileUploader is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Accept file types */
  accept?: string;
  /** Maximum file size in bytes */
  maxSize?: number;
  /** Maximum number of files */
  maxFiles?: number;
  /** Show file list */
  showFileList?: boolean;
  /** Show progress */
  showProgress?: boolean;
  /** Show preview */
  showPreview?: boolean;
  /** Show drag and drop */
  showDragDrop?: boolean;
  /** Auto upload */
  autoUpload?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Upload URL */
  uploadUrl?: string;
  /** Upload headers */
  uploadHeaders?: Record<string, string>;
  /** Upload data */
  uploadData?: Record<string, any>;
  /** Current files */
  value?: FileUploaderFile[];
  /** Default files */
  defaultValue?: FileUploaderFile[];
  /** FileUploader onFilesChange handler */
  onFilesChange?: (files: FileUploaderFile[]) => void;
  /** FileUploader onUpload handler */
  onUpload?: (files: File[]) => Promise<FileUploaderFile[]>;
  /** FileUploader onRemove handler */
  onRemove?: (file: FileUploaderFile) => void;
  /** FileUploader onRetry handler */
  onRetry?: (file: FileUploaderFile) => void;
  /** FileUploader onProgress handler */
  onProgress?: (file: FileUploaderFile, progress: number) => void;
  /** FileUploader onDrop handler */
  onDrop?: (files: File[]) => void;
  /** FileUploader onDragEnter handler */
  onDragEnter?: (e: React.DragEvent) => void;
  /** FileUploader onDragLeave handler */
  onDragLeave?: (e: React.DragEvent) => void;
  /** FileUploader onClick handler */
  onClick?: () => void;
  /** File render */
  fileRender?: (file: FileUploaderFile, index: number) => ReactNode;
  /** Preview render */
  previewRender?: (file: FileUploaderFile) => ReactNode;
  /** Progress render */
  progressRender?: (file: FileUploaderFile) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom file uploader ID */
  id?: string;
  /** FileUploader aria label for accessibility */
  ariaLabel?: string;
  /** FileUploader aria described by */
  ariaDescribedBy?: string;
  /** FileUploader aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * FileUploader style configuration interface
 */
export interface IFileUploaderStyleConfig {
  /** FileUploader variant */
  variant?: FileUploaderVariant;
  /** FileUploader size */
  size?: ComponentSize;
  /** FileUploader mode */
  mode?: FileUploaderMode;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show file list modifier */
  showFileList?: boolean;
  /** Show progress modifier */
  showProgress?: boolean;
  /** Show preview modifier */
  showPreview?: boolean;
  /** Show drag drop modifier */
  showDragDrop?: boolean;
  /** Is dragging modifier */
  isDragging?: boolean;
  /** Has files modifier */
  hasFiles?: boolean;
}

/**
 * FileUploader component state interface
 */
export interface IFileUploaderState {
  /** Whether file uploader is mounted */
  isMounted: boolean;
  /** Current files */
  files: FileUploaderFile[];
  /** Is dragging */
  isDragging: boolean;
  /** Is uploading */
  isUploading: boolean;
  /** Upload progress */
  uploadProgress: Record<string, number>;
  /** Upload errors */
  uploadErrors: Record<string, string>;
}

export default IFileUploaderProps;
