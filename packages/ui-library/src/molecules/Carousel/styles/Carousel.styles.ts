/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICarouselStyleConfig, CarouselVariant, CarouselAnimation } from '../interfaces/ICarousel';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Carousel component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICarouselStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createCarouselStyles = (theme: ThemeTokens, config: ICarouselStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { height: string; padding: string; fontSize: string; gap: string }> = {
    xs: { height: '200px', padding: '8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs },
    sm: { height: '300px', padding: '12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs },
    md: { height: '400px', padding: '16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm },
    lg: { height: '500px', padding: '20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm },
    xl: { height: '600px', padding: '24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.medium,
      navigation: theme.colors.brand[500],
      navigationHover: theme.colors.brand[600],
      indicator: theme.colors.border.medium,
      indicatorActive: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[300],
      navigation: theme.colors.brand[600],
      navigationHover: theme.colors.brand[700],
      indicator: theme.colors.brand[200],
      indicatorActive: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      navigation: theme.colors.semantic.success,
      navigationHover: theme.colors.semantic.success,
      indicator: theme.colors.border.light,
      indicatorActive: theme.colors.semantic.success
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      navigation: theme.colors.brand[500],
      navigationHover: theme.colors.brand[600],
      indicator: theme.colors.border.medium,
      indicatorActive: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      navigation: theme.colors.text.secondary,
      navigationHover: theme.colors.text.primary,
      indicator: theme.colors.border.light,
      indicatorActive: theme.colors.text.primary
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: flex;
    flex-direction: column;
    position: relative;
    width: 100%;
    height: ${sizeMap[config.size || 'md'].height};
    background: ${colors.background};
    border: 1px solid ${colors.border};
    border-radius: ${theme.radius.md};
      overflow: hidden;
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    .carousel-container {
      display: flex;
      flex: 1;
      position: relative;
      overflow: hidden;
    }
    
    .carousel-track {
      display: flex;
      height: 100%;
      transition: transform 0.5s ease;
      will-change: transform;
    }
    
    .carousel-slide {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 100%;
      height: 100%;
      padding: ${sizeMap[config.size || 'md'].padding};
      position: relative;
      
      &.slide-enter {
        opacity: 0;
        transform: translateX(100%);
      }
      
      &.slide-enter-active {
        opacity: 1;
        transform: translateX(0);
      }
      
      &.slide-exit {
        opacity: 1;
        transform: translateX(0);
      }
      
      &.slide-exit-active {
        opacity: 0;
        transform: translateX(-100%);
      }
      
      /* Animation variants */
      ${config.animation === 'fade' && css`
        &.slide-enter {
          opacity: 0;
          transform: none;
        }
        
        &.slide-enter-active {
          opacity: 1;
          transform: none;
        }
        
        &.slide-exit {
          opacity: 1;
          transform: none;
        }
        
        &.slide-exit-active {
          opacity: 0;
          transform: none;
        }
      `}
      
      ${config.animation === 'scale' && css`
        &.slide-enter {
          opacity: 0;
          transform: scale(0.8) translateX(100%);
        }
        
        &.slide-enter-active {
          opacity: 1;
          transform: scale(1) translateX(0);
        }
        
        &.slide-exit {
          opacity: 1;
          transform: scale(1) translateX(0);
        }
        
        &.slide-exit-active {
          opacity: 0;
          transform: scale(0.8) translateX(-100%);
        }
      `}
      
      ${config.animation === 'flip' && css`
        &.slide-enter {
          opacity: 0;
          transform: rotateY(90deg);
        }
        
        &.slide-enter-active {
          opacity: 1;
          transform: rotateY(0deg);
        }
        
        &.slide-exit {
          opacity: 1;
          transform: rotateY(0deg);
        }
        
        &.slide-exit-active {
          opacity: 0;
          transform: rotateY(-90deg);
        }
      `}
    }
    
    .carousel-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      max-width: 100%;
    }
    
    .carousel-slide-title {
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.sm};
      line-height: 1.4;
    }
    
    .carousel-slide-description {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      line-height: 1.4;
      margin: 0;
    }
    
    .carousel-navigation {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      background: ${colors.background};
      border-top: 1px solid ${colors.border};
    }
    
    .carousel-nav-button {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${colors.navigation};
      color: ${theme.colors.text.inverse};
      border: none;
      border-radius: ${theme.radius.sm};
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${colors.navigationHover};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
    
    .carousel-indicators {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
    }
    
    .carousel-indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: ${colors.indicator};
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${colors.indicatorActive};
      }
      
      &.active {
        background: ${colors.indicatorActive};
        transform: scale(1.2);
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    }
    
    .carousel-play-pause {
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: 1px solid ${colors.navigation};
      color: ${colors.navigation};
      border-radius: ${theme.radius.sm};
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${colors.navigation};
        color: ${theme.colors.text.inverse};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    }
    
    .carousel-thumbnails {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      background: ${colors.background};
      border-top: 1px solid ${colors.border};
      overflow-x: auto;
    }
    
    .carousel-thumbnail {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 60px;
      height: 40px;
      border: 2px solid ${colors.indicator};
      border-radius: ${theme.radius.sm};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        border-color: ${colors.indicatorActive};
      }
      
      &.active {
        border-color: ${colors.indicatorActive};
        transform: scale(1.05);
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    }
    
    .carousel-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .carousel-empty {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
    }
  `;
};

/**
 * Creates responsive styles for Carousel
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .carousel-container {
      height: 300px;
    }
    
    .carousel-slide {
      padding: 12px;
    }
    
    .carousel-slide-title {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .carousel-slide-description {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .carousel-nav-button {
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .carousel-thumbnail {
      min-width: 50px;
      height: 30px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .carousel-container {
      height: 200px;
    }
    
    .carousel-slide {
      padding: 8px;
    }
    
    .carousel-slide-title {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .carousel-slide-description {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .carousel-nav-button {
      padding: 4px 8px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .carousel-thumbnail {
      min-width: 40px;
      height: 25px;
    }
  }
`;

/**
 * Creates animation keyframes for carousel
 * @returns {string} CSS string for animations
 */
export const createCarouselAnimations = (): string => css`
  @keyframes carousel-slide-in {
    from {
      opacity: 0;
      transform: translateX(100%);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes carousel-slide-out {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(-100%);
    }
  }
  
  @keyframes carousel-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes carousel-fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
  
  @keyframes carousel-scale-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes carousel-scale-out {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }
  
  @keyframes carousel-flip-in {
    from {
      opacity: 0;
      transform: rotateY(90deg);
    }
    to {
      opacity: 1;
      transform: rotateY(0deg);
    }
  }
  
  @keyframes carousel-flip-out {
    from {
      opacity: 1;
      transform: rotateY(0deg);
    }
    to {
      opacity: 0;
      transform: rotateY(-90deg);
    }
  }
  
  @keyframes carousel-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
`;
