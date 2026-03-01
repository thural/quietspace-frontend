import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * File input file object
 */
export interface FileInputFile {
  /** File name */
  name: string;
  /** File size in bytes */
  size?: number;
  /** File type */
  type?: string;
  /** Last modified date */
  lastModified?: number;
}

/**
 * File input component props interface
 */
export interface IFileInputProps {
  /** Theme tokens object */
  theme: ThemeTokens;
  /** Component variant */
  variant?: ComponentVariant;
  /** Component size */
  size?: ComponentSize;
  /** Current file value */
  value?: FileInputFile | null;
  /** Placeholder text */
  placeholder?: string;
  /** Accepted file types */
  accept?: string;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is required */
  required?: boolean;
  /** Whether input has error */
  error?: boolean;
  /** Whether multiple files allowed */
  multiple?: boolean;
  /** Custom CSS class */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Component ID */
  id?: string | number;
  /** Custom styles */
  style?: React.CSSProperties;
  /** Callback when file changes */
  onChange?: (files: FileInputFile | FileInputFile[] | null) => void;
  /** Callback when file is selected */
  onSelect?: (files: FileInputFile | FileInputFile[] | null) => void;
  /** Whether to show drag and drop */
  dragDrop?: boolean;
  /** Maximum file size */
  maxSize?: number;
  /** Maximum number of files */
  maxFiles?: number;
}
