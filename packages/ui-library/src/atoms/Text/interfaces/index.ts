/**
 * Text Component Interfaces
 * 
 * Exports all interfaces for the Text component
 */

import type { TypographyProps } from '../../../utils/types';

export type {
  ITextProps
} from './IText';

// Re-export types from utils/types for convenience
export type {
  TypographyProps,
  BaseComponentProps
} from '../../../utils/types';

// Create type aliases for commonly used typography types
export type TextVariant = TypographyProps['variant'];
export type TextWeight = TypographyProps['weight'];
export type TextAlign = TypographyProps['textAlign'];
export type TextTransform = TypographyProps['textTransform'];
export type TextDecoration = TypographyProps['textDecoration'];
export type TextTruncate = TypographyProps['truncate'];
export type TextElement = TypographyProps['as'];

export type { ITextThemeTokens } from './ITextTheme';
