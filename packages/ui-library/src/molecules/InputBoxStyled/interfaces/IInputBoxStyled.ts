import { ReactNode } from 'react';
import { IBaseComponentProps } from '../../../components/base/BaseClassComponent';

/**
 * InputBoxStyled component props interface
 */
export interface IInputBoxStyledProps extends IBaseComponentProps {
  /** Child elements to render inside the box */
  children?: ReactNode;
  /** Theme object for styling */
  theme?: any;
}

/**
 * InputBoxStyled component state interface
 */
export interface IInputBoxStyledState {
  /** Additional state if needed */
}
