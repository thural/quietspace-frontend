import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IStepperProps, IStepperState, IStepperStep, StepperStepStatus } from './interfaces/IStepper';
import {
  createStepperStyles,
  createResponsiveStyles,
  createStepperAnimations
} from './styles/Stepper.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Stepper Component
 * 
 * Enterprise-grade stepper component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Stepper extends React.PureComponent<IStepperProps, IStepperState> {
  static defaultProps: Partial<IStepperProps> = {
    current: 0,
    defaultCurrent: 0,
    variant: 'default',
    size: 'md',
    orientation: 'horizontal',
    disabled: false,
    showNumbers: true,
    showIcons: true,
    showDescriptions: true,
    showErrors: true,
    showProgress: true,
    clickable: true,
    alternativeLabel: false,
    ariaLive: 'polite'
  };

  constructor(props: IStepperProps) {
    super(props);

    this.state = {
      isMounted: false,
      current: props.current || props.defaultCurrent || 0,
      previous: props.current || props.defaultCurrent || 0
    };
  }

  /**
   * Component did mount - set up stepper
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IStepperProps): void {
    const { current } = this.props;
    const { current: stateCurrent } = this.state;

    if (prevProps.current !== current && current !== undefined) {
      this.setState({
        current,
        previous: stateCurrent
      });
    }
  }

  /**
   * Component will unmount - clean up stepper
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Get step status
   */
  private getStepStatus = (step: IStepperStep, index: number): StepperStepStatus => {
    const { current } = this.state;
    const { steps } = this.props;

    // Use explicit status if provided
    if (step.status) {
      return step.status;
    }

    // Determine status based on current step
    if (index < current) {
      return 'completed';
    } else if (index === current) {
      return 'active';
    } else {
      return 'pending';
    }
  };

  /**
   * Handle step click
   */
  private handleStepClick = (step: IStepperStep, index: number): void => {
    const { disabled, clickable, onChange, onStepClick } = this.props;
    const { current, previous } = this.state;

    if (disabled || !clickable || step.disabled) return;

    // Call step's onClick if provided
    if (step.onClick) {
      step.onClick();
    }

    // Update current step
    this.setState({
      current: index,
      previous: current
    });

    // Call callbacks
    onChange?.(index, previous);
    onStepClick?.(step, index);
  };

  /**
   * Render step indicator
   */
  private renderStepIndicator = (step: IStepperStep, index: number): ReactNode => {
    const { disabled, showNumbers, showIcons, stepRender } = this.props;
    const status = this.getStepStatus(step, index);

    if (stepRender) {
      return stepRender(step, index);
    }

    let content: ReactNode = null;

    if (status === 'completed' && step.icon) {
      // Show icon for completed steps
      content = <span className="stepper-step-icon">{step.icon}</span>;
    } else if (status === 'error') {
      // Show error icon
      content = <span className="stepper-step-icon">✕</span>;
    } else if (showIcons && step.icon) {
      // Show custom icon
      content = <span className="stepper-step-icon">{step.icon}</span>;
    } else if (showNumbers) {
      // Show step number
      content = <span className="stepper-step-number">{index + 1}</span>;
    } else {
      // Show dot
      content = <span className="stepper-step-icon">•</span>;
    }

    return (
      <Container variant="default"
        className={`stepper-step-indicator status-${status}`}
        onClick={() => this.handleStepClick(step, index)}
        aria-current={status === 'active' ? 'step' : undefined}
        aria-disabled={disabled || step.disabled}
      >
        {content}
      </Container>
    );
  };

  /**
   * Render step content
   */
  private renderStepContent = (step: IStepperStep, index: number): ReactNode => {
    const { showDescriptions, showErrors, alternativeLabel } = this.props;
    const status = this.getStepStatus(step, index);

    return (
      <Container variant="default" className="stepper-step-content">
        <Container variant="default" className="stepper-step-title">
          <Text variant="body2">{step.title}</Text>
          {step.optional && (
            <Text variant="caption" className="stepper-step-optional">(Optional)</Text>
          )}
        </Container>

        {showDescriptions && step.description && (
          <Text variant="body2" className="stepper-step-description">
            {step.description}
          </Text>
        )}

        {showErrors && status === 'error' && step.error && (
          <Container variant="default" className="stepper-step-error">
            <Text variant="body2">⚠ {step.error}</Text>
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render progress bar
   */
  private renderProgress = (): ReactNode => {
    const { showProgress, progressRender, orientation, steps } = this.props;
    const { current } = this.state;

    if (!showProgress) return null;

    const progress = current / (steps.length - 1);
    const percentage = Math.round(progress * 100);

    if (progressRender) {
      return progressRender(current, steps.length);
    }

    return (
      <Container variant="default" className="stepper-progress">
        <Container variant="default"
          className="stepper-progress-bar"
          style={{
            [orientation === 'horizontal' ? 'width' : 'height']: `${percentage}%`
          }}
        />
      </Container>
    );
  };

  /**
   * Render step
   */
  private renderStep = (step: IStepperStep, index: number): ReactNode => {
    const { orientation, steps } = this.props;
    const status = this.getStepStatus(step, index);

    return (
      <Container variant="default"
        key={step.key}
        className={`stepper-step status-${status}`}
      >
        {this.renderStepIndicator(step, index)}
        {this.renderStepContent(step, index)}

        {index < steps.length - 1 && this.renderProgress()}
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Stepper Error
        </Text>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      steps,
      variant = 'default',
      size = 'md',
      orientation = 'horizontal',
      disabled = false,
      showNumbers = true,
      showIcons = true,
      showDescriptions = true,
      showErrors = true,
      showProgress = true,
      alternativeLabel = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, current } = this.state;

    if (!isMounted || !steps || steps.length === 0) {
      return null;
    }

    const stepperStyles = createStepperStyles(theme, {
      variant,
      size,
      orientation,
      disabled,
      showNumbers,
      showIcons,
      showDescriptions,
      showProgress,
      alternativeLabel
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createStepperAnimations();

    return (
      <div
        className={css`${stepperStyles} ${responsiveStyles} ${animations}`}
        role="group"
        aria-label={ariaLabel || 'Step progress indicator'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <Container variant="default" className={`stepper-container ${className || ''}`}>
          <Container variant="default" className="stepper-list">
            {steps.map((step, index) => this.renderStep(step, index))}
          </Container>
        </Container>
      </div>
    );
  }
}

export default Stepper;
