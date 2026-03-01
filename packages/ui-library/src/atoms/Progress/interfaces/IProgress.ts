import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Progress component props interface
 */
export interface IProgressProps {
  /** Theme tokens object */
  theme: ThemeTokens;
  /** Component variant */
  variant?: ComponentVariant;
  /** Component size */
  size?: ComponentSize;
  /** Current progress value */
  value?: number;
  /** Maximum progress value */
  max?: number;
  /** Progress color */
  color?: string;
  /** Whether progress is striped */
  striped?: boolean;
  /** Whether progress is animated */
  animated?: boolean;
  /** Whether to show label */
  showLabel?: boolean;
  /** Custom CSS class */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Component ID */
  id?: string | number;
  /** Custom styles */
  style?: React.CSSProperties;
}
