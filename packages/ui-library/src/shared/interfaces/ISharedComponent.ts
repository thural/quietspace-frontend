/**
 * Shared Component Interface
 * 
 * Base interface for all shared UI components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { BaseComponentProps } from '../../types';

/**
 * Shared component props interface
 */
export interface ISharedComponentProps extends BaseComponentProps {
  /** Additional shared props can be added here */
  [key: string]: any;
}

/**
 * Shared component state interface
 */
export interface ISharedComponentState {
  /** Additional shared state can be added here */
  [key: string]: any;
}
