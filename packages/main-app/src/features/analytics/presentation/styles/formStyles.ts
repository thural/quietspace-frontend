/**
 * Analytics Form Styles - Enterprise Emotion CSS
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
 * Creates analytics form container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for analytics form container styling
 */
export const createFormContainerStyles = (theme: ThemeTokens): string => css`
  gap: ${theme.spacing.md};
  color: ${theme.colors.text.primary};
  display: flex;
  padding: ${theme.spacing.md};
  margin: ${theme.spacing.xl};
  flex-direction: column;
  flex-wrap: nowrap;
  min-width: 256px;
  box-shadow: ${theme.shadows.md};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

  &:hover {
    box-shadow: ${theme.shadows.lg};
  }

  & .prompt {
    font-weight: ${theme.typography.fontWeight.normal};
    font-size: 1.1rem;
    color: ${theme.colors.text.primary};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.border.medium};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }

  @media (max-width: 630px) {
    margin: ${theme.spacing.md};
    min-width: auto;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createFormContainerStyles instead */
export const FormContainer = 'legacy-form-container-style';

const styles = () => ({
  form: '',
});

export default styles;
