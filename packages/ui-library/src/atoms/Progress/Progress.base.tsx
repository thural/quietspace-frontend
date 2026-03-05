/**
 * Base Progress Component
 * 
 * Revolutionary atomic component with single responsibility for progress display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseProgressProps } from './interfaces/IProgress.base';

/**
 * Base Progress Component - Single Responsibility: Progress Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseProgress extends PureComponentBase<IBaseProgressProps> {
  static displayName = 'BaseProgress';

  /**
   * Render line progress
   */
  private renderLineProgress = (): ReactNode => {
    const { 
      percent = 0, 
      strokeWidth = 8, 
      trailColor, 
      strokeColor, 
      showInfo = true, 
      showPercent = true,
      format,
      status = 'normal',
      shape = 'round',
      striped = false,
      stripedAnimated = false,
      indeterminate = false,
      successIcon,
      errorIcon,
      activeIcon,
      width,
      height,
      variant = 'default',
      size = 'md'
    } = this.props;

    const progressClasses = [
      'progress-line',
      `progress-line-${variant}`,
      `progress-line-${size}`,
      `progress-line-${status}`,
      `progress-line-${shape}`,
      striped && 'progress-striped',
      stripedAnimated && 'progress-striped-animated',
      indeterminate && 'progress-indeterminate'
    ].filter(Boolean).join(' ');

    const progressStyle: React.CSSProperties = {
      width: width || '100%',
      height: height || strokeWidth,
      backgroundColor: trailColor,
    };

    const fillStyle: React.CSSProperties = {
      width: indeterminate ? '100%' : `${percent}%`,
      backgroundColor: Array.isArray(strokeColor) ? strokeColor[0] : strokeColor,
    };

    const renderProgressInfo = () => {
      if (!showInfo) return null;

      let infoContent: ReactNode = null;

      if (format) {
        infoContent = format(percent);
      } else if (showPercent) {
        infoContent = `${percent}%`;
      } else {
        infoContent = percent;
      }

      // Add status icons
      if (status === 'success' && successIcon) {
        infoContent = (
          <span className="progress-info">
            {infoContent}
            {successIcon}
          </span>
        );
      } else if (status === 'exception' && errorIcon) {
        infoContent = (
          <span className="progress-info">
            {infoContent}
            {errorIcon}
          </span>
        );
      } else if (status === 'active' && activeIcon) {
        infoContent = (
          <span className="progress-info">
            {infoContent}
            {activeIcon}
          </span>
        );
      }

      return <div className="progress-info">{infoContent}</div>;
    };

    return (
      <div className={progressClasses}>
        <div className="progress-outer" style={progressStyle}>
          <div className="progress-inner" style={fillStyle} />
        </div>
        {renderProgressInfo()}
      </div>
    );
  };

  /**
   * Render circular progress
   */
  private renderCircularProgress = (): ReactNode => {
    const { 
      percent = 0, 
      strokeWidth = 6, 
      trailColor, 
      strokeColor, 
      showInfo = true, 
      showPercent = true,
      format,
      status = 'normal',
      successIcon,
      errorIcon,
      activeIcon,
      width,
      height,
      variant = 'default',
      size = 'md',
      type = 'circle'
    } = this.props;

    const progressClasses = [
      'progress-circle',
      `progress-circle-${variant}`,
      `progress-circle-${size}`,
      `progress-circle-${status}`,
      `progress-circle-${type}`
    ].filter(Boolean).join(' ');

    const containerSize = Math.min(
      parseInt(width?.toString() || '120'),
      parseInt(height?.toString() || '120')
    );

    const radius = (containerSize - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    const svgStyle: React.CSSProperties = {
      width: containerSize,
      height: containerSize,
    };

    const circleStyle: React.CSSProperties = {
      stroke: trailColor,
      strokeWidth,
    };

    const progressCircleStyle: React.CSSProperties = {
      stroke: Array.isArray(strokeColor) ? strokeColor[0] : strokeColor,
      strokeWidth,
      strokeDasharray: circumference,
      strokeDashoffset: offset,
      transform: 'rotate(-90deg)',
      transformOrigin: '50% 50%',
    };

    const renderProgressInfo = () => {
      if (!showInfo) return null;

      let infoContent: ReactNode = null;

      if (format) {
        infoContent = format(percent);
      } else if (showPercent) {
        infoContent = `${percent}%`;
      } else {
        infoContent = percent;
      }

      // Add status icons
      if (status === 'success' && successIcon) {
        infoContent = (
          <div className="progress-info">
            {infoContent}
            <div className="progress-icon">{successIcon}</div>
          </div>
        );
      } else if (status === 'exception' && errorIcon) {
        infoContent = (
          <div className="progress-info">
            {infoContent}
            <div className="progress-icon">{errorIcon}</div>
          </div>
        );
      } else if (status === 'active' && activeIcon) {
        infoContent = (
          <div className="progress-info">
            {infoContent}
            <div className="progress-icon">{activeIcon}</div>
          </div>
        );
      }

      return <div className="progress-info">{infoContent}</div>;
    };

    return (
      <div className={progressClasses}>
        <svg className="progress-svg" style={svgStyle} viewBox={`0 0 ${containerSize} ${containerSize}`}>
          <circle
            className="progress-background"
            cx={containerSize / 2}
            cy={containerSize / 2}
            r={radius}
            fill="none"
            style={circleStyle}
          />
          <circle
            className="progress-circle"
            cx={containerSize / 2}
            cy={containerSize / 2}
            r={radius}
            fill="none"
            style={progressCircleStyle}
          />
        </svg>
        {renderProgressInfo()}
      </div>
    );
  };

  /**
   * Render steps progress
   */
  private renderStepsProgress = (): ReactNode => {
    const { 
      percent = 0, 
      steps = 5, 
      currentStep = 0,
      showStepIndicators = true,
      showStepLabels = false,
      stepLabels = [],
      gap = 8,
      gapPosition = 'bottom',
      variant = 'default',
      size = 'md',
      direction = 'horizontal'
    } = this.props;

    const progressClasses = [
      'progress-steps',
      `progress-steps-${variant}`,
      `progress-steps-${size}`,
      `progress-steps-${direction}`
    ].filter(Boolean).join(' ');

    const stepSize = 100 / steps;
    const currentStepIndex = Math.floor(percent / stepSize);

    const renderStep = (stepIndex: number) => {
      const isActive = stepIndex <= currentStepIndex;
      const isCurrent = stepIndex === currentStepIndex;
      const stepClasses = [
        'progress-step',
        isActive && 'progress-step-active',
        isCurrent && 'progress-step-current'
      ].filter(Boolean).join(' ');

      return (
        <div key={stepIndex} className={stepClasses}>
          {showStepIndicators && <div className="progress-step-indicator" />}
          {showStepLabels && (
            <div className="progress-step-label">
              {stepLabels[stepIndex] || stepIndex + 1}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className={progressClasses}>
        <div className="progress-steps-container">
          {Array.from({ length: steps }, (_, index) => renderStep(index))}
        </div>
      </div>
    );
  };

  /**
   * Render progress content based on type
   */
  private renderProgressContent = (): ReactNode => {
    const { type = 'line' } = this.props;

    switch (type) {
      case 'line':
        return this.renderLineProgress();
      case 'circle':
      case 'dashboard':
      case 'semicircle':
        return this.renderCircularProgress();
      case 'steps':
        return this.renderStepsProgress();
      default:
        return this.renderLineProgress();
    }
  };

  /**
   * Render base progress content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      type = 'line',
      size = 'md',
      variant = 'default',
      status = 'normal',
      direction = 'horizontal',
      align = 'start',
      reverse = false,
      className,
      testId,
      style,
      label,
      showLabel = false,
      description,
      showDescription = false
    } = this.props;

    // Build progress classes based on props
    const progressClasses = [
      'progress',
      `progress-${type}`,
      `progress-${size}`,
      `progress-${variant}`,
      `progress-${status}`,
      `progress-${direction}`,
      `progress-align-${align}`,
      reverse && 'progress-reverse',
      className
    ].filter(Boolean).join(' ');

    // Progress container styles
    const containerStyle: React.CSSProperties = {
      ...style,
    };

    return (
      <div 
        data-testid={testId || 'base-progress'} 
        className={progressClasses}
        style={containerStyle}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={this.props.percent || 0}
        {...this.getAriaProps()}
      >
        {showLabel && label && (
          <div className="progress-label">
            {label}
          </div>
        )}
        <div className="progress-content">
          {this.renderProgressContent()}
        </div>
        {showDescription && description && (
          <div className="progress-description">
            {description}
          </div>
        )}
      </div>
    );
  }
}

export default BaseProgress;
