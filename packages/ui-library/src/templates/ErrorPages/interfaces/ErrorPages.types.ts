/**
 * Error Page Layouts Interfaces
 * 
 * TypeScript interfaces for error page layout components
 * with 404, 500, and maintenance page templates.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Error page types
 */
export type ErrorPageType = '404' | '500' | 'maintenance' | 'custom';

/**
 * Error page layout variants
 */
export type ErrorPageVariant = 'default' | 'minimal' | 'illustrated' | 'detailed';

/**
 * Error action types
 */
export type ErrorActionType = 'primary' | 'secondary' | 'link' | 'icon';

/**
 * Error page configuration
 */
export interface ErrorPageConfig {
  /** Error page type */
  type: ErrorPageType;
  
  /** Error page variant */
  variant?: ErrorPageVariant;
  
  /** Error title */
  title?: string;
  
  /** Error subtitle */
  subtitle?: string;
  
  /** Error description */
  description?: string;
  
  /** Error code */
  code?: string | number;
  
  /** Error details */
  details?: string;
  
  /** Error icon or illustration */
  illustration?: ReactNode;
  
  /** Background pattern or image */
  background?: {
    type: 'pattern' | 'image' | 'gradient' | 'color';
    value: string;
    opacity?: number;
  };
  
  /** Show search functionality */
  showSearch?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Show suggested links */
  showSuggestions?: boolean;
  
  /** Suggested links */
  suggestions?: ErrorPageSuggestion[];
  
  /** Error actions */
  actions?: ErrorPageAction[];
  
  /** Contact information */
  contact?: {
    email?: string;
    phone?: string;
    supportUrl?: string;
    helpText?: string;
  };
  
  /** Footer content */
  footer?: ReactNode;
  
  /** Custom content */
  customContent?: ReactNode;
}

/**
 * Error page suggestion
 */
export interface ErrorPageSuggestion {
  /** Suggestion ID */
  id: string;
  /** Suggestion title */
  title: string;
  /** Suggestion description */
  description?: string;
  /** Suggestion URL */
  url: string;
  /** Suggestion icon */
  icon?: ReactNode;
  /** Suggestion category */
  category?: string;
  /** External link indicator */
  external?: boolean;
}

/**
 * Error page action
 */
export interface ErrorPageAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action type */
  type?: ErrorActionType;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Action URL */
  url?: string;
  /** Action icon */
  icon?: ReactNode;
  /** Action onClick handler */
  onClick?: () => void;
  /** Action is external */
  external?: boolean;
  /** Action is disabled */
  disabled?: boolean;
  /** Action is loading */
  loading?: boolean;
}

/**
 * Error page props
 */
export interface IErrorPageProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Error page configuration */
  config: ErrorPageConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Search handler */
  onSearch?: (query: string) => void;
  
  /** Action click handler */
  onActionClick?: (action: ErrorPageAction) => void;
  
  /** Suggestion click handler */
  onSuggestionClick?: (suggestion: ErrorPageSuggestion) => void;
}

/**
 * Error page state
 */
export interface IErrorPageState {
  /** Search query */
  searchQuery: string;
  /** Search is active */
  searchActive: boolean;
  /** Search results */
  searchResults: ErrorPageSuggestion[];
  /** Search is loading */
  searchLoading: boolean;
}

/**
 * Error page section props
 */
export interface IErrorPageSectionProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Section variant */
  variant?: 'default' | 'centered' | 'split';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Section content */
  children: ReactNode;
}

/**
 * Error illustration component props
 */
export interface IErrorIllustrationProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Error type */
  errorType: ErrorPageType;
  
  /** Illustration variant */
  variant?: 'default' | 'minimal' | 'animated';
  
  /** Custom illustration */
  custom?: ReactNode;
  
  /** Illustration size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Error search component props
 */
export interface IErrorSearchProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Current search query */
  value?: string;
  
  /** Search suggestions */
  suggestions?: ErrorPageSuggestion[];
  
  /** Search is loading */
  loading?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Search handler */
  onSearch: (query: string) => void;
  
  /** Suggestion click handler */
  onSuggestionClick?: (suggestion: ErrorPageSuggestion) => void;
}

