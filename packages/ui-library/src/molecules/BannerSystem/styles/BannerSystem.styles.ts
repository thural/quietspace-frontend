/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  BannerType, 
  BannerVariant,
  BannerSize,
  BannerPosition,
  BannerAnimation 
} from '../interfaces/BannerSystem.types';

/**
 * Creates banner container styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Banner container configuration options
 * @returns {string} CSS class name
 */
export const createBannerContainerStyles = (
  theme: ThemeTokens,
  options: {
    position?: BannerPosition;
    variant?: BannerVariant;
    size?: BannerSize;
    sticky?: boolean;
    zIndex?: number;
  } = {}
): string => css`
  /* Banner container */
  position: ${options.position === 'floating' ? 'fixed' : 'relative'};
  z-index: ${options.zIndex || 1000};
  
  /* Position styles */
  ${options.position === 'top' && css`
    top: 0;
    left: 0;
    right: 0;
  `}
  
  ${options.position === 'bottom' && css`
    bottom: 0;
    left: 0;
    right: 0;
  `}
  
  ${options.position === 'left' && css`
    top: 0;
    left: 0;
    bottom: 0;
    width: 300px;
  `}
  
  ${options.position === 'right' && css`
    top: 0;
    right: 0;
    bottom: 0;
    width: 300px;
  `}
  
  ${options.position === 'center' && css`
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 600px;
    width: 90%;
  `}
  
  ${options.position === 'floating' && css`
    top: ${theme.spacing.lg};
    right: ${theme.spacing.lg};
    max-width: 400px;
    width: 100%;
  `}
  
  /* Sticky positioning */
  ${options.sticky && css`
    position: sticky;
  `}
`;

/**
 * Creates banner styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Banner configuration options
 * @returns {string} CSS class name
 */
export const createBannerStyles = (
  theme: ThemeTokens,
  options: {
    type?: BannerType;
    variant?: BannerVariant;
    size?: BannerSize;
    animated?: boolean;
    animation?: BannerAnimation;
    showIcon?: boolean;
    showActions?: boolean;
    showClose?: boolean;
    showProgress?: boolean;
    fullWidth?: boolean;
  } = {}
): string => css`
  /* Banner container */
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${getBannerPadding(options.size || 'md')};
  border-radius: ${theme.radius.md};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  /* Full width */
  ${options.fullWidth && css`
    width: 100%;
  `}
  
  /* Variant styles */
  ${options.variant === 'solid' && css`
    background: ${getBannerBackgroundColor(theme, options.type || 'info')};
    color: ${getBannerTextColor(theme, options.type || 'info')};
    border: none;
  `}
  
  ${options.variant === 'outline' && css`
    background: transparent;
    color: ${getBannerTextColor(theme, options.type || 'info')};
    border: 2px solid ${getBannerBackgroundColor(theme, options.type || 'info')};
  `}
  
  ${options.variant === 'minimal' && css`
    background: ${getBannerBackgroundColor(theme, options.type || 'info')}20;
    color: ${getBannerTextColor(theme, options.type || 'info')};
    border: none;
  `}
  
  ${options.variant === 'elevated' && css`
    background: ${getBannerBackgroundColor(theme, options.type || 'info')};
    color: ${getBannerTextColor(theme, options.type || 'info')};
    border: none;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  `}
  
  ${options.variant === 'default' && css`
    background: ${getBannerBackgroundColor(theme, options.type || 'info')};
    color: ${getBannerTextColor(theme, options.type || 'info')};
    border: 1px solid ${getBannerBorderColor(theme, options.type || 'info')};
  `}
  
  /* Size variations */
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.sm};
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.lg} ${theme.spacing.xl};
    font-size: ${theme.typography.fontSize.lg};
  `}
  
  /* Animation styles */
  ${options.animated && css`
    &.entering {
      animation: ${getBannerAnimation(options.animation || 'slide')} ${options.animationDuration || 300}ms ease-out;
    }
    
    &.exiting {
      animation: ${getBannerAnimation(options.animation || 'slide')} ${options.animationDuration || 300}ms ease-in reverse;
    }
  `}
  
  /* Banner content */
  .banner-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
    min-width: 0;
  }
  
  /* Banner icon */
  ${options.showIcon && css`
    .banner-icon {
      flex-shrink: 0;
      font-size: ${getBannerIconSize(options.size || 'md')};
      color: ${getBannerIconColor(theme, options.type || 'info')};
    }
  `}
  
  /* Banner text */
  .banner-title {
    font-size: ${theme.typography.fontSize.md};
    font-weight: ${theme.typography.fontWeight.semibold};
    margin: 0;
    line-height: 1.3;
  }
  
  .banner-message {
    font-size: ${theme.typography.fontSize.sm};
    line-height: 1.4;
    margin: 0;
  }
  
  .banner-description {
    font-size: ${theme.typography.fontSize.sm};
    color: ${getBannerSecondaryTextColor(theme, options.type || 'info')};
    line-height: 1.4;
    margin: 0;
  }
  
  /* Banner actions */
  ${options.showActions && css`
    .banner-actions {
      display: flex;
      gap: ${theme.spacing.sm};
      margin-top: ${theme.spacing.sm};
      
      .action-button {
        background: none;
        border: 1px solid ${getBannerTextColor(theme, options.type || 'info')};
        color: ${getBannerTextColor(theme, options.type || 'info')};
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        border-radius: ${theme.radius.sm};
        cursor: pointer;
        transition: all 0.2s ease;
        font-size: ${theme.typography.fontSize.sm};
        font-weight: ${theme.typography.fontWeight.medium};
        
        &:hover {
          background: ${getBannerTextColor(theme, options.type || 'info')};
          color: ${getBannerBackgroundColor(theme, options.type || 'info')};
        }
        
        &.primary {
          background: ${getBannerTextColor(theme, options.type || 'info')};
          color: ${getBannerBackgroundColor(theme, options.type || 'info')};
          
          &:hover {
            opacity: 0.8;
          }
        }
      }
    }
  `}
  
  /* Close button */
  ${options.showClose && css`
    .banner-close {
      flex-shrink: 0;
      background: none;
      border: none;
      color: ${getBannerSecondaryTextColor(theme, options.type || 'info')};
      cursor: pointer;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      font-size: ${theme.typography.fontSize.sm};
      
      &:hover {
        background: rgba(0, 0, 0, 0.1);
        color: ${getBannerTextColor(theme, options.type || 'info')};
      }
    }
  `}
  
  /* Progress bar */
  ${options.showProgress && css`
    .banner-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
      overflow: hidden;
      
      .progress-fill {
        height: 100%;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
        transition: width 0.1s linear;
      }
    }
  `}
