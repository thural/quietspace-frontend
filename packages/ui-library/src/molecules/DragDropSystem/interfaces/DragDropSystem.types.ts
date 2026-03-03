/**
 * Drag & Drop System Interfaces
 * 
 * TypeScript interfaces for drag and drop components
 * with file upload, reordering, and touch support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Drag and drop item types
 */
export type DragDropItemType = 'file' | 'list-item' | 'custom';

/**
 * Drag and drop zones
 */
export type DragDropZone = 'upload' | 'reorder' | 'custom';

/**
 * File validation rules
 */
export interface FileValidationRule {
  /** Validation function */
  validate: (file: File) => boolean;
  /** Error message */
  message: string;
  /** Validation type */
  type: 'size' | 'type' | 'count' | 'custom';
}

/**
 * Drag and drop item interface
 */
export interface DragDropItem {
  /** Item ID */
  id: string;
  /** Item type */
  type: DragDropItemType;
  /** Item content */
  content: any;
  /** Item data */
  data?: Record<string, any>;
  /** Item index */
  index?: number;
  /** Item is draggable */
  draggable?: boolean;
  /** Item preview */
  preview?: ReactNode;
  /** Item handle */
  handle?: ReactNode;
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * File upload progress
 */
export interface FileUploadProgress {
  /** File ID */
  id: string;
  /** File name */
  name: string;
  /** File size */
  size: number;
  /** Upload progress percentage */
  progress: number;
  /** Upload status */
  status: 'pending' | 'uploading' | 'success' | 'error';
  /** Error message */
  error?: string;
  /** Upload speed in bytes/second */
  speed?: number;
  /** Estimated time remaining in seconds */
  eta?: number;
}

/**
 * Drag and drop configuration
 */
export interface DragDropConfig {
  /** Zone type */
  zone?: DragDropZone;
  /** Accept multiple items */
  multiple?: boolean;
  /** Maximum file count */
  maxFiles?: number;
  /** Maximum file size in bytes */
  maxFileSize?: number;
  /** Accepted file types */
  accept?: string[];
  /** File validation rules */
  validation?: FileValidationRule[];
  /** Show file preview */
  showPreview?: boolean;
  /** Show progress indicators */
  showProgress?: boolean;
  /** Allow reordering */
  allowReorder?: boolean;
  /** Drag handle */
  dragHandle?: boolean;
  /** Drag threshold in pixels */
  dragThreshold?: number;
  /** Drop animation */
  dropAnimation?: boolean;
  /** Touch support */
  touchSupport?: boolean;
  /** Keyboard support */
  keyboardSupport?: boolean;
}

/**
 * Drag and drop props
 */
export interface IDragDropProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Drag and drop configuration */
  config?: DragDropConfig;
  
  /** Items list */
  items?: DragDropItem[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Drag start handler */
  onDragStart?: (item: DragDropItem, event: DragEvent) => void;
  
  /** Drag end handler */
  onDragEnd?: (item: DragDropItem, event: DragEvent) => void;
  
  /** Drop handler */
  onDrop?: (items: DragDropItem[], event: DragEvent) => void;
  
  /** File upload handler */
  onFileUpload?: (files: File[]) => Promise<FileUploadProgress[]>;
  
  /** Item reorder handler */
  onReorder?: (fromIndex: number, toIndex: number, item: DragDropItem) => void;
  
  /** Validation error handler */
  onValidationError?: (errors: string[]) => void;
  
  /** Progress update handler */
  onProgress?: (progress: FileUploadProgress[]) => void;
}

/**
 * Drag and drop state
 */
export interface IDragDropState {
  /** Current dragged item */
  draggedItem: DragDropItem | null;
  
  /** Drag is active */
  isDragging: boolean;
  
  /** Drop is active */
  isDropActive: boolean;
  
  /** Drop zone is valid */
  isValidDrop: boolean;
  
  /** Upload progress */
  uploadProgress: FileUploadProgress[];
  
  /** Validation errors */
  validationErrors: string[];
  
  /** Drag position */
  dragPosition: { x: number; y: number };
  
  /** Drop position */
  dropPosition: { x: number; y: number };
  
  /** Current drag index */
  dragIndex: number | null;
  
  /** Current drop index */
  dropIndex: number | null;
}

/**
 * File drag item props
 */
export interface IFileDragItemProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** File item */
  file: FileUploadProgress;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item is draggable */
  draggable?: boolean;
  
  /** Drag handle */
  showHandle?: boolean;
  
  /** Remove handler */
  onRemove?: (file: FileUploadProgress) => void;
  
  /** Retry handler */
  onRetry?: (file: FileUploadProgress) => void;
}

/**
 * Drop zone component props
 */
export interface IDropZoneProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Zone configuration */
  config?: DragDropConfig;
  
  /** Zone is active */
  active?: boolean;
  
  /** Zone is valid */
  isValid?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Zone content */
  children?: ReactNode;
  
  /** Drag enter handler */
  onDragEnter?: (event: DragEvent) => void;
  
  /** Drag over handler */
  onDragOver?: (event: DragEvent) => void;
  
  /** Drag leave handler */
  onDragLeave?: (event: DragEvent) => void;
  
  /** Drop handler */
  onDrop?: (event: DragEvent) => void;
}

/**
 * File preview component props
 */
export interface IFilePreviewProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** File to preview */
  file: FileUploadProgress;
  
  /** Preview size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Show file info */
  showInfo?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Remove handler */
  onRemove?: (file: FileUploadProgress) => void;
}

/**
 * Progress bar component props
 */
export interface IProgressBarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Progress percentage */
  progress: number;
  
  /** Progress status */
  status?: 'pending' | 'uploading' | 'success' | 'error';
  
  /** Show percentage */
  showPercentage?: boolean;
  
  /** Show ETA */
  showETA?: boolean;
  
  /** Show speed */
  showSpeed?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Error message */
  error?: string;
}

/**
 * Drag preview component props
 */
export interface IDragPreviewProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Preview content */
  content: ReactNode;
  
  /** Preview position */
  position: { x: number; y: number };
  
  /** Preview size */
  size?: { width: number; height: number };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}