/**
 * Error suggestions component props
 */
export interface IErrorSuggestionsProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Suggestions list */
  suggestions: ErrorPageSuggestion[];
  
  /** Suggestions title */
  title?: string;
  
  /** Layout variant */
  layout?: 'grid' | 'list' | 'cards';
  
  /** Maximum suggestions to show */
  maxSuggestions?: number;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Suggestion click handler */
  onSuggestionClick: (suggestion: ErrorPageSuggestion) => void;
}

/**
 * Error actions component props
 */
export interface IErrorActionsProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Actions list */
  actions: ErrorPageAction[];
  
  /** Layout variant */
  layout?: 'horizontal' | 'vertical' | 'stacked';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Action click handler */
  onActionClick: (action: ErrorPageAction) => void;
}

/**
 * Predefined error page configurations
 */
export const ERROR_PAGE_CONFIGS = {
  '404': {
    type: '404' as ErrorPageType,
    title: 'Page Not Found',
    subtitle: 'Oops! The page you\'re looking for doesn\'t exist.',
    description: 'The page you are trying to access might have been removed, had its name changed, or is temporarily unavailable.',
    code: '404',
    showSearch: true,
    showSuggestions: true,
    suggestions: [
      {
        id: 'home',
        title: 'Go to Homepage',
        description: 'Return to the main page',
        url: '/',
        icon: '🏠'
      },
      {
        id: 'search',
        title: 'Search',
        description: 'Find what you\'re looking for',
        url: '/search',
        icon: '🔍'
      },
      {
        id: 'help',
        title: 'Help Center',
        description: 'Get help and support',
        url: '/help',
        icon: '💬'
      }
    ],
    actions: [
      {
        id: 'home',
        label: 'Go Home',
        type: 'primary',
        url: '/',
        icon: '🏠'
      },
      {
        id: 'back',
        label: 'Go Back',
        type: 'secondary',
        onClick: () => window.history.back(),
        icon: '←'
      }
    ]
  },
  '500': {
    type: '500' as ErrorPageType,
    title: 'Server Error',
    subtitle: 'Something went wrong on our end.',
    description: 'We\'re experiencing technical difficulties and our team has been notified. Please try again in a few moments.',
    code: '500',
    showSearch: false,
    showSuggestions: true,
    suggestions: [
      {
        id: 'refresh',
        title: 'Refresh Page',
        description: 'Try reloading the page',
        url: '',
        icon: '🔄'
      },
      {
        id: 'home',
        title: 'Go to Homepage',
        description: 'Return to the main page',
        url: '/',
        icon: '🏠'
      },
      {
        id: 'status',
        title: 'System Status',
        description: 'Check our service status',
        url: '/status',
        icon: '📊'
      }
    ],
    actions: [
      {
        id: 'refresh',
        label: 'Refresh',
        type: 'primary',
        onClick: () => window.location.reload(),
        icon: '🔄'
      },
      {
        id: 'home',
        label: 'Go Home',
        type: 'secondary',
        url: '/',
        icon: '🏠'
      }
    ],
    contact: {
      email: 'support@example.com',
      helpText: 'If the problem persists, please contact our support team.'
    }
  },
  'maintenance': {
    type: 'maintenance' as ErrorPageType,
    title: 'Under Maintenance',
    subtitle: 'We\'re currently working on improvements.',
    description: 'Our system is temporarily down for scheduled maintenance. We\'ll be back shortly with better features and performance.',
    code: '503',
    showSearch: false,
    showSuggestions: true,
    suggestions: [
      {
        id: 'notify',
        title: 'Get Notified',
        description: 'Receive an email when we\'re back',
        url: '/notify',
        icon: '📧'
      },
      {
        id: 'status',
        title: 'Live Status',
        description: 'Check maintenance progress',
        url: '/status',
        icon: '📊'
      }
    ],
    actions: [
      {
        id: 'notify',
        label: 'Notify Me',
        type: 'primary',
        url: '/notify',
        icon: '📧'
      }
    ],
    contact: {
      helpText: 'For urgent matters, please contact our support team.'
    }
  }
} as const;
