/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ErrorPageType, ErrorPageVariant } from '../interfaces/ErrorPages.types';

/**
 * Creates base error page styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Error page configuration options
 * @returns {string} CSS class name
 */
export const createErrorPageStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ErrorPageVariant;
    background?: {
      type: 'pattern' | 'image' | 'gradient' | 'color';
      value: string;
      opacity?: number;
    };
  } = {}
): string => css`
  /* Error page container */
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  background: ${getErrorPageBackground(theme, options.background)};
  color: ${theme.colors.text.primary};
  text-align: center;
  position: relative;
  overflow: hidden;
  
  /* Background pattern overlay */
  ${options.background?.type === 'pattern' && css`
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: ${options.background.value};
      background-repeat: repeat;
      background-size: 200px 200px;
      opacity: ${options.background.opacity || 0.1};
      pointer-events: none;
    }
  `}
  
  /* Background image overlay */
  ${options.background?.type === 'image' && css`
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url(${options.background.value});
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      opacity: ${options.background.opacity || 0.1};
      pointer-events: none;
    }
  `}
  
  /* Background gradient overlay */
  ${options.background?.type === 'gradient' && css`
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: ${options.background.value};
      opacity: ${options.background.opacity || 0.1};
      pointer-events: none;
    }
  `}
  
  /* Variant styles */
  ${options.variant === 'minimal' && css`
    padding: ${theme.spacing['2xl']};
  `}
  
  ${options.variant === 'illustrated' && css`
    padding: ${theme.spacing['3xl']};
  `}
  
  ${options.variant === 'detailed' && css`
    padding: ${theme.spacing['2xl']};
    text-align: left;
    max-width: 800px;
    margin: 0 auto;
  `}
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
    min-height: 100vh;
  }
`;

/**
 * Creates error page section styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Section configuration options
 * @returns {string} CSS class name
 */
export const createErrorSectionStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'centered' | 'split';
  } = {}
): string => css`
  /* Section container */
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  z-index: 1;
  position: relative;
  
  /* Section variants */
  ${options.variant === 'centered' && css`
    text-align: center;
  `}
  
  ${options.variant === 'split' && css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xl};
    max-width: 1000px;
    
    @media (max-width: ${theme.breakpoints.md}) {
      flex-direction: column;
      text-align: center;
    }
  `}
