/**
 * ListMenu Props Interface
 * 
 * Defines the contract for the ListMenu component which provides
 * enterprise-grade dropdown menu functionality with theme integration.
 * 
 * @interface IListMenuProps
 */

import { ReactNode } from 'react';
import { BaseComponentProps } from '../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props interface for menu list style customization
 */
export interface IMenuListStyleProps {
  /** Custom padding value */
  padding?: string;

  /** Custom minimum width */
  minWidth?: string;

  /** Custom maximum width */
  maxWidth?: string;
}

/**
 * Props interface for ListMenu component
 */
export interface IListMenuProps extends BaseComponentProps {
  /** Icon to display for the menu trigger */
  menuIcon: ReactNode;

  /** Optional style properties for menu customization */
  styleProps?: IMenuListStyleProps;

  /** Child elements to render inside the menu */
  children?: ReactNode;

  /** Theme object (required) */
  theme: ThemeTokens;
}
