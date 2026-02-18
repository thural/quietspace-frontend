/**
 * UI Library Theme Utilities
 * 
 * Modern utility functions for theme integration and component styling
 * that work with UI library theme system.
 */

import { css } from '@emotion/react';

/**
 * Enhanced Theme interface for UI Library
 */
export interface EnhancedTheme {
  spacing: Record<string, string>;
  colors: {
    brand: Record<string, string>;
    semantic: Record<string, string>;
    [key: string]: any;
  };
  typography: {
    fontFamily: {
      sans: string[];
      serif: string[];
      mono: string[];
    };
    [key: string]: any;
  };
  radius: Record<string, string>;
  shadows: Record<string, string>;
  animation: {
    duration: Record<string, string>;
    easing: Record<string, string>;
  };
  breakpoints: Record<string, string>;
  border: Record<string, string>;
  size: Record<string, string>;
}

/**
 * Default theme fallback
 */
const defaultTheme: EnhancedTheme = {
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px'
  },
  colors: {
    brand: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e'
    },
    semantic: {
      primary: '#0ea5e9',
      secondary: '#64748b',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6'
    }
  },
  typography: {
    fontFamily: {
      sans: ['system-ui', '-apple-system', 'sans-serif'],
      serif: ['Georgia', 'serif'],
      mono: ['monospace']
    }
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px'
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
  },
  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms'
    },
    easing: {
      ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }
  },
  breakpoints: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  },
  border: {
    thin: '1px',
    medium: '2px',
    thick: '3px'
  },
  size: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px'
  }
};

export { defaultTheme };
export const getSpacing = (theme: EnhancedTheme | undefined, value?: string | number): string => {
  if (value === undefined || value === null) return '0';

  if (typeof value === 'string') {
    // Handle direct token references
    if (theme?.spacing[value as keyof typeof theme.spacing]) {
      return theme.spacing[value as keyof typeof theme.spacing];
    }
    return value;
  }

  return `${value}px`;
};

/**
 * Get color value from theme tokens or fallback
 */
export const getColor = (theme: EnhancedTheme | undefined, colorPath?: string): string => {
  if (!colorPath) return 'inherit';

  const currentTheme = theme || defaultTheme;

  // Handle brand colors (e.g., "brand.500")
  if (colorPath.startsWith('brand.')) {
    const shade = colorPath.split('.')[1];
    const brandColors = currentTheme.colors.brand;
    return brandColors[shade as unknown as keyof typeof brandColors] || colorPath;
  }

  // Handle semantic colors
  if (colorPath.startsWith('semantic.')) {
    const semanticType = colorPath.split('.')[1] as keyof typeof currentTheme.colors.semantic;
    return currentTheme.colors.semantic[semanticType] || colorPath;
  }

  // Handle direct color paths
  const parts = colorPath.split('.');
  let colorValue: any = currentTheme.colors;

  for (const part of parts) {
    if (colorValue && typeof colorValue === 'object' && part in colorValue) {
      colorValue = colorValue[part];
    } else {
      return colorPath; // Return original if path not found
    }
  }

  return typeof colorValue === 'string' ? colorValue : colorPath;
};

/**
 * Get typography value from theme tokens
 */
export const getTypography = (theme: EnhancedTheme | undefined, path?: string): any => {
  if (!path) return theme?.typography || defaultTheme.typography;

  const currentTheme = theme || defaultTheme;
  const parts = path.split('.');
  let typoValue: any = currentTheme.typography;

  for (const part of parts) {
    if (typoValue && typeof typoValue === 'object' && part in typoValue) {
      typoValue = typoValue[part];
    } else {
      return path;
    }
  }

  return typoValue || path;
};

/**
 * Get radius value from theme tokens
 */
export const getRadius = (theme: EnhancedTheme | undefined, size?: string): string => {
  if (!size) return theme?.radius.md || defaultTheme.radius.md;

  const currentTheme = theme || defaultTheme;
  if (currentTheme.radius[size as keyof typeof currentTheme.radius]) {
    return currentTheme.radius[size as keyof typeof currentTheme.radius];
  }

  return size;
};

/**
 * Get shadow value from theme tokens
 */
export const getShadow = (theme: EnhancedTheme | undefined, type?: string): string => {
  if (!type) return theme?.shadows.md || defaultTheme.shadows.md;

  const currentTheme = theme || defaultTheme;
  if (currentTheme.shadows[type as keyof typeof currentTheme.shadows]) {
    return currentTheme.shadows[type as keyof typeof currentTheme.shadows];
  }

  return currentTheme.shadows.md;
};

