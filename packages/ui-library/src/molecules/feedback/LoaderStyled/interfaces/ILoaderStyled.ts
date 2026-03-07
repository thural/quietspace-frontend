/**
 * LoaderStyled Component Interfaces
 */

import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../base/BaseClassComponent';
import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * LoaderStyled Props
 */
export interface ILoaderStyledProps extends IBaseComponentProps {
  color?: string;
  size?: number | string;
  theme?: ThemeTokens;
}

/**
 * LoaderStyled State
 */
export interface ILoaderStyledState extends IBaseComponentState {
  // No additional state needed for this component
}
