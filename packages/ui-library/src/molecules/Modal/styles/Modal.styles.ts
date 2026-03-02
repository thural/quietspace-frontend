/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IModalStyleConfig, ModalSize, ModalVariant, ModalPosition, ModalAnimationState } from '../interfaces/IModal';

/**
 * Creates base styles for Modal component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IModalStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createModalStyles = (theme: ThemeTokens, config: IModalStyleConfig = {}): string => {
  const sizeMap: Record<ModalSize, string> = {
    xs: '320px',
    sm: '480px',
    md: '640px',
    lg: '800px',
    xl: '1024px',
    full: '100%'
  };

  const paddingMap: Record<string, string> = {
    none: '0',
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };

  const radiusMap: Record<string, string> = {
    none: '0',
    sm: theme.radius.sm,
    md: theme.radius.md,
    lg: theme.radius.lg,
    xl: theme.radius.xl,
    full: theme.radius.full
  };

  const variantStyles = {
    default: css`
      background: ${theme.colors.background.primary};
      border-radius: ${radiusMap[config.radius || 'md']};
      box-shadow: ${theme.shadows.xl};
    `,
    centered: css`
      background: ${theme.colors.background.primary};
      border-radius: ${radiusMap[config.radius || 'md']};
      box-shadow: ${theme.shadows.xl};
      display: flex;
      align-items: center;
      justify-content: center;
    `,
    edge: css`
      background: ${theme.colors.background.primary};
      border-radius: 0;
      box-shadow: ${theme.shadows.xl};
    `,
    fullscreen: css`
      background: ${theme.colors.background.primary};
      border-radius: 0;
      box-shadow: none;
    `
  };

  return css`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: ${config.isOpen ? 1 : 0};
    visibility: ${config.isOpen ? 'visible' : 'hidden'};
    transition: all 0.3s ease;
    
    ${config.animated ? css`
      &.modal-enter {
        opacity: 0;
        transform: scale(0.9);
      }
      
      &.modal-enter-active {
        opacity: 1;
        transform: scale(1);
      }
      
      &.modal-exit {
        opacity: 1;
        transform: scale(1);
      }
      
      &.modal-exit-active {
        opacity: 0;
        transform: scale(0.9);
      }
    ` : ''}
    
    .modal-backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(4px);
      transition: all 0.3s ease;
    }
    
    .modal-content {
      position: relative;
      width: ${sizeMap[config.size || 'md']};
      max-width: 90vw;
      max-height: 90vh;
      background: ${theme.colors.background.primary};
      border-radius: ${radiusMap[config.radius || 'md']};
      padding: ${paddingMap[config.padding || 'md']};
      overflow: hidden;
      
      ${variantStyles[config.variant || 'default']}
      
      ${config.scrollable ? css`
        overflow-y: auto;
        max-height: 80vh;
      ` : ''}
      
      ${config.centered ? css`
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      ` : ''}
    }
    
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${theme.spacing.lg} ${theme.spacing.md};
      border-bottom: 1px solid ${theme.colors.border.light};
      
      .modal-title {
        font-size: ${theme.typography.fontSize.xl};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
        margin: 0;
        flex: 1;
      }
      
      .modal-close {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border: none;
        background: transparent;
        color: ${theme.colors.text.secondary};
        cursor: pointer;
        border-radius: ${theme.radius.md};
        transition: all 0.2s ease;
        
        &:hover {
          background: ${theme.colors.background.secondary};
          color: ${theme.colors.text.primary};
        }
        
        &:focus {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 2px;
        }
      }
    }
    
    .modal-body {
      padding: ${theme.spacing.md};
      overflow-y: auto;
      flex: 1;
      
      ${!config.scrollable ? css`
        overflow: hidden;
      ` : ''}
    }
    
    .modal-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      border-top: 1px solid ${theme.colors.border.light};
      background: ${theme.colors.background.secondary};
    }
  `;
};

/**
 * Creates styles for modal backdrop
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} opacity - Backdrop opacity
 * @param {boolean} blur - Backdrop blur
 * @returns {string} CSS string for styling
 */
export const createBackdropStyles = (theme: ThemeTokens, opacity: number = 0.5, blur: boolean = false): string => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, ${opacity});
  ${blur ? css`backdrop-filter: blur(4px);` : ''}
  z-index: 1000;
`;

/**
 * Creates responsive styles for Modal
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .modal-content {
      width: 95vw;
      max-width: 95vw;
      margin: ${theme.spacing.sm};
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .modal-content {
      width: 98vw;
      max-width: 98vw;
      margin: ${theme.spacing.xs};
      
      .modal-header {
        padding: ${theme.spacing.md} ${theme.spacing.sm};
      }
      
      .modal-body {
        padding: ${theme.spacing.sm};
      }
      
      .modal-footer {
        padding: ${theme.spacing.sm} ${theme.spacing.md};
      }
    }
  }
`;

