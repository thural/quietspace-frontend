/**
 * Overlay Atom - Backdrop overlay component
 * 
 * Basic overlay component that provides a backdrop for modals,
 * dialogs, and other overlay content. Can be used independently
 * or as part of larger molecules and organisms.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Overlay blur options
 */
export type OverlayBlur = false | 'sm' | 'md' | 'lg';

/**
 * Overlay props interface
 */
export interface IOverlayProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Whether overlay is visible */
  visible?: boolean;

  /** Overlay background color */
  backgroundColor?: string;

  /** Backdrop blur effect */
  blur?: OverlayBlur;

  /** Z-index value */
  zIndex?: number;

  /** Click handler */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Overlay Component - Pure atom for backdrop overlays
 */
class Overlay extends PureComponent<IOverlayProps> {
  /**
   * Handle overlay click
   */
  private handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (this.props.onClick) {
      this.props.onClick(event);
    }
  };

  /**
   * Create overlay styles
   */
  private createOverlayStyles = (): string => {
    const {
      visible = true,
      backgroundColor,
      blur = false,
      zIndex = 1000,
      className = ''
    } = this.props;

    const { theme } = this.props;

    return css`
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: ${backgroundColor || 'rgba(0, 0, 0, 0.5)'};
      opacity: ${visible ? 1 : 0};
      visibility: ${visible ? 'visible' : 'hidden'};
      z-index: ${zIndex};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      ${blur && css`
        backdrop-filter: blur(${blur === 'sm' ? '4px' : blur === 'md' ? '8px' : '12px'});
        -webkit-backdrop-filter: blur(${blur === 'sm' ? '4px' : blur === 'md' ? '8px' : '12px'});
      `}

      &:hover {
        cursor: pointer;
      }

      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        ${blur && css`
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        `}
      }

      /* High contrast mode support */
      @media (prefers-contrast: high) {
        background-color: ${backgroundColor || theme.colors.neutral[900]};
      }
    `;
  };

  public override render(): ReactNode {
    const { className = '', testId } = this.props;

    return (
      <div
        className={cx('overlay', this.createOverlayStyles(), className)}
        data-testid={testId}
        onClick={this.handleClick}
        role="presentation"
        aria-hidden="true"
      />
    );
  }
}

/**
 * Forward ref wrapper for Overlay
 */
const OverlayWithRef = forwardRef<HTMLDivElement, IOverlayProps>(
  (props, ref) => {
    return <Overlay {...props} ref={ref as any} />;
  }
);

OverlayWithRef.displayName = 'Overlay';

export default OverlayWithRef;
