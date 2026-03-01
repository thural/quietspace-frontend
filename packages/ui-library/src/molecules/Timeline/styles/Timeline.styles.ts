/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITimelineStyleConfig, TimelineVariant, TimelineOrientation, TimelineAlignment } from '../interfaces/ITimeline';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Timeline component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITimelineStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTimelineStyles = (theme: ThemeTokens, config: ITimelineStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { dotSize: string; lineWidth: string; fontSize: string; gap: string; padding: string }> = {
    xs: { dotSize: '8px', lineWidth: '2px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, padding: '4px 8px' },
    sm: { dotSize: '12px', lineWidth: '2px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, padding: '6px 12px' },
    md: { dotSize: '16px', lineWidth: '3px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, padding: '8px 16px' },
    lg: { dotSize: '20px', lineWidth: '3px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, padding: '12px 20px' },
    xl: { dotSize: '24px', lineWidth: '4px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, padding: '16px 24px' }
  };

  const variantColors = {
    default: {
      pending: {
        background: theme.colors.background.primary,
        color: theme.colors.text.secondary,
        border: theme.colors.border.medium
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[500]
      },
      completed: {
        background: theme.colors.semantic.success,
        color: theme.colors.text.inverse,
        border: theme.colors.semantic.success
      },
      error: {
        background: theme.colors.semantic.error,
        color: theme.colors.text.inverse,
        border: theme.colors.semantic.error
      }
    },
    primary: {
      pending: {
        background: theme.colors.background.primary,
        color: theme.colors.brand[500],
        border: theme.colors.brand[300]
      },
      active: {
        background: theme.colors.brand[600],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[600]
      },
      completed: {
        background: theme.colors.semantic.success,
        color: theme.colors.text.inverse,
        border: theme.colors.semantic.success
      },
      error: {
        background: theme.colors.semantic.error,
        color: theme.colors.text.inverse,
        border: theme.colors.semantic.error
      }
    },
    secondary: {
      pending: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.secondary,
        border: theme.colors.border.light
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[500]
      },
      completed: {
        background: theme.colors.semantic.success,
        color: theme.colors.text.inverse,
        border: theme.colors.semantic.success
      },
      error: {
        background: theme.colors.semantic.error,
        color: theme.colors.text.inverse,
        border: theme.colors.semantic.error
      }
    },
    outline: {
      pending: {
        background: 'transparent',
        color: theme.colors.text.secondary,
        border: theme.colors.border.medium
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[500]
      },
      completed: {
        background: 'transparent',
        color: theme.colors.semantic.success,
        border: theme.colors.semantic.success
      },
      error: {
        background: 'transparent',
        color: theme.colors.semantic.error,
        border: theme.colors.semantic.error
      }
    },
    ghost: {
      pending: {
        background: 'transparent',
        color: theme.colors.text.secondary,
        border: 'transparent'
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: 'transparent'
      },
      completed: {
        background: 'transparent',
        color: theme.colors.semantic.success,
        border: 'transparent'
      },
      error: {
        background: 'transparent',
        color: theme.colors.semantic.error,
        border: 'transparent'
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: flex;
    ${config.orientation === 'horizontal' ? css`
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      overflow-x: auto;
      padding: ${theme.spacing.md} 0;
    ` : css`
      flex-direction: column;
      align-items: ${config.alignment === 'center' ? 'center' : config.alignment === 'right' ? 'flex-end' : 'flex-start'};
      justify-content: flex-start;
      padding: ${theme.spacing.md} 0;
    `}
    
    .timeline-list {
      display: flex;
      ${config.orientation === 'horizontal' ? css`
        flex-direction: row;
        align-items: center;
        gap: ${theme.spacing.lg};
        min-width: max-content;
      ` : css`
        flex-direction: column;
        align-items: ${config.alignment === 'center' ? 'center' : config.alignment === 'right' ? 'flex-end' : 'flex-start'};
        gap: ${theme.spacing.lg};
        width: 100%;
      `}
    }
    
    .timeline-item {
      display: flex;
      ${config.orientation === 'horizontal' ? css`
        flex-direction: column;
        align-items: center;
        position: relative;
        flex-shrink: 0;
        
        ${config.alternate && css`
          &:nth-child(even) {
            align-items: flex-end;
          }
        `}
      ` : css`
        flex-direction: ${config.alignment === 'center' ? 'column' : 'row'};
        align-items: ${config.alignment === 'center' ? 'center' : config.alignment === 'right' ? 'flex-end' : 'flex-start'};
        width: 100%;
        position: relative;
      `}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
    }
    
    .timeline-item-dot {
      display: flex;
      align-items: center;
      justify-content: center;
      width: ${sizeMap[config.size || 'md'].dotSize};
      height: ${sizeMap[config.size || 'md'].dotSize};
      border-radius: 50%;
      font-size: ${sizeMap[config.size || 'md'].dotSize};
      font-weight: ${theme.typography.fontWeight.semibold};
      cursor: ${config.disabled ? 'not-allowed' : 'pointer'};
      transition: all 0.2s ease;
      position: relative;
      z-index: 2;
      flex-shrink: 0;
      
      ${config.orientation === 'vertical' && config.alignment !== 'center' && css`
        margin-${config.alignment === 'right' ? 'left' : 'right'}: ${theme.spacing.md};
      `}
      
      &.status-pending {
        background: ${colors.pending.background};
        color: ${colors.pending.color};
        border: 2px solid ${colors.pending.border};
      }
      
      &.status-active {
        background: ${colors.active.background};
        color: ${colors.active.color};
        border: 2px solid ${colors.active.border};
        box-shadow: 0 0 0 4px ${theme.colors.brand[100]};
      }
      
      &.status-completed {
        background: ${colors.completed.background};
        color: ${colors.completed.color};
        border: 2px solid ${colors.completed.border};
      }
      
      &.status-error {
        background: ${colors.error.background};
        color: ${colors.error.color};
        border: 2px solid ${colors.error.border};
      }
      
      &.highlighted {
        transform: scale(1.1);
      }
      
      &:hover:not(:disabled) {
        transform: scale(1.05);
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
      
      .timeline-item-icon {
        font-size: ${sizeMap[config.size || 'md'].dotSize};
      }
    }
    
    .timeline-item-content {
      ${config.orientation === 'horizontal' ? css`
        margin-top: ${theme.spacing.sm};
        text-align: center;
        max-width: 200px;
      ` : css`
        ${config.alignment === 'center' ? css`
          margin-top: ${theme.spacing.sm};
          text-align: center;
        ` : css`
          margin-${config.alignment === 'right' ? 'right' : 'left'}: ${theme.spacing.md};
          text-align: ${config.alignment === 'right' ? 'right' : 'left'};
        `}
        flex: 1;
      `}
    }
    
    .timeline-item-title {
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
      line-height: 1.4;
    }
    
    .timeline-item-description {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      line-height: 1.4;
      margin: 0;
    }
    
    .timeline-item-timestamp {
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      margin-top: ${theme.spacing.xs};
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
    }
    
    .timeline-line {
      ${config.orientation === 'horizontal' ? css`
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: ${sizeMap[config.size || 'md'].lineWidth};
        background: ${theme.colors.border.light};
        transform: translateY(-50%);
        z-index: 1;
      ` : css`
        position: absolute;
        top: ${sizeMap[config.size || 'md'].dotSize / 2}px;
        ${config.alignment === 'center' ? css`
          left: 50%;
          transform: translateX(-50%);
        ` : css`
          ${config.alignment === 'right' ? 'right' : 'left'}: ${sizeMap[config.size || 'md'].dotSize / 2}px;
        `}
        width: ${sizeMap[config.size || 'md'].lineWidth};
        height: 100%;
        background: ${theme.colors.border.light};
        z-index: 1;
      `}
    }
    
    .timeline-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .timeline-empty {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
    }
  `;
};

/**
 * Creates responsive styles for Timeline
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .timeline-item {
      ${css`
        flex-direction: column;
        align-items: center;
        text-align: center;
      `}
    }
    
    .timeline-item-content {
      margin-left: 0 !important;
      margin-right: 0 !important;
      margin-top: ${theme.spacing.sm} !important;
      text-align: center !important;
    }
    
    .timeline-item-dot {
      margin-left: 0 !important;
      margin-right: 0 !important;
    }
    
    .timeline-line {
      ${css`
        left: 50% !important;
        transform: translateX(-50%) !important;
      `}
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .timeline-item-dot {
      width: 12px;
      height: 12px;
      font-size: 12px;
    }
    
    .timeline-item-title {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .timeline-item-description {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .timeline-item-timestamp {
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;

/**
 * Creates animation keyframes for timeline
 * @returns {string} CSS string for animations
 */
export const createTimelineAnimations = (): string => css`
  @keyframes timeline-item-in {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes timeline-item-highlight {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
  }
  
  @keyframes timeline-item-complete {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.3);
    }
    100% {
      transform: scale(1);
    }
  }
  
  @keyframes timeline-item-error {
    0%, 100% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(-4px);
    }
    75% {
      transform: translateX(4px);
    }
  }
`;
