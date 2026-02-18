/**
 * Auth Component Styles - Emotion CSS Version
 * 
 * Modernized with EnhancedTheme and direct token access for
 * consistent theme integration and improved performance.
 */

/** @jsxImportSource @emotion/react */
import { css, SerializedStyles } from '@emotion/react';
import { EnhancedTheme } from '../../../../../packages/ui-library/src/utils/theme-utils';

export const authContainerStyles = (theme: EnhancedTheme): SerializedStyles => css`
  display: flex;
  flex-flow: row nowrap;
  background: ${theme.colors.background.primary};
  align-items: center;
  justify-content: center;
  height: 100vh;
  font-family: inherit;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  .greeting-text {
    display: flex;
    padding: ${theme.spacing.xl};
    flex-flow: column nowrap;
    min-width: min-content;
    align-items: flex-start;
    justify-content: flex-start;
    font-size: 3.2rem;
    align-self: center;
    gap: ${theme.spacing.xl};
    height: 360px;
    text-wrap: nowrap;
  }

  .brand {
    margin-top: 0;
    min-width: max-content;
    margin-bottom: auto;
    font-family: inherit;
  }

  .primary-text {
    /* Styles can be added as needed */
  }

  .secondary-text {
    font-size: 1.2rem;
    font-weight: 300;
  }

  @media (max-width: 720px) {
    flex-direction: column;
    justify-content: space-around;

    .greeting-text {
      align-items: center;
      height: fit-content;
    }

    .brand {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .secondary-text {
      display: none;
    }
  }
`;

export const formContainerStyles = (theme: EnhancedTheme): SerializedStyles => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.lg};
  min-width: 400px;
  gap: ${theme.spacing.md};
  border-radius: ${theme.radius.lg};
  background-color: ${theme.colors.background.secondary};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }
`;

export const activationContainerStyles = (theme: EnhancedTheme): SerializedStyles => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.lg};
  min-width: 400px;
  gap: ${theme.spacing.md};
  border-radius: ${theme.radius.lg};
  background-color: ${theme.colors.background.secondary};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }
`;

// Legacy styled-component exports for backward compatibility
export const AuthContainer = authContainerStyles;
export const FormContainer = formContainerStyles;
export const ActivationContainer = activationContainerStyles;

// Legacy export for backward compatibility during migration
export const AuthStyles = {
  auth: authContainerStyles,
  form: formContainerStyles,
  activation: activationContainerStyles,
};
