/**
 * Notification Card Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates notification card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for notification card styling
 */
export const createNotificationCardStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  width: 100%;
  border-bottom: 0.1rem solid ${theme.colors.border.light};
  padding: ${theme.spacing.sm} 0;
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }

  & button {
    height: 2rem;
    width: 8rem;
    cursor: pointer;
    display: block;
    margin-left: auto;
    color: ${theme.colors.text.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    padding: 0 ${theme.spacing.md};
    font-size: 0.9rem;
    font-weight: ${theme.typography.fontWeight.bold};
    border-radius: ${theme.radius.sm};
    background-color: ${theme.colors.background.secondary};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

    &:hover {
      background-color: ${theme.colors.brand[100]};
      border-color: ${theme.colors.brand[300]};
      transform: translateY(-1px);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
    }

    &:active {
      transform: translateY(0);
    }
  }

  @media (max-width: 630px) {
    padding: ${theme.spacing.xs} 0;

    & button {
      width: 6rem;
      font-size: 0.8rem;
      padding: 0 ${theme.spacing.sm};
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createNotificationCardStyles instead */
export const NotificationCard = 'legacy-notification-card-style';

export const NotificationCardStyles = {
  notificationCard: NotificationCard,
};

// Legacy JSS export for backward compatibility
const styles = () => ({
  notificationCard: '',
});

export default styles;