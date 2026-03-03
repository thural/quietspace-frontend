/**
 * ListContainer Molecule Interface
 * 
 * Defines the contract for the ListContainer molecule with enterprise-grade
 * list management functionality including atomic composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * List item configuration interface
 */
export interface IListItemConfig {
  /** Item unique identifier */
  id: string;
  
  /** Item content */
  content?: React.ReactNode;
  
  /** Item title */
  title?: string;
  
  /** Item description */
  description?: string;
  
  /** Whether item is active */
  active?: boolean;
  
  /** Whether item is disabled */
  disabled?: boolean;
  
  /** Left section content */
  leftSection?: React.ReactNode;
  
  /** Right section content */
  rightSection?: React.ReactNode;
  
  /** Click handler */
  onClick?: () => void;
}

/**
 * List variant options
 */
export type ListVariant = 'default' | 'ordered' | 'unordered' | 'description';

/**
 * List spacing options
 */
export type ListSpacing = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;

/**
 * ListContainer molecule props interface
 */
export interface IListContainerProps extends BaseComponentProps {
  /** List items */
  items: IListItemConfig[];
  
  /** List variant */
  variant?: ListVariant;
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Spacing between items */
  spacing?: ListSpacing;
  
  /** Show item dividers */
  showDividers?: boolean;
  
  /** Hoverable items */
  hoverable?: boolean;
  
  /** Clickable items */
  clickable?: boolean;
}

/**
 * ListContainer state interface
 */
export interface IListContainerState {
  /** Component loading state */
  isLoading?: boolean;
  
  /** Component error state */
  hasError?: boolean;
  
  /** Error information */
  error?: Error | null;
  
  /** Active item ID */
  activeItemId?: string;
  
  /** Hovered item ID */
  hoveredItemId?: string;
}
