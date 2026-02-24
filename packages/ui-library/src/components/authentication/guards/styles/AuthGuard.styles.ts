/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * AuthGuard Styles
 * 
 * Enterprise-grade @emotion/css styles with theme dependency injection
 * for the AuthGuard component following 2025-2026 style standards.
 * 
 * Features:
 * - Direct theme token access (zero utility function overhead)
 * - Responsive design with theme breakpoints
 * - Accessibility-first styling with proper focus states
 * - Animation and transition support
 * - Enterprise color system integration
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */

/**
 * Create AuthGuard container styles with theme integration.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for AuthGuard container
 */
export const createAuthGuardStyles = (theme: ThemeTokens): { container: string } => {
  const container = css`
    /* Base container styles with DIRECT theme access */
    display: block;
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 100vh;

    /* Theme integration with direct token access */
    background-color: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};

    /* Responsive design with DIRECT theme breakpoints */
    @media (max-width: ${theme.breakpoints.sm}) {
      min-height: 100vh;
      padding: ${theme.spacing.xs};
    }

    @media (max-width: ${theme.breakpoints.md}) {
      padding: ${theme.spacing.sm};
    }

    /* Focus styles for accessibility */
    &:focus-within {
      outline: 2px solid ${theme.colors.brand['500']};
      outline-offset: 2px;
    }

    /* Loading state styles */
    &[data-loading="true"] {
      pointer-events: none;
      opacity: 0.7;
    }

    /* Error state styles */
    &[data-error="true"] {
      background-color: ${theme.colors.background.secondary};
      border: 1px solid ${theme.colors.semantic.error};
    }

    /* Unauthorized state styles */
    &[data-unauthorized="true"] {
      background-color: ${theme.colors.background.secondary};
      border: 1px solid ${theme.colors.semantic.warning};
    }
  `;

  return {
    container
  };
};

/**
 * Create AuthGuard loading overlay styles.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for loading overlay
 */
export const createAuthGuardLoadingStyles = (theme: ThemeTokens): string => css`
  /* Loading overlay positioning */
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;

  /* Theme integration */
  background-color: ${theme.colors.background.overlay};
  backdrop-filter: blur(2px);

  /* Flexbox centering */
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: ${theme.spacing.md};

  /* Loading text styles */
  color: ${theme.colors.text.secondary};
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};

  /* Animation */
  animation: fadeIn 0.3s ease-in-out;
`;

/**
 * Create AuthGuard error container styles.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for error container
 */
export const createAuthGuardErrorStyles = (theme: ThemeTokens): string => css`
  /* Error container positioning */
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.xl};
  text-align: center;

  /* Theme integration */
  background-color: ${theme.colors.background.secondary};
  border: 2px solid ${theme.colors.semantic.error};
  border-radius: ${theme.radius.lg};
  color: ${theme.colors.semantic.error};

  /* Typography */
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: ${theme.typography.lineHeight.normal};

  /* Shadow for elevation */
  box-shadow: ${theme.shadows.lg};

  /* Animation */
  animation: slideIn 0.3s ease-out;

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
    margin: ${theme.spacing.sm};
  }

  /* Focus styles for accessibility */
  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: 2px;
  }
`;

/**
 * Create AuthGuard unauthorized container styles.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for unauthorized container
 */
export const createAuthGuardUnauthorizedStyles = (theme: ThemeTokens): string => css`
  /* Unauthorized container positioning */
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.xl};
  text-align: center;

  /* Theme integration */
  background-color: ${theme.colors.background.secondary};
  border: 2px solid ${theme.colors.semantic.warning};
  border-radius: ${theme.radius.lg};
  color: ${theme.colors.semantic.warning};

  /* Typography */
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: ${theme.typography.lineHeight.normal};

  /* Shadow for elevation */
  box-shadow: ${theme.shadows.md};

  /* Animation */
  animation: bounceIn 0.5s ease-out;

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
    margin: ${theme.spacing.sm};
  }

  /* Focus styles for accessibility */
  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: 2px;
  }
`;

/**
 * Create AuthGuard button styles for error states.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {'primary' | 'secondary'} variant - Button variant
 * @returns {string} CSS styles for button
 */
export const createAuthGuardButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary'): string => css`
  /* Base button styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 2px solid transparent;
  border-radius: ${theme.radius.md};
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  text-decoration: none;
  cursor: pointer;
  /* Transition */
  transition: all 0.2s ease-in-out;

  /* Variant-specific styles */
  ${variant === 'primary' ? css`
    background-color: ${theme.colors.brand['500']};
    color: ${theme.colors.text.inverse};
    border-color: ${theme.colors.brand['500']};

    &:hover {
      background-color: ${theme.colors.brand['600']};
      border-color: ${theme.colors.brand['600']};
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.md};
    }

    &:active {
      background-color: ${theme.colors.brand['700']};
      border-color: ${theme.colors.brand['700']};
      transform: translateY(0);
    }
  ` : css`
    background-color: transparent;
    color: ${theme.colors.brand['500']};
    border-color: ${theme.colors.brand['500']};

    &:hover {
      background-color: ${theme.colors.brand['50']};
      border-color: ${theme.colors.brand['600']};
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.sm};
    }

    &:active {
      background-color: ${theme.colors.brand['100']};
      border-color: ${theme.colors.brand['700']};
      transform: translateY(0);
    }
  `}

  /* Focus styles for accessibility */
  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: 2px;
  }

  /* Disabled state */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
`;
