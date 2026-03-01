/**
 * Tree Component Interface
 * 
 * Enterprise-grade interface for tree component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Tree variant types
 */
export type TreeVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Tree node expansion state
 */
export type TreeNodeExpansionState = 'expanded' | 'collapsed' | 'loading';

/**
 * Tree node selection state
 */
export type TreeNodeSelectionState = 'selected' | 'unselected' | 'indeterminate';

/**
 * Tree node interface
 */
export interface ITreeNode {
  /** Node key */
  key: string;
  /** Node title */
  title: ReactNode;
  /** Node icon */
  icon?: ReactNode;
  /** Node children */
  children?: ITreeNode[];
  /** Node is disabled */
  disabled?: boolean;
  /** Node is selectable */
  selectable?: boolean;
  /** Node is checkable */
  checkable?: boolean;
  /** Node is draggable */
  draggable?: boolean;
  /** Node is droppable */
  droppable?: boolean;
  /** Node expansion state */
  expanded?: boolean;
  /** Node selection state */
  selected?: boolean;
  /** Node checked state */
  checked?: boolean;
  /** Node data */
  data?: Record<string, unknown>;
  /** Node onClick handler */
  onClick?: (node: ITreeNode) => void;
  /** Node onExpand handler */
  onExpand?: (node: ITreeNode) => void;
  /** Node onCollapse handler */
  onCollapse?: (node: ITreeNode) => void;
  /** Node onSelect handler */
  onSelect?: (node: ITreeNode) => void;
  /** Node onCheck handler */
  onCheck?: (node: ITreeNode, checked: boolean) => void;
  /** Node className */
  className?: string;
}

/**
 * Tree component props interface
 */
export interface ITreeProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Tree nodes */
  nodes: ITreeNode[];
  /** Tree variant for visual styling */
  variant?: TreeVariant;
  /** Tree size for responsive design */
  size?: ComponentSize;
  /** Show tree lines */
  showLine?: boolean;
  /** Show tree icons */
  showIcon?: boolean;
  /** Show expand/collapse icons */
  showExpandIcon?: boolean;
  /** Default expand all nodes */
  defaultExpandAll?: boolean;
  /** Default expanded keys */
  defaultExpandedKeys?: string[];
  /** Default selected keys */
  defaultSelectedKeys?: string[];
  /** Default checked keys */
  defaultCheckedKeys?: string[];
  /** Tree is disabled */
  disabled?: boolean;
  /** Tree is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Empty message */
  emptyMessage?: ReactNode;
  /** Virtual scroll for large trees */
  virtual?: boolean;
  /** Virtual scroll height */
  virtualHeight?: number;
  /** Draggable nodes */
  draggable?: boolean;
  /** Drop handler */
  onDrop?: (dragNode: ITreeNode, dropNode: ITreeNode, position: 'before' | 'after' | 'inside') => void;
  /** Node expand handler */
  onExpand?: (node: ITreeNode) => void;
  /** Node collapse handler */
  onCollapse?: (node: ITreeNode) => void;
  /** Node select handler */
  onSelect?: (node: ITreeNode) => void;
  /** Node check handler */
  onCheck?: (node: ITreeNode, checked: boolean) => void;
  /** Node render */
  nodeRender?: (node: ITreeNode) => ReactNode;
  /** Title render */
  titleRender?: (title: ReactNode, node: ITreeNode) => ReactNode;
  /** Icon render */
  iconRender?: (icon: ReactNode, node: ITreeNode) => ReactNode;
  /** Expand icon render */
  expandIconRender?: (expanded: boolean, node: ITreeNode) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom tree ID */
  id?: string;
  /** Tree aria label for accessibility */
  ariaLabel?: string;
  /** Tree aria described by */
  ariaDescribedBy?: string;
  /** Tree aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Tree style configuration interface
 */
export interface ITreeStyleConfig {
  /** Tree variant */
  variant?: TreeVariant;
  /** Tree size */
  size?: ComponentSize;
  /** Show line modifier */
  showLine?: boolean;
  /** Show icon modifier */
  showIcon?: boolean;
  /** Show expand icon modifier */
  showExpandIcon?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Virtual modifier */
  virtual?: boolean;
  /** Draggable modifier */
  draggable?: boolean;
}

/**
 * Tree component state interface
 */
export interface ITreeState {
  /** Whether tree is mounted */
  isMounted: boolean;
  /** Expanded keys */
  expandedKeys: Set<string>;
  /** Selected keys */
  selectedKeys: Set<string>;
  /** Checked keys */
  checkedKeys: Set<string>;
  /** Loading keys */
  loadingKeys: Set<string>;
  /** Dragged node */
  draggedNode?: ITreeNode;
  /** Drop position */
  dropPosition?: { node: ITreeNode; position: 'before' | 'after' | 'inside' };
}

export default ITreeProps;