`;

/**
 * Creates notification banner styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Notification banner configuration options
 * @returns {string} CSS class name
 */
export const createNotificationBannerStyles = (
  theme: ThemeTokens,
  options: {
    type?: BannerType;
    variant?: BannerVariant;
    size?: BannerSize;
  } = {}
): string => css`
  /* Notification banner specific styles */
  .notification-banner {
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing.md};
    
    .notification-icon {
      flex-shrink: 0;
      font-size: 1.25rem;
      margin-top: 2px;
    }
    
    .notification-content {
      flex: 1;
    }
    
    .notification-title {
      font-weight: ${theme.typography.fontWeight.semibold};
      margin-bottom: ${theme.spacing.xs};
    }
    
    .notification-message {
      line-height: 1.4;
    }
  }
`;

/**
 * Creates promotion banner styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Promotion banner configuration options
 * @returns {string} CSS class name
 */
export const createPromotionBannerStyles = (
  theme: ThemeTokens,
  options: {
    hasImage?: boolean;
    variant?: BannerVariant;
    size?: BannerSize;
  } = {}
): string => css`
  /* Promotion banner specific styles */
  .promotion-banner {
    ${options.hasImage && css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.lg};
    `}
    
    .promotion-image {
      flex-shrink: 0;
      width: 80px;
      height: 80px;
      border-radius: ${theme.radius.md};
      object-fit: cover;
    }
    
    .promotion-content {
      flex: 1;
      
      .promotion-title {
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.bold};
        margin-bottom: ${theme.spacing.sm};
      }
      
      .promotion-description {
        color: ${theme.colors.text.secondary};
        margin-bottom: ${theme.spacing.md};
      }
    }
  }
`;

/**
 * Creates announcement banner styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Announcement banner configuration options
 * @returns {string} CSS class name
 */
export const createAnnouncementBannerStyles = (
  theme: ThemeTokens,
  options: {
    hasAuthor?: boolean;
    variant?: BannerVariant;
    size?: BannerSize;
  } = {}
): string => css`
  /* Announcement banner specific styles */
  .announcement-banner {
    .announcement-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: ${theme.spacing.sm};
      
      .announcement-title {
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.bold};
      }
      
      .announcement-date {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
      }
    }
    
    ${options.hasAuthor && css`
      .announcement-author {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        margin-bottom: ${theme.spacing.md};
        
        .author-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .author-info {
          .author-name {
            font-weight: ${theme.typography.fontWeight.medium};
          }
          
          .author-role {
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
          }
        }
      }
    `}
  }
`;

/* Utility functions */
const getBannerPadding = (size: BannerSize): string => {
  const paddingMap: Record<BannerSize, string> = {
    sm: '0.75rem 1rem',
    md: '1rem 1.5rem',
    lg: '1.25rem 2rem'
  };
  return paddingMap[size] || paddingMap.md;
};

const getBannerBackgroundColor = (theme: ThemeTokens, type: BannerType): string => {
  const colorMap: Record<BannerType, string> = {
    info: theme.colors.brand?.['500'] || '#3b82f6',
    success: theme.colors.semantic?.success || '#10b981',
    warning: theme.colors.semantic?.warning || '#f59e0b',
    error: theme.colors.semantic?.error || '#ef4444',
    promotion: theme.colors.brand?.['600'] || '#2563eb',
    announcement: theme.colors.brand?.['700'] || '#1d4ed8',
    notification: theme.colors.brand?.['500'] || '#3b82f6'
  };
  return colorMap[type] || colorMap.info;
};

const getBannerTextColor = (theme: ThemeTokens, type: BannerType): string => {
  const colorMap: Record<BannerType, string> = {
    info: theme.colors.text.inverse || '#ffffff',
    success: theme.colors.text.inverse || '#ffffff',
    warning: theme.colors.text.inverse || '#ffffff',
    error: theme.colors.text.inverse || '#ffffff',
    promotion: theme.colors.text.inverse || '#ffffff',
    announcement: theme.colors.text.inverse || '#ffffff',
    notification: theme.colors.text.inverse || '#ffffff'
  };
  return colorMap[type] || colorMap.info;
};

const getBannerBorderColor = (theme: ThemeTokens, type: BannerType): string => {
  const colorMap: Record<BannerType, string> = {
    info: theme.colors.brand?.['500'] || '#3b82f6',
    success: theme.colors.semantic?.success || '#10b981',
    warning: theme.colors.semantic?.warning || '#f59e0b',
    error: theme.colors.semantic?.error || '#ef4444',
    promotion: theme.colors.brand?.['600'] || '#2563eb',
    announcement: theme.colors.brand?.['700'] || '#1d4ed8',
    notification: theme.colors.brand?.['500'] || '#3b82f6'
  };
  return colorMap[type] || colorMap.info;
};

const getBannerSecondaryTextColor = (theme: ThemeTokens, type: BannerType): string => {
  const colorMap: Record<BannerType, string> = {
    info: 'rgba(255, 255, 255, 0.8)',
    success: 'rgba(255, 255, 255, 0.8)',
    warning: 'rgba(255, 255, 255, 0.8)',
    error: 'rgba(255, 255, 255, 0.8)',
    promotion: 'rgba(255, 255, 255, 0.8)',
    announcement: 'rgba(255, 255, 255, 0.8)',
    notification: 'rgba(255, 255, 255, 0.8)'
  };
  return colorMap[type] || colorMap.info;
};

const getBannerIconColor = (theme: ThemeTokens, type: BannerType): string => {
  const colorMap: Record<BannerType, string> = {
    info: theme.colors.brand?.['500'] || '#3b82f6',
    success: theme.colors.semantic?.success || '#10b981',
    warning: theme.colors.semantic?.warning || '#f59e0b',
    error: theme.colors.semantic?.error || '#ef4444',
    promotion: theme.colors.brand?.['600'] || '#2563eb',
    announcement: theme.colors.brand?.['700'] || '#1d4ed8',
    notification: theme.colors.brand?.['500'] || '#3b82f6'
  };
  return colorMap[type] || colorMap.info;
};

const getBannerIconSize = (size: BannerSize): string => {
  const sizeMap: Record<BannerSize, string> = {
    sm: '1rem',
    md: '1.25rem',
    lg: '1.5rem'
  };
  return sizeMap[size] || sizeMap.md;
};

const getBannerAnimation = (animation: BannerAnimation): string => {
  const animationMap: Record<BannerAnimation, string> = {
    slide: 'bannerSlideIn',
    fade: 'bannerFadeIn',
    bounce: 'bannerBounceIn',
    scale: 'bannerScaleIn',
    none: 'none'
  };
  return animationMap[animation] || animationMap.slide;
};
