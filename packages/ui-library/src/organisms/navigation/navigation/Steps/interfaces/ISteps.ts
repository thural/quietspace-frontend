import { ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Step Item Interface
 */
export interface IStepItem {
  /** Step ID */
  id: string;
  /** Step title */
  title: string;
  /** Step description */
  description?: string;
  /** Step icon */
  icon?: ReactNode;
  /** Step status */
  status?: 'pending' | 'active' | 'completed' | 'error';
  /** Step is clickable */
  clickable?: boolean;
  /** On step click handler */
  onClick?: (step: IStepItem) => void;
}

/**
 * Steps Props Interface
 */
export interface IStepsProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Step items */
  steps: IStepItem[];
  
  /** Current active step index */
  currentStep?: number;
  
  /** Step orientation */
  orientation?: 'horizontal' | 'vertical';
  
  /** Step direction */
  direction?: 'ltr' | 'rtl';
  
  /** Step size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Step variant */
  variant?: 'default' | 'simple' | 'icon' | 'numbered';
  
  /** Show step descriptions */
  showDescriptions?: boolean;
  
  /** Show step icons */
  showIcons?: boolean;
  
  /** Show step numbers */
  showNumbers?: boolean;
  
  /** Show connecting lines */
  showLines?: boolean;
  
  /** Allow step navigation */
  allowNavigation?: boolean;
  
  /** Animated transitions */
  animated?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On step change */
  onStepChange?: (stepIndex: number, step: IStepItem) => void;
  
  /** On step click */
  onStepClick?: (stepIndex: number, step: IStepItem) => void;
}

/**
 * Steps State Interface
 */
export interface IStepsState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