/**
 * Creates modal position styles
 * @param {ModalPosition} position - Modal position
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for positioning
 */
export const createModalPositionStyles = (position: ModalPosition, theme: ThemeTokens): string => {
  const positionStyles = {
    center: css`
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    `,
    top: css`
      top: ${theme.spacing.lg};
      left: 50%;
      transform: translateX(-50%);
    `,
    bottom: css`
      bottom: ${theme.spacing.lg};
      left: 50%;
      transform: translateX(-50%);
    `,
    left: css`
      left: ${theme.spacing.lg};
      top: 50%;
      transform: translateY(-50%);
    `,
    right: css`
      right: ${theme.spacing.lg};
      top: 50%;
      transform: translateY(-50%);
    `
  };

  return positionStyles[position] || positionStyles.center;
};

/**
 * Creates modal animation styles
 * @param {ModalAnimationState} animationState - Animation state
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for animations
 */
export const createModalAnimationStyles = (animationState: ModalAnimationState, theme: ThemeTokens): string => {
  const animationStyles = {
    entering: css`
      opacity: 0;
      transform: scale(0.9);
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    `,
    entered: css`
      opacity: 1;
      transform: scale(1);
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    `,
    exiting: css`
      opacity: 0;
      transform: scale(0.9);
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    `,
    exited: css`
      opacity: 0;
      transform: scale(0.9);
      display: none;
    `
  };

  return animationStyles[animationState] || animationStyles.exited;
};

/**
 * Creates modal backdrop blur styles
 * @param {boolean | 'sm' | 'md' | 'lg'} backdropBlur - Backdrop blur level
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for backdrop blur
 */
export const createModalBackdropBlurStyles = (backdropBlur: boolean | 'sm' | 'md' | 'lg', theme: ThemeTokens): string => {
  if (!backdropBlur) return '';

  const blurMap = {
    sm: 'blur(4px)',
    md: 'blur(8px)',
    lg: 'blur(16px)'
  };

  const blurValue = typeof backdropBlur === 'boolean' ? blurMap.md : blurMap[backdropBlur];

  return css`
    backdrop-filter: ${blurValue};
    -webkit-backdrop-filter: ${blurValue};
  `;
};

/**
 * Creates modal draggable styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for draggable modal
 */
export const createModalDraggableStyles = (theme: ThemeTokens): string => css`
  .modal-header {
    cursor: move;
    user-select: none;
    
    &:hover {
      background-color: ${theme.colors.background.secondary};
    }
    
    &:active {
      cursor: grabbing;
    }
  }
  
  .modal-content.dragging {
    cursor: grabbing;
    user-select: none;
    opacity: 0.9;
  }
`;

/**
 * Creates modal resizable styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for resizable modal
 */
export const createModalResizableStyles = (theme: ThemeTokens): string => css`
  .modal-content {
    resize: both;
    overflow: auto;
    min-width: 320px;
    min-height: 200px;
  }
  
  .modal-resize-handle {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 16px;
    height: 16px;
    cursor: nwse-resize;
    background: linear-gradient(135deg, transparent 50%, ${theme.colors.border.medium} 50%);
    
    &:hover {
      background: linear-gradient(135deg, transparent 50%, ${theme.colors.brand[500]} 50%);
    }
  }
`;

/**
 * Creates comprehensive modal styles with all organism features
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} options - Style options
 * @returns {string} Complete CSS string for modal styling
 */
export const createUnifiedModalStyles = (
  theme: ThemeTokens,
  options: {
    size?: ModalSize;
    variant?: ModalVariant;
    position?: ModalPosition;
    isOpen?: boolean;
    animated?: boolean;
    backdropBlur?: boolean | 'sm' | 'md' | 'lg';
    draggable?: boolean;
    resizable?: boolean;
    animationState?: ModalAnimationState;
    centered?: boolean;
    scrollable?: boolean;
    radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  } = {}
): string => {
  const {
    size = 'md',
    variant = 'default',
    position = 'center',
    isOpen = false,
    animated = true,
    backdropBlur = false,
    draggable = false,
    resizable = false,
    animationState = isOpen ? 'entered' : 'exited',
    centered = false,
    scrollable = false,
    radius = 'md',
    padding = 'md'
  } = options;

  const baseStyles = createModalStyles(theme, {
    size,
    variant,
    isOpen,
    centered,
    scrollable,
    radius,
    padding
  });

  const positionStyles = createModalPositionStyles(position, theme);
  const animationStyles = animated ? createModalAnimationStyles(animationState, theme) : '';
  const backdropBlurStyles = createModalBackdropBlurStyles(backdropBlur, theme);
  const draggableStyles = draggable ? createModalDraggableStyles(theme) : '';
  const resizableStyles = resizable ? createModalResizableStyles(theme) : '';

  return css`
    ${baseStyles}
    ${positionStyles}
    ${animationStyles}
    ${backdropBlurStyles}
    ${draggableStyles}
    ${resizableStyles}
  `;
};