`;

/**
 * Creates error illustration styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Illustration configuration options
 * @returns {string} CSS class name
 */
export const createErrorIllustrationStyles = (
  theme: ThemeTokens,
  options: {
    errorType: ErrorPageType;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: 'default' | 'minimal' | 'animated';
  }
): string => css`
  /* Illustration container */
  margin-bottom: ${theme.spacing.xl};
  display: flex;
  justify-content: center;
  align-items: center;
  
  /* Size variations */
  ${options.size === 'sm' && css`
    width: 120px;
    height: 120px;
  `}
  
  ${options.size === 'md' && css`
    width: 200px;
    height: 200px;
  `}
  
  ${options.size === 'lg' && css`
    width: 300px;
    height: 300px;
  `}
  
  ${options.size === 'xl' && css`
    width: 400px;
    height: 400px;
  `}
  
  /* Default size */
  ${!options.size && css`
    width: 200px;
    height: 200px;
  `}
  
  /* Error type specific illustrations */
  ${options.errorType === '404' && css`
    background: linear-gradient(135deg, ${theme.colors.brand?.['100'] || '#dbeafe'}, ${theme.colors.brand?.['200'] || '#bfdbfe'});
    border-radius: ${theme.radius.xl};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${options.size === 'xl' ? '4rem' : options.size === 'lg' ? '3rem' : '2rem'};
    color: ${theme.colors.brand?.['600'] || '#2563eb'};
    position: relative;
    
    &::before {
      content: '404';
      font-weight: ${theme.typography.fontWeight.bold};
      font-size: inherit;
    }
    
    ${options.variant === 'animated' && css`
      animation: float 3s ease-in-out infinite;
    }
  `}
  
  ${options.errorType === '500' && css`
    background: linear-gradient(135deg, ${theme.colors.semantic?.error || '#ef4444'}, ${theme.colors.semantic?.error || '#dc2626'});
    border-radius: ${theme.radius.xl};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${options.size === 'xl' ? '4rem' : options.size === 'lg' ? '3rem' : '2rem'};
    color: white;
    position: relative;
    
    &::before {
      content: '⚠️';
      font-size: inherit;
    }
    
    ${options.variant === 'animated' && css`
      animation: pulse 2s ease-in-out infinite;
    }
  `}
  
  ${options.errorType === 'maintenance' && css`
    background: linear-gradient(135deg, ${theme.colors.semantic?.warning || '#f59e0b'}, ${theme.colors.semantic?.warning || '#d97706'});
    border-radius: ${theme.radius.xl};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${options.size === 'xl' ? '4rem' : options.size === 'lg' ? '3rem' : '2rem'};
    color: white;
    position: relative;
    
    &::before {
      content: '🔧';
      font-size: inherit;
    }
    
    ${options.variant === 'animated' && css`
      animation: spin 4s linear infinite;
    }
  `}
  
  /* Animations */
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates error content styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createErrorContentStyles = (theme: ThemeTokens): string => css`
  /* Content container */
  margin-bottom: ${theme.spacing.xl};
  
  /* Error code */
  .error-code {
    display: inline-block;
    font-size: ${theme.typography.fontSize['4xl']};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.secondary};
    margin-bottom: ${theme.spacing.md};
    opacity: 0.5;
  }
  
  /* Error title */
  .error-title {
    font-size: ${theme.typography.fontSize['2xl']};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.sm};
    line-height: 1.2;
  }
  
  /* Error subtitle */
  .error-subtitle {
    font-size: ${theme.typography.fontSize.xl};
    color: ${theme.colors.text.secondary};
    margin-bottom: ${theme.spacing.md};
    line-height: 1.4;
  }
  
  /* Error description */
  .error-description {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.secondary};
    line-height: 1.6;
    margin-bottom: ${theme.spacing.lg};
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
  }
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    .error-code {
      font-size: ${theme.typography.fontSize['3xl']};
    }
    
    .error-title {
      font-size: ${theme.typography.fontSize.xl};
    }
    
    .error-subtitle {
      font-size: ${theme.typography.fontSize.lg};
    }
  }
`;

/**
 * Creates error search styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createErrorSearchStyles = (theme: ThemeTokens): string => css`
  /* Search container */
  margin-bottom: ${theme.spacing.xl};
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  
  /* Search input */
  .search-input {
    width: 100%;
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    border: 2px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.lg};
    font-size: ${theme.typography.fontSize.base};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    transition: all 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    
    &::placeholder {
      color: ${theme.colors.text.secondary};
    }
  }
  
  /* Search button */
  .search-button {
    position: absolute;
    right: ${theme.spacing.sm};
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    padding: ${theme.spacing.sm};
    border-radius: ${theme.radius.md};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  }
