/**
 * Activation Form Styles - Enterprise Emotion CSS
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
 * Creates activation container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for activation container styling
 */
export const createActivationContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  color: ${theme.colors.text.primary};
  padding: ${theme.spacing.md};
  margin: ${theme.spacing.xl};
  min-width: 256px;
  box-shadow: ${theme.shadows.md};
  border-radius: ${theme.radius.lg};
  background-color: ${theme.colors.background.primary};

  & .button-custom {
    color: ${theme.colors.background.primary};
    margin-left: auto;
    width: fit-content;
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    padding: 6px 12px;
    font-size: ${theme.typography.fontSize.base};
    margin-top: ${theme.spacing.md};
    font-weight: ${theme.typography.fontWeight.medium};
    border-radius: ${theme.radius.full};
    background-color: ${theme.colors.text.primary};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

    &:hover {
      background-color: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
      transform: translateY(-1px);
    }
  }

  & .button {
    font-size: medium;
  }

  & form {
    gap: ${theme.spacing.md};
    display: flex;
    flex-direction: column;
    margin: ${theme.spacing.md} 0;
  }

  & .input {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }

  & input {
    box-sizing: border-box;
    width: 100%;
    padding: 10px;
    height: 2rem;
    background-color: ${theme.colors.neutral[200]};
    border: ${theme.border.sm} solid ${theme.colors.neutral[200]};
    border-radius: 10px;
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

    &:focus {
      outline: none;
      border-color: ${theme.colors.neutral[400]};
      box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
    }
  }

  & h1 {
    margin-top: 0;
    color: ${theme.colors.text.primary};
  }

  & h3 {
    margin-bottom: 0;
    color: ${theme.colors.text.secondary};
  }

  & .resend-prompt {
    font-weight: ${theme.typography.fontWeight.medium};
    font-size: 1.1rem;
    color: ${theme.colors.text.primary};
  }

  @media (max-width: 630px) {
    margin: ${theme.spacing.md};
    min-width: auto;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createActivationContainerStyles instead */
export const ActivationContainer = 'legacy-activation-container-style';

const styles = () => ({
  activation: '',
});

export default styles;
