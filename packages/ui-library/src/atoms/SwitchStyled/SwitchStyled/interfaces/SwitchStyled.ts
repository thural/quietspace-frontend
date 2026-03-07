/**
 * SwitchStyled Component Interfaces
 * 
 * Type definitions for the SwitchStyled component.
 */

import { IBaseComponentProps } from '../../../../shared/base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';

export interface ISwitchStyledProps extends IBaseComponentProps {
  checked?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  labelPosition?: 'left' | 'right';
  onChange?: ((checked: boolean) => void) | React.ChangeEventHandler<HTMLInputElement>;
  className?: string;

  // Enhanced props for Switch compatibility
  name?: string;
  required?: boolean;
  autoFocus?: boolean;

  // Event handling compatibility
  onValueChange?: (value: string | number, checked: boolean) => void;
  value?: string | number;
}
