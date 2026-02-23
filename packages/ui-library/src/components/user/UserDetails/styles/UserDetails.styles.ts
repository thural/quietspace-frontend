/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * UserDetails Styles
 *
 * Enterprise-grade @emotion/css styles for UserDetails
 * with theme dependency injection and responsive design.
 * 
 * IMPORTANT: No fallback values - theme tokens are required for enterprise consistency.
 * IMPORTANT: Direct theme access - no utility functions for zero overhead.
 * IMPORTANT: Use ThemeTokens interface from core-theming package.
 */

/**
 * Container styles for the UserDetails component
 */
export const createUserDetailsContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.normal} ease;

  &:hover {
    box-shadow: ${theme.shadows.md};
    border-color: ${theme.colors.border.medium};
  }
`;

/**
 * Header section styles containing name and status
 */
export const createUserDetailsHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};
`;

/**
 * User name typography styles
 */
export const createUserDetailsNameStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: 1.2;
`;

/**
 * Status indicator styles
 */
export const createUserDetailsStatusStyles = (theme: ThemeTokens, status: string): string => css`
  display: inline-flex;
  align-items: center;
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.full};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.inverse};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-left: ${theme.spacing.sm};

  /* Status-specific colors */
  ${status === 'online' ? css`
    background: ${theme.colors.semantic.success};
  ` : status === 'offline' ? css`
    background: ${theme.colors.semantic.info};
  ` : status === 'away' ? css`
    background: ${theme.colors.semantic.warning};
  ` : status === 'busy' ? css`
    background: ${theme.colors.semantic.error};
  ` : css`
    background: ${theme.colors.semantic.info};
  `}
`;

/**
 * Details grid container for user information
 */
export const createUserDetailsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
`;

/**
 * Individual detail item container
 */
export const createUserDetailsItemStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.background.secondary};
  transition: all ${theme.animation.duration.fast} ease;

  &:hover {
    background: ${theme.colors.background.tertiary};
  }
`;

/**
 * Detail label typography
 */
export const createUserDetailsLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xs};
  text-transform: uppercase;
  letter-spacing: 0.025em;
`;

/**
 * Detail value typography
 */
export const createUserDetailsValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.primary};
  font-weight: ${theme.typography.fontWeight.normal};
  line-height: 1.4;
`;

/**
 * Responsive design styles
 */
export const createUserDetailsResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
    
    /* Stack items on mobile */
    .user-details-grid {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.sm};
    }
  }

  @media (max-width: ${theme.breakpoints.xs}) {
    padding: ${theme.spacing.xs};
    
    .user-details-header {
      flex-direction: column;
      align-items: flex-start;
      gap: ${theme.spacing.xs};
    }
    
    .user-details-status {
      margin-left: 0;
      align-self: flex-start;
    }
  }
`;

/**
 * Animation styles for smooth transitions
 */
export const createUserDetailsAnimationStyles = (theme: ThemeTokens): string => css`
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  animation: fadeIn ${theme.animation.duration.normal} ease-out;
`;

/**
 * Compact mode styles for reduced footprint
 */
export const createUserDetailsCompactStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  
  .user-details-header {
    margin-bottom: ${theme.spacing.sm};
  }
  
  .user-details-name {
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.semibold};
  }
  
  .user-details-grid {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Minimal mode styles for smallest footprint
 */
export const createUserDetailsMinimalStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs};
  flex-direction: row;
  align-items: center;
  
  .user-details-header {
    margin-bottom: 0;
    flex: 1;
  }
  
  .user-details-name {
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
  }
  
  .user-details-status {
    margin-left: ${theme.spacing.xs};
    font-size: ${theme.typography.fontSize.xs};
    padding: 2px ${theme.spacing.xs};
  }
`;

// ============================================================================
// LEGACY EXPORTS - @deprecated for backward compatibility only
// ============================================================================

/**
 * @deprecated Use createUserDetailsContainerStyles instead
 */
export const userDetailsContainerStyles = createUserDetailsContainerStyles;

/**
 * @deprecated Use createUserNameStyles instead
 */
export const userNameStyles = createUserDetailsNameStyles;

/**
 * @deprecated Use createUserEmailStyles instead
 */
export const userEmailStyles = createUserDetailsValueStyles;

/**
 * @deprecated Use createUserDetailsWrapperStyles instead
 */
export const userDetailsWrapperStyles = createUserDetailsContainerStyles;

/**
 * @deprecated Use createUserDetailsResponsiveStyles instead
 */
export const userDetailsResponsiveStyles = createUserDetailsResponsiveStyles;

/**
 * @deprecated Use createUserDetailsScaleStyles instead
 */
export const userDetailsScaleStyles = createUserDetailsResponsiveStyles;

/**
 * @deprecated Use createUserDetailsAnimationStyles instead
 */
export const userDetailsAnimationStyles = createUserDetailsAnimationStyles;
