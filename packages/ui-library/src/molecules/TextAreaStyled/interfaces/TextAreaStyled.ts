/**
 * TextAreaStyled Component Interfaces
 * 
 * Type definitions for the TextAreaStyled component.
 */

import { IBaseComponentProps } from '../../../components/base/BaseClassComponent';

export interface TextAreaStyledProps extends IBaseComponentProps {
  name: string;
  value: string | number;
  handleChange: (value: string | number) => void;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  hidden?: boolean;
  disabled?: boolean;
  error?: boolean;
  rows?: number;
  className?: string;
  theme?: any;
}
