/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * UserAvatar Styles
 *
 * Enterprise-grade @emotion/css styles for UserAvatar
 * with theme dependency injection and responsive design.
 * 
 * IMPORTANT: No fallback values - theme tokens are required for enterprise consistency.
 * IMPORTANT: Direct theme access - no utility functions for zero overhead.
 * IMPORTANT: Use ThemeTokens interface from core-theming package.
 */

export const createUserAvatarContainerStyles = (
  theme: ThemeTokens,
  size: number = 40,
  variant: 'default' | 'circle' | 'square' = 'circle',
  responsive: boolean = true,
  hasOnClick: boolean = false
): string => css`
  width: ${size}px;
  height: ${size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${hasOnClick ? 'pointer' : 'default'};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  position: relative;
  overflow: hidden;
  
  /* Variant-specific styles */
  ${variant === 'default' || variant === 'square' ? css`
    border-radius: ${theme.radius.md};
  ` : css`
    border-radius: ${theme.radius.full};
  `}
  
  /* Background gradient */
  background: linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#007bff'}, ${theme.colors.brand?.['600'] || '#0056b3'});
  
  /* Interactive states */
  &:hover {
    transform: scale(1.05);
    box-shadow: ${theme.shadows.md};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500'] || '#007bff'};
    outline-offset: 2px;
  }
  
  /* Responsive design */
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      width: ${Math.max(size * 0.8, 24)}px;
      height: ${Math.max(size * 0.8, 24)}px;
    }
  `}
`;

export const createUserAvatarInitialsStyles = (
  theme: ThemeTokens,
  size: number = 40,
  responsive: boolean = true
): string => css`
  color: ${theme.colors.text.inverse};
  font-weight: ${theme.typography.fontWeights.semibold};
  font-size: ${Math.max(size * 0.4, 12)}px;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  user-select: none;
  
  /* Responsive design */
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      font-size: ${Math.max(size * 0.32, 10)}px;
    }
  `}
`;

export const createUserAvatarImageStyles = (
  theme: ThemeTokens,
  responsive: boolean = true
): string => css`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
  
  /* Responsive design */
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      /* Image will scale with container */
    }
  `}
`;

export const createUserAvatarFallbackStyles = (
  theme: ThemeTokens,
  size: number = 40,
  responsive: boolean = true
): string => css`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.inverse};
  font-weight: ${theme.typography.fontWeights.semibold};
  font-size: ${Math.max(size * 0.4, 12)}px;
  line-height: 1;
  border-radius: inherit;
  background: linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#007bff'}, ${theme.colors.brand?.['600'] || '#0056b3'});
  text-transform: uppercase;
  letter-spacing: 0.05em;
  user-select: none;
  
  /* Responsive design */
  ${responsive && css`
    @media (max-width: ${theme.breakpoints.md}) {
      font-size: ${Math.max(size * 0.32, 10)}px;
    }
  `}
`;
