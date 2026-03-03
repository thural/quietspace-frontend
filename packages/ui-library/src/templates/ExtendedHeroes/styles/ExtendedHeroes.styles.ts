/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ExtendedHeroType, 
  ExtendedHeroVariant,
  ExtendedHeroSize,
  ExtendedHeroAlignment
} from '../interfaces/ExtendedHeroes.types';

/**
 * Creates extended hero styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Extended hero configuration options
 * @returns {string} CSS class name
 */
export const createExtendedHeroStyles = (
  theme: ThemeTokens,
  options: {
    type?: ExtendedHeroType;
    variant?: ExtendedHeroVariant;
    size?: ExtendedHeroSize;
    alignment?: ExtendedHeroAlignment;
    backgroundImage?: string;
    backgroundColor?: string;
    overlayOpacity?: number;
    fullHeight?: boolean;
  } = {}
): string => css`
  /* Extended hero container */
  position: relative;
  display: flex;
  align-items: center;
  justify-content: ${options.alignment === 'center' ? 'center' : options.alignment === 'right' ? 'flex-end' : 'flex-start'};
  padding: ${getHeroPadding(options.size || 'md')};
  min-height: ${options.fullHeight ? '100vh' : getHeroHeight(options.size || 'md')};
  background: ${getHeroBackground(theme, options.variant || 'primary', options.backgroundColor, options.backgroundImage)};
  color: ${getHeroTextColor(theme, options.variant || 'primary')};
  overflow: hidden;
  transition: all 0.3s ease;
  
  /* Background image */
  ${options.backgroundImage && css`
    background-image: url(${options.backgroundImage});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, ${options.overlayOpacity || 0.4});
      z-index: 1;
    }
    
    > * {
      position: relative;
      z-index: 2;
    }
  `}
  
  /* Type variations */
  ${options.type === 'split' && css`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ${theme.spacing.xl};
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.lg};
    }
  `}
  
  ${options.type === 'video' && css`
    position: relative;
    
    .hero-video {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
    }
    
    .hero-content {
      position: relative;
      z-index: 2;
    }
  `}
  
  ${options.type === 'illustration' && css`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ${theme.spacing.xl};
    align-items: center;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.lg};
    }
  `}
  
  ${options.type === 'form' && css`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ${theme.spacing.xl};
    align-items: center;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.lg};
    }
  `}
  
  /* Variant styles */
  ${options.variant === 'dark' && css`
    background: ${theme.colors.background.inverse || '#1a1a1a'};
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'light' && css`
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
  `}
  
  ${options.variant === 'gradient' && css`
    background: linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#3b82f6'}, ${theme.colors.brand?.['600'] || '#2563eb'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'overlay' && css`
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(37, 99, 235, 0.1));
      z-index: 1;
    }
  `}
  
  /* Size variations */
  ${options.size === 'xs' && css`
    padding: ${theme.spacing.xl} ${theme.spacing.lg};
    min-height: 300px;
  `}
  
  ${options.size === 'sm' && css`
    padding: ${theme.spacing['2xl']} ${theme.spacing.xl};
    min-height: 400px;
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
    min-height: 600px;
  `}
  
  ${options.size === 'xl' && css`
    padding: ${theme.spacing['6xl']} ${theme.spacing['3xl']};
    min-height: 800px;
  `}
`;

/**
 * Creates hero content styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Hero content configuration options
 * @returns {string} CSS class name
 */
export const createHeroContentStyles = (
  theme: ThemeTokens,
  options: {
    alignment?: ExtendedHeroAlignment;
    maxWidth?: string;
  } = {}
): string => css`
  /* Hero content container */
  max-width: ${options.maxWidth || '600px'};
  text-align: ${options.alignment === 'center' ? 'center' : options.alignment === 'right' ? 'right' : 'left'};
  
  .hero-title {
    font-size: ${theme.typography.fontSize['4xl']};
    font-weight: ${theme.typography.fontWeight.bold};
    line-height: 1.2;
    margin-bottom: ${theme.spacing.lg};
    color: inherit;
  }
  
  .hero-subtitle {
    font-size: ${theme.typography.fontSize.xl};
    font-weight: ${theme.typography.fontWeight.medium};
    line-height: 1.4;
    margin-bottom: ${theme.spacing.md};
    color: inherit;
    opacity: 0.9;
  }
  
  .hero-description {
    font-size: ${theme.typography.fontSize.md};
    line-height: 1.6;
    margin-bottom: ${theme.spacing.xl};
    color: inherit;
    opacity: 0.8;
  }
  
  .hero-actions {
    display: flex;
    gap: ${theme.spacing.md};
    flex-wrap: wrap;
    justify-content: ${options.alignment === 'center' ? 'center' : options.alignment === 'right' ? 'flex-end' : 'flex-start'};
  }
`;

