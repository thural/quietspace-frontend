/**
 * Base Loader Component
 * 
 * Revolutionary atomic component with single responsibility for loader display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseLoaderProps } from './interfaces/ILoader.base';

/**
 * Base Loader Component - Single Responsibility: Loader Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseLoader extends PureComponentBase<IBaseLoaderProps> {
  static displayName = 'BaseLoader';

  /**
   * Render spinner loader
   */
  private renderSpinner = (): ReactNode => {
    const { loaderSize = 'md', loaderVariant = 'default', speed = 'normal', strokeWidth = 2 } = this.props;

    const spinnerClasses = [
      'loader-spinner',
      `loader-spinner-${loaderSize}`,
      `loader-spinner-${loaderVariant}`,
      `loader-spinner-${speed}`
    ].filter(Boolean).join(' ');

    return (
      <div className={spinnerClasses}>
        <svg 
          className="spinner-svg" 
          viewBox="0 0 50 50"
          style={{ strokeWidth }}
        >
          <circle
            className="spinner-circle"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth={strokeWidth}
          />
        </svg>
      </div>
    );
  };

  /**
   * Render dots loader
   */
  private renderDots = (): ReactNode => {
    const { loaderSize = 'md', loaderVariant = 'default', speed = 'normal' } = this.props;

    const dotsClasses = [
      'loader-dots',
      `loader-dots-${loaderSize}`,
      `loader-dots-${loaderVariant}`,
      `loader-dots-${speed}`
    ].filter(Boolean).join(' ');

    return (
      <div className={dotsClasses}>
        <div className="dot dot-1" />
        <div className="dot dot-2" />
        <div className="dot dot-3" />
      </div>
    );
  };

  /**
   * Render bars loader
   */
  private renderBars = (): ReactNode => {
    const { loaderSize = 'md', loaderVariant = 'default', speed = 'normal' } = this.props;

    const barsClasses = [
      'loader-bars',
      `loader-bars-${loaderSize}`,
      `loader-bars-${loaderVariant}`,
      `loader-bars-${speed}`
    ].filter(Boolean).join(' ');

    return (
      <div className={barsClasses}>
        <div className="bar bar-1" />
        <div className="bar bar-2" />
        <div className="bar bar-3" />
        <div className="bar bar-4" />
        <div className="bar bar-5" />
      </div>
    );
  };

  /**
   * Render pulse loader
   */
  private renderPulse = (): ReactNode => {
    const { loaderSize = 'md', loaderVariant = 'default', speed = 'normal' } = this.props;

    const pulseClasses = [
      'loader-pulse',
      `loader-pulse-${loaderSize}`,
      `loader-pulse-${loaderVariant}`,
      `loader-pulse-${speed}`
    ].filter(Boolean).join(' ');

    return (
      <div className={pulseClasses}>
        <div className="pulse-circle" />
      </div>
    );
  };

  /**
   * Render wave loader
   */
  private renderWave = (): ReactNode => {
    const { loaderSize = 'md', loaderVariant = 'default', speed = 'normal' } = this.props;

    const waveClasses = [
      'loader-wave',
      `loader-wave-${loaderSize}`,
      `loader-wave-${loaderVariant}`,
      `loader-wave-${speed}`
    ].filter(Boolean).join(' ');

    return (
      <div className={waveClasses}>
        <div className="wave-bar wave-1" />
        <div className="wave-bar wave-2" />
        <div className="wave-bar wave-3" />
        <div className="wave-bar wave-4" />
        <div className="wave-bar wave-5" />
      </div>
    );
  };

  /**
   * Render progress loader
   */
  private renderProgress = (): ReactNode => {
    const { 
      percent = 0, 
      loaderSize = 'md', 
      loaderVariant = 'default', 
      strokeWidth = 2,
      showProgress = false,
      showPercentage = false
    } = this.props;

    const progressClasses = [
      'loader-progress',
      `loader-progress-${loaderSize}`,
      `loader-progress-${loaderVariant}`
    ].filter(Boolean).join(' ');

    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    return (
      <div className={progressClasses}>
        <svg className="progress-svg" viewBox="0 0 50 50">
          <circle
            className="progress-background"
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
          />
          <circle
            className="progress-circle"
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        {(showProgress || showPercentage) && (
          <div className="progress-text">
            {showPercentage ? `${percent}%` : `${percent}`}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render loader content based on type
   */
  private renderLoaderContent = (): ReactNode => {
    const { loaderType = 'spinner', percent } = this.props;

    switch (loaderType) {
      case 'spinner':
        return this.renderSpinner();
      case 'dots':
        return this.renderDots();
      case 'bars':
        return this.renderBars();
      case 'pulse':
        return this.renderPulse();
      case 'wave':
        return this.renderWave();
      case 'progress':
        return this.renderProgress();
      default:
        return this.renderSpinner();
    }
  };

  /**
   * Render loader tip
   */
  private renderTip = (): ReactNode => {
    const { tip } = this.props;

    if (!tip) return null;

    return (
      <div className="loader-tip">
        {tip}
      </div>
    );
  };

  /**
   * Render loader indicator
   */
  private renderIndicator = (): ReactNode => {
    const { indicator } = this.props;

    if (!indicator) return null;

    return (
      <div className="loader-indicator">
        {indicator}
      </div>
    );
  };

  /**
   * Render loader content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      loading = true,
      loaderType = 'spinner',
      loaderSize = 'md',
      loaderVariant = 'default',
      speed = 'normal',
      spinning = true,
      fullscreen = false,
      inline = false,
      background = false,
      backgroundColor,
      color,
      className,
      testId,
      style
    } = this.props;

    // Build loader classes based on props
    const loaderClasses = [
      'loader',
      `loader-${loaderType}`,
      `loader-${loaderSize}`,
      `loader-${loaderVariant}`,
      `loader-${speed}`,
      spinning && 'loader-spinning',
      fullscreen && 'loader-fullscreen',
      inline && 'loader-inline',
      background && 'loader-background',
      !loading && 'loader-hidden',
      className
    ].filter(Boolean).join(' ');

    // Loader container styles
    const containerStyle: React.CSSProperties = {
      ...style,
      ...(backgroundColor && { backgroundColor }),
      ...(color && { color })
    };

    if (!loading) {
      return null;
    }

    return (
      <div 
        data-testid={testId || 'base-loader'} 
        className={loaderClasses}
        style={containerStyle}
        role="status"
        aria-label="Loading"
        {...this.getAriaProps()}
      >
        <div className="loader-content">
          {this.renderLoaderContent()}
          {this.renderTip()}
          {this.renderIndicator()}
        </div>
      </div>
    );
  }
}

export default BaseLoader;
