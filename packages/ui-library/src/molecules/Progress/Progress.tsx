import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IProgressProps, IProgressState } from './interfaces/IProgress';
import {
  createProgressStyles,
  createContainerStyles,
  createResponsiveStyles,
  createProgressAnimations
} from './styles/Progress.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Progress Component
 * 
 * Enterprise-grade progress indicator component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Progress extends React.PureComponent<IProgressProps, IProgressState> {
  static defaultProps: Partial<IProgressProps> = {
    value: 0,
    variant: 'default',
    size: 'md',
    shape: 'line',
    showPercentage: false,
    showText: false,
    strokeWidth: 5,
    animated: false,
    indeterminate: false,
    striped: false,
    reversed: false,
    vertical: false,
    radius: 'md',
    gap: 2,
    segments: 1,
    showCap: true,
    capShape: 'round',
    animationDuration: 300,
    ariaLive: 'polite'
  };

  private animationFrame: number | null = null;

  constructor(props: IProgressProps) {
    super(props);

    this.state = {
      isMounted: false,
      isAnimating: false,
      currentValue: props.value || 0,
      previousValue: 0,
      animationFrame: null
    };
  }

  /**
   * Component did mount - set up progress
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IProgressProps): void {
    const { value, animated } = this.props;
    const { currentValue } = this.state;

    if (prevProps.value !== value && animated) {
      this.animateProgress(currentValue, value || 0);
    } else if (prevProps.value !== value) {
      this.setState({
        currentValue: value || 0,
        previousValue: currentValue
      });
    }
  }

  /**
   * Component will unmount - clean up progress
   */
  public override componentWillUnmount(): void {
    const { isMounted, animationFrame } = this.state;

    if (isMounted) {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    }
  }

  /**
   * Animate progress value change
   */
  private animateProgress = (fromValue: number, toValue: number): void => {
    const { animationDuration } = this.props;
    const startTime = Date.now();
    const duration = animationDuration || 300;

    const animate = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentValue = fromValue + (toValue - fromValue) * progress;

      this.setState({
        currentValue,
        isAnimating: progress < 1
      });

      if (progress < 1) {
        this.animationFrame = requestAnimationFrame(animate);
      } else {
        this.setState({
          currentValue: toValue,
          isAnimating: false,
          animationFrame: null
        });
      }
    };

    this.setState({ isAnimating: true });
    this.animationFrame = requestAnimationFrame(animate);
  };

  /**
   * Calculate progress percentage
   */
  private calculatePercentage = (): number => {
    const { value } = this.props;
    return Math.min(Math.max(value || 0, 0), 100);
  };

  /**
   * Calculate circle progress path
   */
  private calculateCirclePath = (percentage: number): string => {
    const { size = 'md' } = this.props;
    const radius = 40; // Standard radius for md size
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return `
      M ${radius + 20} ${radius}
      A ${radius} ${radius} 0 1 ${circumference}
    `;
  };

  /**
   * Calculate semicircle progress path
   */
  private calculateSemicirclePath = (percentage: number): string => {
    const radius = 40; // Standard radius for md size
    const circumference = Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return `
      M ${radius + 20} ${radius}
      A ${radius} ${radius} 0 1 ${circumference}
    `;
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Progress Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      value = 0,
      variant = 'default',
      size = 'md',
      shape = 'line',
      showPercentage = false,
      showText = false,
      text,
      strokeWidth = 5,
      animated = false,
      indeterminate = false,
      striped = false,
      reversed = false,
      vertical = false,
      radius = 'md',
      gap = 2,
      segments = 1,
      showCap = true,
      capShape = 'round',
      height,
      width,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaValueNow,
      ariaValueMax,
      ariaValueText,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, currentValue } = this.state;

    if (!isMounted) {
      return null;
    }

    const progressStyles = createProgressStyles(theme, {
      variant,
      size,
      shape,
      showPercentage,
      showText,
      animated,
      indeterminate,
      striped,
      reversed,
      vertical,
      segments,
      showCap,
      radius,
      gap
    });
    const containerStyles = createContainerStyles(theme);
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createProgressAnimations();

    const percentage = this.calculatePercentage();
    const displayText = text || `${Math.round(percentage)}%`;

    return (
      <Container variant="default" className={css`${containerStyles} ${responsiveStyles}`}>
        <div
          id={id}
          className={css`
            progress
            ${progressStyles}
            ${className || ''}
          `}
          data-testid={testId}
          role="progressbar"
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-valuenow={ariaValueNow || currentValue}
          aria-valuemax={ariaValueMax || 100}
          aria-valuetext={ariaValueText || displayText}
          aria-live={ariaLive}
          style={{
            height: height,
            width: width
          }}
        >
          {shape === 'circle' && (
            <div className="progress-circle">
              <svg width="100%" height="100%" viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={theme.colors.semantic.success} stopOpacity="1" />
                    <stop offset="100%" stopColor={theme.colors.semantic.success} stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <path
                  className="progress-path"
                  d={this.calculateCirclePath(percentage)}
                  fill="none"
                />
                <path
                  className="progress-path-fill"
                  d={this.calculateCirclePath(percentage)}
                  fill="none"
                  stroke="url(#progress-gradient)"
                />
                {showPercentage && (
                  <text className="progress-text" x="50%" y="50%">
                    {displayText}
                  </text>
                )}
              </svg>
            </div>
          )}

          {shape === 'semicircle' && (
            <div className="progress-circle">
              <svg width="100%" height="100%" viewBox="0 0 120 60">
                <path
                  className="progress-path"
                  d={this.calculateSemicirclePath(percentage)}
                  fill="none"
                />
                <path
                  className="progress-path-fill"
                  d={this.calculateSemicirclePath(percentage)}
                  fill="none"
                />
                {showPercentage && (
                  <text className="progress-text" x="50%" y="50%">
                    {displayText}
                  </text>
                )}
              </svg>
            </div>
          )}

          {shape === 'line' && (
            <div className="progress-line">
              {segments > 1 ? (
                Array.from({ length: segments }, (_, index) => {
                  const segmentValue = (currentValue / segments) * (index + 1);
                  const isFilled = segmentValue > (100 / segments) * index;

                  return (
                    <div
                      key={index}
                      className={`progress-segment ${isFilled ? 'filled' : ''}`}
                      style={{
                        width: `${100 / segments}%`
                      }}
                    />
                  );
                })
              ) : (
                <div className="progress-bar" style={{ width: `${percentage}%` }}>
                  {showText && (
                    <div className="progress-text">
                      {displayText}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </Container>
    );
  }
}

export default Progress;