/**
 * Creates hero form styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Hero form configuration options
 * @returns {string} CSS class name
 */
export const createHeroFormStyles = (
  theme: ThemeTokens,
  options: {
    background?: string;
    maxWidth?: string;
  } = {}
): string => css`
  /* Hero form container */
  background: ${options.background || theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  padding: ${theme.spacing.xl};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  max-width: ${options.maxWidth || '400px'};
  
  .form-title {
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    margin-bottom: ${theme.spacing.lg};
    color: ${theme.colors.text.primary};
  }
  
  .form-field {
    margin-bottom: ${theme.spacing.md};
    
    label {
      display: block;
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      margin-bottom: ${theme.spacing.xs};
      color: ${theme.colors.text.primary};
    }
    
    input,
    textarea,
    select {
      width: 100%;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.primary};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.sm};
      transition: all 0.2s ease;
      
      &:focus {
        outline: none;
        border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }
    }
    
    textarea {
      resize: vertical;
      min-height: 100px;
    }
  }
  
  .form-submit {
    width: 100%;
    padding: ${theme.spacing.md};
    background: ${theme.colors.brand?.['500'] || '#3b82f6'};
    color: ${theme.colors.text.inverse || '#ffffff'};
    border: none;
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.md};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.brand?.['600'] || '#2563eb'};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
`;

/**
 * Creates hero illustration styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Hero illustration configuration options
 * @returns {string} CSS class name
 */
export const createHeroIllustrationStyles = (
  theme: ThemeTokens,
  options: {
    position?: 'left' | 'right' | 'top' | 'bottom';
    animated?: boolean;
  } = {}
): string => css`
  /* Hero illustration container */
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  ${options.animated && css`
    animation: float 6s ease-in-out infinite;
  `}
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  .illustration-image {
    max-width: 100%;
    height: auto;
    object-fit: contain;
  }
`;

/* Utility functions */
const getHeroPadding = (size: ExtendedHeroSize): string => {
  const paddingMap: Record<ExtendedHeroSize, string> = {
    xs: '3rem 2rem',
    sm: '4rem 3rem',
    md: '6rem 4rem',
    lg: '8rem 6rem',
    xl: '10rem 8rem'
  };
  return paddingMap[size] || paddingMap.md;
};

const getHeroHeight = (size: ExtendedHeroSize): string => {
  const heightMap: Record<ExtendedHeroSize, string> = {
    xs: '300px',
    sm: '400px',
    md: '500px',
    lg: '600px',
    xl: '800px'
  };
  return heightMap[size] || heightMap.md;
};

const getHeroBackground = (
  theme: ThemeTokens, 
  variant: ExtendedHeroVariant, 
  backgroundColor?: string, 
  backgroundImage?: string
): string => {
  if (backgroundImage) {
    return `url(${backgroundImage})`;
  }
  
  if (backgroundColor) {
    return backgroundColor;
  }
  
  const backgroundMap: Record<ExtendedHeroVariant, string> = {
    primary: theme.colors.brand?.['500'] || '#3b82f6',
    secondary: theme.colors.background.secondary,
    dark: theme.colors.background.inverse || '#1a1a1a',
    light: theme.colors.background.primary,
    gradient: `linear-gradient(135deg, ${theme.colors.brand?.['500'] || '#3b82f6'}, ${theme.colors.brand?.['600'] || '#2563eb'})`,
    overlay: theme.colors.background.primary
  };
  return backgroundMap[variant] || backgroundMap.primary;
};

const getHeroTextColor = (theme: ThemeTokens, variant: ExtendedHeroVariant): string => {
  const colorMap: Record<ExtendedHeroVariant, string> = {
    primary: theme.colors.text.inverse || '#ffffff',
    secondary: theme.colors.text.primary,
    dark: theme.colors.text.inverse || '#ffffff',
    light: theme.colors.text.primary,
    gradient: theme.colors.text.inverse || '#ffffff',
    overlay: theme.colors.text.primary
  };
  return colorMap[variant] || colorMap.primary;
};
