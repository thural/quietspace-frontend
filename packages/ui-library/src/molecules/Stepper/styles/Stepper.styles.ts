/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IStepperStyleConfig, StepperVariant, StepperOrientation } from '../interfaces/IStepper';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Stepper component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IStepperStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createStepperStyles = (theme: ThemeTokens, config: IStepperStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { stepSize: string; iconSize: string; fontSize: string; gap: string; padding: string }> = {
    xs: { stepSize: '24px', iconSize: '12px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, padding: '4px 8px' },
    sm: { stepSize: '32px', iconSize: '16px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, padding: '6px 12px' },
    md: { stepSize: '40px', iconSize: '20px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, padding: '8px 16px' },
    lg: { stepSize: '48px', iconSize: '24px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, padding: '12px 20px' },
    xl: { stepSize: '56px', iconSize: '28px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, padding: '16px 24px' }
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
      justify-content: space-between;
    ` : css`
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
    `}
    
    .stepper-list {
      display: flex;
      ${config.orientation === 'horizontal' ? css`
        flex-direction: row;
        align-items: center;
        width: 100%;
      ` : css`
        flex-direction: column;
        align-items: stretch;
        width: 100%;
      `}
    }
    
    .stepper-step {
      display: flex;
      ${config.orientation === 'horizontal' ? css`
        flex-direction: column;
        align-items: center;
        flex: 1;
        position: relative;
      ` : css`
        flex-direction: row;
        align-items: flex-start;
        margin-bottom: ${theme.spacing.lg};
        position: relative;
      `}
      
      ${config.alternativeLabel && config.orientation === 'vertical' ? css`
        flex-direction: column;
        align-items: center;
        text-align: center;
      ` : ''}
    }
    
    .stepper-step-indicator {
      display: flex;
      align-items: center;
      justify-content: center;
      width: ${sizeMap[config.size || 'md'].stepSize};
      height: ${sizeMap[config.size || 'md'].stepSize};
      border-radius: 50%;
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      font-weight: ${theme.typography.fontWeight.semibold};
      cursor: ${config.disabled ? 'not-allowed' : 'pointer'};
      transition: all 0.2s ease;
      position: relative;
      z-index: 2;
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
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
      
      &:hover:not(:disabled) {
        transform: scale(1.05);
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
      
      .stepper-step-icon {
        font-size: ${sizeMap[config.size || 'md'].iconSize};
      }
      
      .stepper-step-number {
        font-size: ${sizeMap[config.size || 'md'].fontSize};
      }
    }
    
    .stepper-step-content {
      ${config.orientation === 'horizontal' ? css`
        margin-top: ${theme.spacing.sm};
        text-align: center;
        flex: 1;
      ` : css`
        margin-left: ${theme.spacing.md};
        flex: 1;
      `}
      
      ${config.alternativeLabel && config.orientation === 'vertical' ? css`
        margin-left: 0;
        margin-top: ${theme.spacing.sm};
        text-align: center;
      ` : ''}
    }
    
    .stepper-step-title {
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
      line-height: 1.4;
    }
    
    .stepper-step-description {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      line-height: 1.4;
      margin: 0;
    }
    
    .stepper-step-error {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.semantic.error};
      margin-top: ${theme.spacing.xs};
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
    }
    
    .stepper-progress {
      ${config.orientation === 'horizontal' ? css`
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 2px;
        background: ${theme.colors.border.light};
        transform: translateY(-50%);
        z-index: 1;
      ` : css`
        position: absolute;
        top: ${sizeMap[config.size || 'md'].stepSize / 2}px;
        left: ${sizeMap[config.size || 'md'].stepSize / 2}px;
        bottom: 0;
        width: 2px;
        background: ${theme.colors.border.light};
        transform: translateX(-50%);
        z-index: 1;
      `}
    }
    
    .stepper-progress-bar {
      ${config.orientation === 'horizontal' ? css`
        height: 100%;
        background: ${theme.colors.semantic.success};
        transition: width 0.3s ease;
      ` : css`
        width: 100%;
        background: ${theme.colors.semantic.success};
        transition: height 0.3s ease;
      `}
    }
    
    .stepper-step-optional {
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      font-style: italic;
      margin-left: ${theme.spacing.xs};
    }
  `;
};

/**
 * Creates responsive styles for Stepper
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .stepper-step {
      ${css`
        flex-direction: column;
        align-items: center;
        text-align: center;
      `}
    }
    
    .stepper-step-content {
      margin-left: 0 !important;
      margin-top: ${theme.spacing.sm} !important;
      text-align: center !important;
    }
    
    .stepper-step-indicator {
      width: 32px;
      height: 32px;
      font-size: 14px;
    }
    
    .stepper-step-title {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .stepper-step-description {
      font-size: ${theme.typography.fontSize.xs};
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .stepper-step-indicator {
      width: 28px;
      height: 28px;
      font-size: 12px;
    }
    
    .stepper-step-title {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .stepper-step-description {
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;

/**
 * Creates animation keyframes for stepper
 * @returns {string} CSS string for animations
 */
export const createStepperAnimations = (): string => css`
  @keyframes stepper-step-in {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes stepper-step-progress {
    from {
      width: 0;
    }
    to {
      width: 100%;
    }
  }
  
  @keyframes stepper-step-complete {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
    100% {
      transform: scale(1);
    }
  }
  
  @keyframes stepper-step-error {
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
