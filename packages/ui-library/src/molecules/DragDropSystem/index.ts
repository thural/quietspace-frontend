/**
 * Drag & Drop System - Molecule Components
 * 
 * Enterprise-grade drag and drop system with file upload,
 * reordering, touch support, and comprehensive validation.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main drag and drop component
export { default as DragDropSystem } from './DragDropSystem';

// Type exports
export type {
  IDragDropProps,
  IDragDropState,
  DragDropItemType,
  DragDropZone,
  FileValidationRule,
  DragDropItem,
  FileUploadProgress,
  DragDropConfig,
  IFileDragItemProps,
  IDropZoneProps,
  IFilePreviewProps,
  IProgressBarProps,
  IDragPreviewProps
} from './interfaces/DragDropSystem.types';

// Style exports
export {
  createDragDropStyles,
  createDragHandleStyles,
  createDropOverlayStyles,
  createFilePreviewStyles,
  createProgressBarStyles,
  createDragPreviewStyles
} from './styles/DragDropSystem.styles';