/**
 * Get border width value from theme tokens
 */
export const getBorderWidth = (theme: EnhancedTheme | undefined, width?: string): string => {
  if (!width) return '1px';

  if (width === '0') return '0';
  if (width === 'thin') return '1px';
  if (width === 'medium') return '2px';
  if (width === 'thick') return '3px';

  return width;
};

/**
 * Get component size from theme tokens
 */
export const getComponentSize = (theme: EnhancedTheme | undefined, component?: string, size?: string): string => {
  if (!component || !size) return theme?.size.md || defaultTheme.size.md;

  const currentTheme = theme || defaultTheme;

  // Component-specific size mappings
  const componentSizes: Record<string, Record<string, string>> = {
    avatar: {
      xs: '24px',
      sm: '32px',
      md: '40px',
      lg: '48px',
      xl: '64px'
    },
    button: {
      xs: '24px',
      sm: '32px',
      md: '40px',
      lg: '48px',
      xl: '56px'
    },
    input: {
      xs: '32px',
      sm: '40px',
      md: '48px',
      lg: '56px',
      xl: '64px'
    }
  };

  const sizes = componentSizes[component];
  if (sizes && sizes[size]) {
    return sizes[size];
  }

  // Fallback to theme size tokens
  if (currentTheme.size[size as keyof typeof currentTheme.size]) {
    return currentTheme.size[size as keyof typeof currentTheme.size];
  }

  return currentTheme.size.md;
};

/**
 * Get skeleton styles utility
 */
export const getSkeletonStyles = (theme: EnhancedTheme | undefined, variant?: string): Record<string, any> => {
  const currentTheme = theme || defaultTheme;

  return {
    base: css`
      background: ${getColor(currentTheme, 'background.secondary')};
      border-radius: ${getRadius(currentTheme, 'sm')};
      position: relative;
      overflow: hidden;
      
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
          90deg,
          ${getColor(currentTheme, 'background.secondary')} 25%,
          ${getColor(currentTheme, 'background.primary')} 50%,
          ${getColor(currentTheme, 'background.secondary')} 75%
        );
        animation: shimmer 1.5s infinite;
      }
    `,

    shimmer: css`
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `,

    text: css`
      height: ${getTypography(currentTheme, 'lineHeight.md')};
      margin: ${getSpacing(currentTheme, 'xs')} 0;
    `,

    avatar: css`
      width: ${getComponentSize(currentTheme, 'avatar', 'md')};
      height: ${getComponentSize(currentTheme, 'avatar', 'md')};
      border-radius: 50%;
    `,

    button: css`
      height: ${getComponentSize(currentTheme, 'button', 'md')};
      width: 120px;
    `
  };
};

/**
 * Get size-based spacing utility
 */
export const getSizeBasedSpacing = (theme: EnhancedTheme | undefined, size?: string): string => {
  const currentTheme = theme || defaultTheme;

  const sizeMap: Record<string, string> = {
    xs: currentTheme.spacing.xs,
    sm: currentTheme.spacing.sm,
    md: currentTheme.spacing.md,
    lg: currentTheme.spacing.lg,
    xl: currentTheme.spacing.xl
  };

  return sizeMap[size || 'md'] || currentTheme.spacing.md;
};

/**
 * Get transition value from theme animation tokens
 */
export const getTransition = (
  theme: EnhancedTheme | undefined,
  properties: string = 'all',
  duration?: string,
  easing?: string
): string => {
  const currentTheme = theme || defaultTheme;

  const durationValue = duration && currentTheme.animation.duration[duration as keyof typeof currentTheme.animation.duration]
    ? currentTheme.animation.duration[duration as keyof typeof currentTheme.animation.duration]
    : currentTheme.animation.duration.normal;

  const easingValue = easing && currentTheme.animation.easing[easing as keyof typeof currentTheme.animation.easing]
    ? currentTheme.animation.easing[easing as keyof typeof currentTheme.animation.easing]
    : currentTheme.animation.easing.ease;

  return `${properties} ${durationValue} ${easingValue}`;
};

/**
 * Get breakpoint value from theme tokens
 */
export const getBreakpoint = (theme: EnhancedTheme | undefined, size?: string): string => {
  if (!size) return theme?.breakpoints.md || defaultTheme.breakpoints.md;

  const currentTheme = theme || defaultTheme;
  if (currentTheme.breakpoints[size as keyof typeof currentTheme.breakpoints]) {
    return currentTheme.breakpoints[size as keyof typeof currentTheme.breakpoints];
  }

  return size;
};
