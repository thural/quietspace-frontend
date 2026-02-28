/**
 * Select Component Interfaces
 * 
 * TypeScript interfaces for the Select component with enterprise-grade
 * type safety and comprehensive prop definitions.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { BaseComponentProps } from '../../../utils/types';

/**
 * Select option interface
 */
export interface ISelectOption {
  /** Option value */
  value: string;
  /** Option label */
  label: string;
  /** Whether option is disabled */
  disabled?: boolean;
}

/**
 * Select component props interface
 */
export interface ISelectProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Selected value */
  value?: string;
  /** Default selected value */
  defaultValue?: string;
  /** Available options */
  options: ISelectOption[];
  /** Placeholder text */
  placeholder?: string;
  /** Component size */
  size?: ComponentSize;
  /** Whether select is disabled */
  disabled?: boolean;
  /** Whether select is required */
  required?: boolean;
  /** Whether select has error */
  error?: boolean;
  /** Helper text */
  helperText?: string;
  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLSelectElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLSelectElement>) => void;
  /** Additional select attributes */
  selectProps?: React.SelectHTMLAttributes<HTMLSelectElement>;
}

/**
 * Select component ref interface
 */
export interface ISelectRef {
  /** Focus the select element */
  focus: () => void;
  /** Blur the select element */
  blur: () => void;
  /** Current value */
  value: string;
  /** Select element */
  element: HTMLSelectElement | null;
}
