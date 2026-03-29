/**
 * UserCard Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for the UserCard component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates avatar container with proper styling
 */
export const createUserCardAvatarStyles = (theme: ThemeTokens): string => css`
  width: 48px;
  height: 48px;
  border-radius: ${theme.radius.full};
  overflow: hidden;
  background: ${theme.colors.brand?.['500']};
  color: ${theme.colors.text.inverse};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: ${theme.typography.fontWeight.medium};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  user-select: none;
`;

/**
 * Creates avatar image styles
 */
export const createUserCardAvatarImageStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
`;

/**
 * Base container styles for user card
 */
export const userCardContainerStyles = (
  theme: ThemeTokens,
  isLoading: boolean = false
) => css`
  display: flex;
  flex-direction: column;
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.hairline} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.lg};
  box-shadow: 0 ${theme.spacing.sm} ${theme.spacing.lg} ${theme.shadows.md};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  position: relative;
  overflow: hidden;
  opacity: ${isLoading ? '0.7' : '1'};
  cursor: ${isLoading ? 'not-allowed' : 'pointer'};
`;

/**
 * User card header styles
 */
export const userCardHeaderStyles = (
  theme: ThemeTokens
) => css`
  display: flex;
  align-items: center;
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.hairline} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
`;

/**
 * User card content styles
 */
export const userCardContentStyles = (
  theme: ThemeTokens
) => css`
  display: flex;
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.lg};
`;


/**
 * User card details container styles
 */
export const userCardDetailsContainerStyles = (
  theme: ThemeTokens
) => css`
  flex: 1;
  min-width: 0;
`;

/**
 * User card details section styles
 */
export const userCardDetailsStyles = (
  theme: ThemeTokens
) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

/**
 * User card name styles
 */
export const userCardNameStyles = (
  theme: ThemeTokens
) => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  line-height: 1.2;
`;

/**
 * User card email styles
 */
export const userCardEmailStyles = (
  theme: ThemeTokens
) => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.xs};
`;

/**
 * User card role styles
 */
export const userCardRoleStyles = (
  theme: ThemeTokens
) => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.tertiary};
  background-color: ${theme.colors.background.tertiary};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

/**
 * User card children section styles
 */
export const userCardChildrenStyles = (
  theme: ThemeTokens
) => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.secondary};
  border-top: ${theme.border.hairline} solid ${theme.colors.border.light};
`;

/**
 * Loading overlay styles for user card
 */
export const userCardLoadingOverlayStyles = (
  theme: ThemeTokens
) => css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.background.overlay};
  border-radius: ${theme.radius.lg};
  z-index: 1;
`;

/**
 * Loading spinner styles for user card
 */
export const userCardLoadingSpinnerStyles = (
  theme: ThemeTokens
) => css`
  width: 24px;
  height: 24px;
  border: ${theme.border.hairline} solid ${theme.colors.border.light};
  border-top: ${theme.border.hairline} solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: userCardSpin 1s linear infinite;
`;

/**
 * Responsive styles for mobile devices
 */
export const userCardResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${userCardContainerStyles(theme, false)} {
      margin: ${theme.spacing.sm} 0;
    }
    
    ${userCardContentStyles(theme)} {
      flex-direction: column;
      gap: ${theme.spacing.md};
    }
  }
`;

/**
 * Keyframes for loading animation
 */
export const userCardKeyframes = css`
  @keyframes userCardSpin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
