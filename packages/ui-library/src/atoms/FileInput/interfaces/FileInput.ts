/**
 * FileInput Component Interfaces
 * 
 * Type definitions for the FileInput component with file handling.
 */

import { ThemeTokens } from "@quiet-space/core-theming";

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

export interface IFileInputProps extends BaseComponentProps {
  value?: File | null;
  onChange?: (file: File | FileList | null) => void;
  placeholder?: string;
  accept?: string;
  disabled?: boolean;
  multiple?: boolean;
  size?: 'sm' | 'md' | 'lg';
}
