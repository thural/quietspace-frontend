/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base authentication form styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createAuthFormStyles = (theme: ThemeTokens): string => css`
  /* Form container */
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    max-width: 100%;
    padding: ${theme.spacing.md};
    margin: 0;
  }
`;

/**
 * Creates form header styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createFormHeaderStyles = (theme: ThemeTokens): string => css`
  /* Header container */
  text-align: center;
  margin-bottom: ${theme.spacing.lg};
  
  /* Title styles */
  .auth-form-title {
    font-size: ${theme.typography.fontSize['2xl'] || '24px'};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.sm};
    line-height: 1.2;
  }
  
  /* Subtitle styles */
  .auth-form-subtitle {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.secondary};
    margin: 0;
    line-height: 1.5;
  }
`;

/**
 * Creates form field styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createFormFieldStyles = (theme: ThemeTokens): string => css`
  /* Field container */
  margin-bottom: ${theme.spacing.md};
  
  /* Field label */
  .field-label {
    display: block;
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.xs};
  }
  
  /* Field label required indicator */
  .field-label.required::after {
    content: ' *';
    color: ${theme.colors.semantic?.error || '#ef4444'};
  }
  
  /* Field input */
  .field-input {
    width: 100%;
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    background: ${theme.colors.background.primary};
    transition: all 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    
    &:hover {
      border-color: ${theme.colors.border.secondary || '#d1d5db'};
    }
    
    &:disabled {
      background: ${theme.colors.background.disabled || '#f3f4f6'};
      color: ${theme.colors.text.disabled || '#9ca3af'};
      cursor: not-allowed;
    }
    
    &.error {
      border-color: ${theme.colors.semantic?.error || '#ef4444'};
      
      &:focus {
        border-color: ${theme.colors.semantic?.error || '#ef4444'};
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
      }
    }
  }
  
  /* Field error message */
  .field-error {
    font-size: ${theme.typography.fontSize.xs};
    color: ${theme.colors.semantic?.error || '#ef4444'};
    margin-top: ${theme.spacing.xs};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
  }
  
  /* Password visibility toggle */
  .password-toggle {
    position: absolute;
    right: ${theme.spacing.sm};
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    
    &:hover {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  }
`;

/**
 * Creates form actions styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createFormActionsStyles = (theme: ThemeTokens): string => css`
  /* Actions container */
  margin-top: ${theme.spacing.lg};
  
  /* Submit button */
  .submit-button {
    width: 100%;
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    background: ${theme.colors.brand?.['500'] || '#3b82f6'};
    color: ${theme.colors.text.inverse || '#ffffff'};
    border: none;
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover:not(:disabled) {
      background: ${theme.colors.brand?.['600'] || '#2563eb'};
    }
    
    &:active:not(:disabled) {
      background: ${theme.colors.brand?.['700'] || '#1d4ed8'};
    }
    
    &:disabled {
      background: ${theme.colors.background.disabled || '#f3f4f6'};
      color: ${theme.colors.text.disabled || '#9ca3af'};
      cursor: not-allowed;
    }
  }
  
  /* Loading spinner */
  .loading-spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid transparent;
    border-top: 2px solid currentColor;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-right: ${theme.spacing.xs};
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates form links styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createFormLinksStyles = (theme: ThemeTokens): string => css`
  /* Links container */
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  
  /* Link styles */
  .form-link {
    color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    text-decoration: none;
    font-weight: ${theme.typography.fontWeight.medium};
    
    &:hover {
      color: ${theme.colors.brand?.['600'] || '#2563eb'};
      text-decoration: underline;
    }
  }
  
  /* Remember me checkbox */
  .remember-me {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    
    .checkbox {
      width: 16px;
      height: 16px;
      accent-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    }
    
    .label {
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

/**
 * Creates social login styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createSocialLoginStyles = (theme: ThemeTokens): string => css`
  /* Social login container */
  margin-top: ${theme.spacing.lg};
  
  /* Divider */
  .social-divider {
    display: flex;
    align-items: center;
    margin: ${theme.spacing.lg} 0;
    
    &::before,
    &::after {
      content: '';
      flex: 1;
      height: 1px;
      background: ${theme.colors.border.primary};
    }
    
    .divider-text {
      padding: 0 ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
    }
  }
  
  /* Social buttons container */
  .social-buttons {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
  
  /* Social button */
  .social-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${theme.spacing.sm};
    width: 100%;
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.secondary};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .social-icon {
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
`;

/**
 * Creates form footer styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createFormFooterStyles = (theme: ThemeTokens): string => css`
  /* Footer container */
  margin-top: ${theme.spacing.lg};
  text-align: center;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  
  /* Footer text */
  .footer-text {
    margin: 0;
  }
  
  /* Footer link */
  .footer-link {
    color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    text-decoration: none;
    font-weight: ${theme.typography.fontWeight.medium};
    
    &:hover {
      color: ${theme.colors.brand?.['600'] || '#2563eb'};
      text-decoration: underline;
    }
  }
`;

/**
 * Creates terms and privacy styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createTermsPrivacyStyles = (theme: ThemeTokens): string => css`
  /* Terms container */
  margin-top: ${theme.spacing.md};
  
  /* Checkbox container */
  .terms-checkbox {
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
    margin-bottom: ${theme.spacing.sm};
    
    .checkbox {
      width: 16px;
      height: 16px;
      accent-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      margin-top: 2px;
    }
    
    .label {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      line-height: 1.4;
      
      .link {
        color: ${theme.colors.brand?.['500'] || '#3b82f6'};
        text-decoration: none;
        
        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
`;

/**
 * Creates confirmation styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createConfirmationStyles = (theme: ThemeTokens): string => css`
  /* Confirmation container */
  text-align: center;
  padding: ${theme.spacing.lg};
  
  /* Success icon */
  .success-icon {
    width: 64px;
    height: 64px;
    margin: 0 auto ${theme.spacing.md};
    background: ${theme.colors.semantic?.success || '#10b981'};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 24px;
  }
  
  /* Confirmation title */
  .confirmation-title {
    font-size: ${theme.typography.fontSize.xl};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.sm};
  }
  
  /* Confirmation message */
  .confirmation-message {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.secondary};
    margin-bottom: ${theme.spacing.lg};
    line-height: 1.5;
  }
  
  /* Resend button */
  .resend-button {
    background: none;
    border: none;
    color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    
    &:hover {
      color: ${theme.colors.brand?.['600'] || '#2563eb'};
      text-decoration: underline;
    }
    
    &:disabled {
      color: ${theme.colors.text.disabled || '#9ca3af'};
      cursor: not-allowed;
    }
  }
`;
