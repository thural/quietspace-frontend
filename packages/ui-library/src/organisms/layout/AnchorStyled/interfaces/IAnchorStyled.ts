/**
 * Anchor Styled Component Interfaces
 */

import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../base/BaseClassComponent';
import { GenericWrapperWithRef } from "@shared-types/sharedComponentTypes";
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Anchor Styled Props
 */
export interface IAnchorStyledProps extends IBaseComponentProps, GenericWrapperWithRef {
  href?: string;
  target?: string;
  label?: string;
  theme?: ThemeTokens;
}

/**
 * Anchor Styled State
 */
export interface IAnchorStyledState extends IBaseComponentState {
  // No additional state needed for this component
}
