/**
 * Stepper Component Interface
 * 
 * Enterprise-grade interface for stepper component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Stepper variant types
 */
export type StepperVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Stepper orientation types
 */
export type StepperOrientation = 'horizontal' | 'vertical';

/**
 * Stepper step status types
 */
export type StepperStepStatus = 'pending' | 'active' | 'completed' | 'error';

/**
 * Stepper step interface
 */
export interface IStepperStep {
  /** Step key */
  key: string;
  /** Step title */
  title: ReactNode;
  /** Step description */
  description?: ReactNode;
  /** Step icon */
  icon?: ReactNode;
  /** Step status */
  status?: StepperStepStatus;
  /** Step is disabled */
  disabled?: boolean;
  /** Step is optional */
  optional?: boolean;
  /** Step error message */
  error?: ReactNode;
  /** Step onClick handler */
  onClick?: () => void;
  /** Step custom content */
  content?: ReactNode;
}

/**
 * Stepper component props interface
 */
export interface IStepperProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Stepper steps */
  steps: IStepperStep[];
  /** Current active step index */
  current?: number;
  /** Default active step index */
  defaultCurrent?: number;
  /** Stepper variant for visual styling */
  variant?: StepperVariant;
  /** Stepper size for responsive design */
  size?: ComponentSize;
  /** Stepper orientation */
  orientation?: StepperOrientation;
  /** Stepper is disabled */
  disabled?: boolean;
  /** Show step numbers */
  showNumbers?: boolean;
  /** Show step icons */
  showIcons?: boolean;
  /** Show step descriptions */
  showDescriptions?: boolean;
  /** Show step error messages */
  showErrors?: boolean;
  /** Show step progress line */
  showProgress?: boolean;
  /** Allow step clicking */
  clickable?: boolean;
  /** Alternative label for vertical orientation */
  alternativeLabel?: boolean;
  /** Stepper change handler */
  onChange?: (current: number, previous: number) => void;
  /** Step click handler */
  onStepClick?: (step: IStepperStep, index: number) => void;
  /** Step render */
  stepRender?: (step: IStepperStep, index: number) => ReactNode;
  /** Progress render */
  progressRender?: (index: number, total: number) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom stepper ID */
  id?: string;
  /** Stepper aria label for accessibility */
  ariaLabel?: string;
  /** Stepper aria described by */
  ariaDescribedBy?: string;
  /** Stepper aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Stepper style configuration interface
 */
export interface IStepperStyleConfig {
  /** Stepper variant */
  variant?: StepperVariant;
  /** Stepper size */
  size?: ComponentSize;
  /** Stepper orientation */
  orientation?: StepperOrientation;
  /** Disabled modifier */
  disabled?: boolean;
  /** Show numbers modifier */
  showNumbers?: boolean;
  /** Show icons modifier */
  showIcons?: boolean;
  /** Show descriptions modifier */
  showDescriptions?: boolean;
  /** Show progress modifier */
  showProgress?: boolean;
  /** Alternative label modifier */
  alternativeLabel?: boolean;
}

/**
 * Stepper component state interface
 */
export interface IStepperState {
  /** Whether stepper is mounted */
  isMounted: boolean;
  /** Current active step index */
  current: number;
  /** Previous step index */
  previous: number;
}

export default IStepperProps;