`;

/**
 * Creates error suggestions styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Suggestions configuration options
 * @returns {string} CSS class name
 */
export const createErrorSuggestionsStyles = (
  theme: ThemeTokens,
  options: {
    layout?: 'grid' | 'list' | 'cards';
    maxSuggestions?: number;
  } = {}
): string => css`
  /* Suggestions container */
  margin-bottom: ${theme.spacing.xl};
  
  /* Suggestions title */
  .suggestions-title {
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.md};
  }
  
  /* Layout variations */
  ${options.layout === 'grid' && css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: ${theme.spacing.md};
  `}
  
  ${options.layout === 'list' && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  `}
  
  ${options.layout === 'cards' && css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: ${theme.spacing.lg};
  `}
  
  /* Default layout */
  ${!options.layout && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  `}
  
  /* Suggestion item */
  .suggestion-item {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.md};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    text-decoration: none;
    transition: all 0.2s ease;
    cursor: pointer;
    
    &:hover {
      background: ${theme.colors.background.secondary};
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .suggestion-icon {
      flex-shrink: 0;
      font-size: ${theme.typography.fontSize.lg};
    }
    
    .suggestion-content {
      flex: 1;
      min-width: 0;
      
      .suggestion-title {
        font-size: ${theme.typography.fontSize.base};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
        margin: 0 0 ${theme.spacing.xs} 0;
      }
      
      .suggestion-description {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        margin: 0;
        line-height: 1.4;
      }
    }
    
    .suggestion-external {
      flex-shrink: 0;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

/**
 * Creates error actions styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Actions configuration options
 * @returns {string} CSS class name
 */
export const createErrorActionsStyles = (
  theme: ThemeTokens,
  options: {
    layout?: 'horizontal' | 'vertical' | 'stacked';
  } = {}
): string => css`
  /* Actions container */
  display: flex;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};
  
  /* Layout variations */
  ${options.layout === 'vertical' && css`
    flex-direction: column;
    align-items: center;
  `}
  
  ${options.layout === 'stacked' && css`
    flex-direction: column;
    align-items: stretch;
  `}
  
  ${options.layout === 'horizontal' && css`
    flex-wrap: wrap;
    justify-content: center;
  `}
  
  /* Default layout */
  ${!options.layout && css`
    justify-content: center;
  `}
  
  /* Action button */
  .action-button {
    display: inline-flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    border: 2px solid transparent;
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease;
    min-width: 120px;
    justify-content: center;
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    /* Primary action */
    &.primary {
      background: ${theme.colors.brand?.['500'] || '#3b82f6'};
      color: ${theme.colors.text.inverse || '#ffffff'};
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      
      &:hover:not(:disabled) {
        background: ${theme.colors.brand?.['600'] || '#2563eb'};
        border-color: ${theme.colors.brand?.['600'] || '#2563eb'};
      }
    }
    
    /* Secondary action */
    &.secondary {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border-color: ${theme.colors.border.primary};
      
      &:hover:not(:disabled) {
        background: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.secondary};
      }
    }
    
    /* Outline action */
    &.outline {
      background: transparent;
      color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      
      &:hover:not(:disabled) {
        background: ${theme.colors.brand?.['500'] || '#3b82f6'};
        color: ${theme.colors.text.inverse || '#ffffff'};
      }
    }
    
    /* Ghost action */
    &.ghost {
      background: transparent;
      color: ${theme.colors.text.secondary};
      border-color: transparent;
      
      &:hover:not(:disabled) {
        background: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
      }
    }
  }
`;

/**
 * Creates error contact styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS class name
 */
export const createErrorContactStyles = (theme: ThemeTokens): string => css`
  /* Contact container */
  margin-top: ${theme.spacing.xl};
  padding-top: ${theme.spacing.xl};
  border-top: 1px solid ${theme.colors.border.primary};
  
  /* Contact title */
  .contact-title {
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.sm};
  }
  
  /* Contact text */
  .contact-text {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.secondary};
    margin-bottom: ${theme.spacing.md};
    line-height: 1.6;
  }
  
  /* Contact links */
  .contact-links {
    display: flex;
    gap: ${theme.spacing.lg};
    justify-content: center;
    flex-wrap: wrap;
    
    .contact-link {
      color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      text-decoration: none;
      font-weight: ${theme.typography.fontWeight.medium};
      
      &:hover {
        color: ${theme.colors.brand?.['600'] || '#2563eb'};
        text-decoration: underline;
      }
    }
  }
`;

/* Utility functions */
const getErrorPageBackground = (
  theme: ThemeTokens,
  background?: {
    type: 'pattern' | 'image' | 'gradient' | 'color';
    value: string;
    opacity?: number;
  }
): string => {
  if (!background) return theme.colors.background.primary;
  
  switch (background.type) {
    case 'color':
      return background.value;
    case 'gradient':
      return background.value;
    case 'image':
    case 'pattern':
    default:
      return theme.colors.background.primary;
  }
};
