/**
 * Steps Component
 * 
 * Enterprise-grade step indicator for multi-step workflows with
 * progress tracking, customizable styles, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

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
  icon?: React.ReactNode;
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
 * Steps Component
 * 
 * A comprehensive step indicator that provides progress tracking,
 * multi-step workflow navigation, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class Steps extends React.PureComponent<IStepsProps> {
  static defaultProps: Partial<IStepsProps> = {
    currentStep: 0,
    orientation: 'horizontal',
    direction: 'ltr',
    size: 'md',
    variant: 'default',
    showDescriptions: true,
    showIcons: true,
    showNumbers: true,
    showLines: true,
    allowNavigation: true,
    animated: true,
    testId: 'steps'
  };

  /**
   * Handle step click
   */
  private handleStepClick = (stepIndex: number, step: IStepItem): void => {
    const { allowNavigation, onStepChange, onStepClick } = this.props;
    
    if (!allowNavigation && step.status !== 'completed') {
      return;
    }
    
    if (onStepChange) {
      onStepChange(stepIndex, step);
    }
    
    if (onStepClick) {
      onStepClick(stepIndex, step);
    }
    
    if (step.onClick) {
      step.onClick(step);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IStepsProps): boolean => {
    if (!props.theme) {
      console.warn('Steps: theme prop is required');
      return false;
    }
    
    if (!props.steps || props.steps.length === 0) {
      console.warn('Steps: steps prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, orientation, size } = this.props;
    
    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: {
        gap: theme.spacing.sm
      },
      md: {
        gap: theme.spacing.md
      },
      lg: {
        gap: theme.spacing.lg
      }
    };
    
    const orientationStyles: Record<string, React.CSSProperties> = {
      horizontal: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start'
      },
      vertical: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start'
      }
    };
    
    return {
      ...sizeStyles[size || 'md'],
      ...orientationStyles[orientation || 'horizontal']
    };
  };

  /**
   * Get step styles
   */
  private getStepStyles = (step: IStepItem, stepIndex: number): React.CSSProperties => {
    const { theme, orientation, size, variant, allowNavigation } = this.props;
    const isActive = stepIndex === this.props.currentStep;
    const isCompleted = step.status === 'completed';
    const isClickable = allowNavigation && (isCompleted || step.clickable);
    
    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: {
        minWidth: '80px'
      },
      md: {
        minWidth: '120px'
      },
      lg: {
        minWidth: '160px'
      }
    };
    
    const baseStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: orientation === 'horizontal' ? 'column' : 'row',
      alignItems: orientation === 'horizontal' ? 'center' : 'flex-start',
      gap: theme.spacing.sm,
      flex: 1,
      cursor: isClickable ? 'pointer' : 'default',
      transition: 'all 0.3s ease',
      opacity: step.status === 'error' ? 0.7 : 1,
      ...sizeStyles[size || 'md']
    };
    
    if (isClickable) {
      baseStyles[':hover'] = {
        transform: 'translateY(-2px)'
      };
    }
    
    return baseStyles;
  };

  /**
   * Get step indicator styles
   */
  private getStepIndicatorStyles = (step: IStepItem, stepIndex: number): React.CSSProperties => {
    const { theme, size, variant, showNumbers, showIcons } = this.props;
    const isActive = stepIndex === this.props.currentStep;
    const isCompleted = step.status === 'completed';
    const hasError = step.status === 'error';
    
    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: {
        width: '24px',
        height: '24px',
        fontSize: theme.typography.fontSize.sm
      },
      md: {
        width: '32px',
        height: '32px',
        fontSize: theme.typography.fontSize.md
      },
      lg: {
        width: '40px',
        height: '40px',
        fontSize: theme.typography.fontSize.lg
      }
    };
    
    const statusColors: Record<string, string> = {
      pending: theme.colors.border.primary,
      active: theme.colors.brand?.['500'] || '#3b82f6',
      completed: theme.colors.semantic?.success || '#10b981',
      error: theme.colors.semantic?.error || '#ef4444'
    };
    
    const baseStyles: React.CSSProperties = {
      ...sizeStyles[size || 'md'],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      backgroundColor: isActive ? 'white' : statusColors[step.status || 'pending'],
      border: isActive ? `2px solid ${statusColors[step.status || 'pending']}` : 'none',
      color: isActive ? statusColors[step.status || 'pending'] : 'white',
      fontWeight: theme.typography.fontWeight.semibold,
      position: 'relative',
      zIndex: 2,
      flexShrink: 0
    };
    
    return baseStyles;
  };

  /**
   * Get step content styles
   */
  private getStepContentStyles = (): React.CSSProperties => {
    const { theme, orientation } = this.props;
    
    return {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.xs,
      textAlign: orientation === 'horizontal' ? 'center' : 'left',
      flex: 1
    };
  };

  /**
   * Get connecting line styles
   */
  private getConnectingLineStyles = (stepIndex: number): React.CSSProperties => {
    const { theme, orientation, size } = this.props;
    const isLastStep = stepIndex === this.props.steps.length - 1;
    
    if (isLastStep) {
      return { display: 'none' };
    }
    
    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: {
        height: '2px',
        width: orientation === 'horizontal' ? '20px' : '100%'
      },
      md: {
        height: '2px',
        width: orientation === 'horizontal' ? '30px' : '100%'
      },
      lg: {
        height: '2px',
        width: orientation === 'horizontal' ? '40px' : '100%'
      }
    };
    
    const baseStyles: React.CSSProperties = {
      ...sizeStyles[size || 'md'],
      backgroundColor: theme.colors.border.primary,
      position: 'absolute',
      top: orientation === 'horizontal' ? '50%' : 'auto',
      left: orientation === 'horizontal' ? 'auto' : '50%',
      right: orientation === 'horizontal' ? 'auto' : 'auto',
      bottom: orientation === 'horizontal' ? 'auto' : '0',
      transform: orientation === 'horizontal' ? 'translateY(-50%)' : 'translateX(-50%)',
      zIndex: 1
    };
    
    return baseStyles;
  };

  /**
   * Render step indicator content
   */
  private renderStepIndicatorContent = (step: IStepItem, stepIndex: number): React.ReactNode => {
    const { variant, showNumbers, showIcons } = this.props;
    const isCompleted = step.status === 'completed';
    const hasError = step.status === 'error';
    
    if (hasError) {
      return '✕';
    }
    
    if (isCompleted) {
      return '✓';
    }
    
    if (variant === 'icon' && showIcons && step.icon) {
      return step.icon;
    }
    
    if (showNumbers) {
      return (stepIndex + 1).toString();
    }
    
    return null;
  };

  /**
   * Render step
   */
  private renderStep = (step: IStepItem, stepIndex: number): React.ReactNode => {
    const { theme, orientation, showDescriptions, showLines } = this.props;
    const isActive = stepIndex === this.props.currentStep;
    const isCompleted = step.status === 'completed';
    const hasError = step.status === 'error';
    
    return (
      <div
        key={step.id}
        style={this.getStepStyles(step, stepIndex)}
        onClick={() => this.handleStepClick(stepIndex, step)}
      >
        {/* Step Indicator */}
        <div style={this.getStepIndicatorStyles(step, stepIndex)}>
          {this.renderStepIndicatorContent(step, stepIndex)}
        </div>
        
        {/* Step Content */}
        <div style={this.getStepContentStyles()}>
          {/* Step Title */}
          <Text
            theme={theme}
            variant="body2"
            weight={isActive ? 'semibold' : 'medium'}
            color={isActive ? 'primary' : hasError ? 'error' : isCompleted ? 'success' : 'secondary'}
          >
            {step.title}
          </Text>
          
          {/* Step Description */}
          {showDescriptions && step.description && (
            <Text
              theme={theme}
              variant="caption"
              color="tertiary"
              style={{ lineHeight: 1.4 }}
            >
              {step.description}
            </Text>
          )}
        </div>
        
        {/* Connecting Line */}
        {showLines && orientation === 'horizontal' && (
          <div style={this.getConnectingLineStyles(stepIndex)} />
        )}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      steps,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const stepsTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={containerStyles}
      >
        {steps.map((step, index) => 
          this.renderStep(step, index)
        )}
      </div>
    );
  }
}

export default Steps;
