/**
 * FileUploader Component Export - Enterprise Architecture
 * 
 * Clean barrel export for FileUploader component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './FileUploader';

// Interface exports
export type {
  IFileUploaderProps,
  IFileUploaderStyleConfig,
  IFileUploaderState,
  FileUploaderFile,
  FileUploaderVariant,
  FileUploaderMode,
  FileUploaderStatus
} from './interfaces';

// Style exports
export {
  createFileUploaderStyles,
  createResponsiveStyles,
  createFileUploaderAnimations
} from './styles';
