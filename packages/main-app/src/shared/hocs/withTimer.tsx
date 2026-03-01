/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

/**
 * Base data structure for timer state.
 */
interface TimerBaseData {
  hasTimeOut: boolean;
}

/**
 * Extended data structure for timer with detailed time breakdown.
 */
export interface TimerData extends TimerBaseData {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Props interface for withTimer HOC
 */
export interface IWithTimerProps {
  /** Current timer data */
  timeLeft: TimerData;

  /** Function to reset the timer */
  resetTimer: () => void;
}

/**
 * Higher-Order Component that provides timer functionality
 * 
 * Replaces the useTimer hook with a class-based HOC following
 * enterprise Java OOP patterns and @emotion/css styling standards.
 * 
 * @param WrappedComponent - The component to wrap with timer functionality
 * @returns - Enhanced component with timer props injected
 */
export function withTimer<P extends object>(
  WrappedComponent: React.ComponentType<P & IWithTimerProps>
) {
  return class WithTimer extends PureComponent<P, {}> {
    private period: number = 60000; // Default period: 1 minute
    private expireDate: number = 0;
    private timer: NodeJS.Timeout | null = null;
    private timeLeft: TimerData = { hasTimeOut: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    private hasReset = false;

    constructor(props: P) {
      super(props);
      this.resetTimer = this.resetTimer.bind(this);
    }

    public override componentDidMount(): void {
      // Set initial timer state
      this.updateTimer();
    }

    public override componentDidUpdate(): void {
      // Update timer if period changes (if period is passed as prop)
      // Note: period prop would need to be passed via props to update dynamically
      // For now, we'll skip dynamic period updates
    }

    public override componentWillUnmount(): void {
      // Cleanup timer
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }

    /**
     * Calculate time left until expiration
     */
    private calculateTimeLeft = (): TimerData => {
      const difference = this.expireDate - +new Date();

      if (difference > 0) {
        return {
          hasTimeOut: false,
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }

      return { hasTimeOut: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    /**
     * Update timer state
     */
    private updateTimer = (): void => {
      this.expireDate = this.processExpireDate(this.period);
      this.timeLeft = this.calculateTimeLeft();
      this.forceUpdate();
    };

    /**
     * Process expiration date based on interval
     */
    private processExpireDate = (interval: number): number => {
      return interval + +new Date();
    };

    /**
     * Reset timer state
     */
    private resetTimer = (): void => {
      this.hasReset = !this.hasReset;
      this.updateTimer();
    };

    /**
     * Get timer utilities to inject into wrapped component
     */
    private getTimerUtilities(): IWithTimerProps {
      return {
        timeLeft: this.timeLeft,
        resetTimer: this.resetTimer
      };
    }

    /**
     * Create styles for the HOC wrapper
     */
    private getWrapperStyles = (): string => {
      return css`
        display: contents;
        /* HOC wrapper should be transparent */
      `;
    };

    public override render(): ReactNode {
      const timerUtilities = this.getTimerUtilities();

      return (
        <div className={this.getWrapperStyles()}>
          <WrappedComponent
            {...this.props}
            {...timerUtilities}
          />
        </div>
      );
    }
  };
}

/**
 * Timer Provider Component (Class-based)
 * 
 * Replaces the functional timer with a class-based component
 * following enterprise patterns.
 */
export class TimerProvider extends PureComponent<{
  children: ReactNode;
  period: number
}, {}> {
  private expireDate: number;
  private timer: NodeJS.Timeout | null = null;
  private timeLeft: TimerData;

  constructor(props: {
    children: ReactNode;
    period: number
  }) {
    super(props);
    this.resetTimer = this.resetTimer.bind(this);
  }

  public override componentDidMount(): void {
    // Initialize timer
    this.updateTimer();
  }

  public override componentDidUpdate(prevProps: {
    children: ReactNode;
    period: number
  }): void {
    // Update timer if period changes
    if (prevProps.period !== this.props.period) {
      this.updateTimer();
    }
  }

  public override componentWillUnmount(): void {
    // Cleanup timer
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  /**
   * Calculate time left until expiration
   */
  private calculateTimeLeft = (): TimerData => {
    const difference = this.expireDate - +new Date();

    if (difference > 0) {
      return {
        hasTimeOut: false,
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return { hasTimeOut: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  /**
   * Update timer state
   */
  private updateTimer = (): void => {
    this.expireDate = this.processExpireDate(this.props.period);
    this.timeLeft = this.calculateTimeLeft();
    this.forceUpdate();
  };

  /**
   * Process expiration date based on interval
   */
  private processExpireDate = (interval: number): number => {
    return interval + +new Date();
  };

  /**
   * Reset timer state
   */
  private resetTimer = (): void => {
    this.updateTimer();
  };

  /**
   * Create styles for the provider
   */
  private getProviderStyles = (): string => {
    return css`
      display: contents;
      /* Provider wrapper should be transparent */
    `;
  };

  public override render(): ReactNode {
    const { children } = this.props;
    const timerProps = {
      timeLeft: this.timeLeft,
      resetTimer: this.resetTimer
    };

    return (
      <div className={this.getProviderStyles()}>
        {children}
      </div>
    );
  }
}

export default withTimer;
