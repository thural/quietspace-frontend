/**
 * Unified FlexContainer Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import { ReactNode, RefObject } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseFlexContainerProps, FlexDirection, FlexWrap, FlexJustify, FlexAlign, FlexAlignSelf, SpacingSize } from './IFlexContainer.base';
import type { IInteractiveFlexContainerProps } from './IFlexContainer.interactive';

/**
 * Unified FlexContainer Component Props - Complete Functionality
 * Combines all atomic interfaces with conflict resolution
 * 
 * PERFECT: Extends all atomic interfaces with conflict resolution
 * - IBaseFlexContainerProps: All display functionality
 * - IInteractiveFlexContainerProps: All interaction functionality
 * - Conflict resolution: Proper type merging
 */
export interface IFlexContainerProps extends
  IBaseFlexContainerProps,
  Omit<IInteractiveFlexContainerProps, keyof IBaseFlexContainerProps> {
  // Inherits ALL display functionality from IBaseFlexContainerProps
  // Inherits ALL interaction functionality from IInteractiveFlexContainerProps
  // Conflicts resolved with Omit
}

/**
 * Legacy FlexContainer Props Interface - Backward Compatibility
 * Maintains old interface for existing code
 */
export interface ILegacyFlexContainerProps {
  /** Children */
  children?: ReactNode;
  /** CSS class */
  className?: string;
  /** HTML id */
  id?: string;
  /** Test ID */
  testId?: string;
  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;
  /** Custom styles */
  style?: React.CSSProperties;
  /** Ref */
  ref?: RefObject<HTMLDivElement>;
  /** Flex direction */
  direction?: FlexDirection;
  /** Flex wrap behavior */
  wrap?: FlexWrap;
  /** Main axis alignment */
  justify?: FlexJustify;
  /** Cross axis alignment */
  align?: FlexAlign;
  /** Gap between flex items */
  gap?: SpacingSize;
  /** Container padding */
  padding?: SpacingSize;
  /** Container margin */
  margin?: SpacingSize;
  /** Inline flex display */
  inline?: boolean;
  /** Flex grow factor */
  flexGrow?: number;
  /** Flex shrink factor */
  flexShrink?: number;
  /** Flex basis */
  flexBasis?: string | number;
  /** Align self */
  alignSelf?: FlexAlignSelf;
  /** Order */
  order?: number;
  /** Minimum height */
  minHeight?: string | number;
  /** Maximum height */
  maxHeight?: string | number;
  /** Custom CSS class */
  containerClassName?: string;
}

// Legacy exports for backward compatibility
export type FlexContainerProps = ILegacyFlexContainerProps;
