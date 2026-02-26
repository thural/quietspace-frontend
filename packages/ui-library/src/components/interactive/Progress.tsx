import { PureComponent, ReactNode } from 'react';
import { css, keyframes } from '@emotion/css';
import { BaseComponentProps } from '../types';
import type { ThemeTokens } from '@quiet-space/core-theming';

interface IProgressProps extends Omit<BaseComponentProps, 'theme'> {
  value?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  striped?: boolean;
  animated?: boolean;
  /** Theme object (required) */
  theme: ThemeTokens;
}

const progressStripes = keyframes`
  0% {
    background-position: 40px 0;
  }
  100% {
    background-position: 0 0;
  }
`;

class Progress extends PureComponent<IProgressProps> {
  /**
   * Calculate percentage value
   */
  private calculatePercentage = (value: number, max: number): number => {
    return max > 0 ? (value / max) * 100 : 0;
  };

  override render(): ReactNode {
    const {
      value = 0,
      max = 100,
      size = 'md',
      color,
      striped = false,
      animated = false,
      className,
      style,
      testId,
      theme
    } = this.props;

    // Theme validation
    if (!theme) {
      throw new Error('Progress component requires a theme prop');
    }

    const percentage = this.calculatePercentage(value, max);
    const themeTyped = theme;

    const sizeMap = {
      sm: { height: themeTyped.spacing.sm, width: themeTyped.spacing.xl },
      md: { height: themeTyped.spacing.md, width: themeTyped.spacing.lg },
      lg: { height: themeTyped.spacing.lg, width: themeTyped.spacing.xl }
    };

    const { height, width } = sizeMap[size] || sizeMap.md;

    const progressContainerStyles = css`
      width: 100%;
      height: ${height};
      background-color: ${themeTyped.colors.border.light};
      border-radius: ${themeTyped.radius.sm};
      overflow: hidden;
    `;

    const progressBarStyles = css`
      height: 100%;
      width: ${Math.min(Math.max(percentage, 0), 100)}%;
      background-color: ${color || themeTyped.colors.brand[500]};
      border-radius: inherit;
      transition: all ${themeTyped.animation.duration.normal} ${themeTyped.animation.easing.ease};
      
      ${striped && css`
        background-image: linear-gradient(45deg, ${themeTyped.colors.brand[500]}, ${themeTyped.colors.brand[600]});
        background-size: ${themeTyped.spacing.sm} ${themeTyped.spacing.sm};
      `}
    `;

    return (
      <div
        className={`${progressContainerStyles} ${className || ''}`}
        data-testid={testId}
      >
        <div className={progressBarStyles} />
      </div>
    );
  }
}

export default Progress;
