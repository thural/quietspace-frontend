/**
 * BoxStyled Component Props Interface
 * 
 * Defines the contract for the BoxStyled component which provides
 * enterprise-grade box container functionality with theme integration.
 * 
 * @interface IBoxStyledProps
 */

import { ReactNode } from 'react';
import { GenericWrapperWithRef } from '../../../types';

/**
 * Props interface for BoxStyled component
 */
export interface IBoxStyledProps extends GenericWrapperWithRef {
  /** Child elements to render inside the box */
  children?: ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Ref forwarding */
  forwardedRef?: React.Ref<HTMLElement>;
}

/**
 * State interface for BoxStyled component
 */
export interface IBoxStyledState {
  // No additional state needed for this component
}
