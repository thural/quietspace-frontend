/**
 * Button Web Styles
 *
 * Web-specific styling using css.create() from react-strict-dom.
 * Enhanced with pseudo-classes, media queries, and web-specific optimizations.
 * Follows the styling boundary rule: only css.create() in .web.tsx files.
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Web button styles using css.create()
 * 
 * Note: Enhanced with web-specific features:
 * - Pseudo-classes (:hover, :focus, :active)
 * - Media queries for responsive design
 * - CSS transitions and transforms
 * - Web-specific accessibility features
 */
export const createWebStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base button styles
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.sm,
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '1.2',
    textDecoration: 'none',
    transition: 'all 0.15s ease',
    outline: 'none',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
    position: 'relative',
    overflow: 'hidden',
  },

  // Variant styles with enhanced web features
  primary: {
    backgroundColor: {
      default: '#007bff',
      ':hover': '#0056b3',
      ':active': '#004085',
      ':focus': '#0056b3',
    },
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
    ':hover': {
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.16), 0 2px 4px rgba(0, 0, 0, 0.32)',
    },
  },

  secondary: {
    backgroundColor: {
      default: '#6c757d',
      ':hover': '#545b62',
      ':active': '#4e555b',
      ':focus': '#545b62',
    },
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
    ':hover': {
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.16), 0 2px 4px rgba(0, 0, 0, 0.32)',
    },
  },

  outline: {
    backgroundColor: {
      default: 'transparent',
      ':hover': '#007bff',
      ':active': '#0056b3',
      ':focus': '#007bff',
    },
    color: {
      default: '#007bff',
      ':hover': '#ffffff',
      ':active': '#ffffff',
      ':focus': '#ffffff',
    },
    border: '1px solid #007bff',
    boxShadow: 'none',
    ':hover': {
      boxShadow: '0 1px 3px rgba(0, 123, 255, 0.3)',
    },
  },

  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': '#f8f9fa',
      ':active': '#e9ecef',
      ':focus': '#f8f9fa',
    },
    color: '#6c757d',
    border: '1px solid transparent',
    boxShadow: 'none',
    ':hover': {
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    },
  },

  // Size styles with responsive design
  sm: {
    padding: '4px 8px',
    fontSize: '12px',
    lineHeight: '1.25',
    minHeight: '28px',
    '@media (max-width: 768px)': {
      padding: '6px 10px',
      fontSize: '13px',
    },
  },

  md: {
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.2',
    minHeight: '36px',
    '@media (max-width: 768px)': {
      padding: '10px 18px',
      fontSize: '15px',
    },
  },

  lg: {
    padding: '12px 24px',
    fontSize: '16px',
    lineHeight: '1.25',
    minHeight: '44px',
    '@media (max-width: 768px)': {
      padding: '14px 26px',
      fontSize: '17px',
    },
  },

  // State styles with web enhancements
  disabled: {
    opacity: '0.5',
    cursor: 'not-allowed',
    pointerEvents: 'none',
    ':hover': {
      opacity: '0.5',
      cursor: 'not-allowed',
      transform: 'none',
    },
  },

  pressed: {
    opacity: '0.8',
    transform: 'scale(0.98)',
    transition: 'transform 0.1s ease',
  },

  focused: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '#007bff',
    outlineOffset: '2px',
  },

  // Web-specific ripple effect
  '::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '0',
    height: '0',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    transform: 'translate(-50%, -50%)',
    transition: 'width 0.6s, height 0.6s',
  },

  ':active::after': {
    width: '300px',
    height: '300px',
  },
});

/**
 * Dynamic styles for runtime customization
 * Still uses css.create() - no other styling methods
 */
export const dynamicWebStyles = css.create({
  customBackgroundColor: (color: string) => ({ backgroundColor: color }),
  customTextColor: (color: string) => ({ color: color }),
  customPadding: (padding: string) => ({ padding: padding }),
  customBorderRadius: (radius: string) => ({ borderRadius: radius }),
  withOpacity: (opacity: number) => ({ opacity: opacity }),
  withTransform: (transform: string) => ({ transform: transform }),
  withShadow: (shadow: string) => ({ boxShadow: shadow }),
  withTransition: (transition: string) => ({ transition: transition }),
});
