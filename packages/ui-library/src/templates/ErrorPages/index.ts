/**
 * Error Pages - Template Components
 * 
 * Enterprise-grade error page layouts with 404, 500,
 * and maintenance page templates with search and suggestions.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main error page component
export { default as ErrorPage } from './ErrorPage';

// Specialized error page components
export { default as NotFoundErrorPage } from './NotFoundErrorPage';
export { default as ServerErrorPage } from './ServerErrorPage';
export { default as MaintenancePage } from './MaintenancePage';
export { default as ForbiddenErrorPage } from './ForbiddenErrorPage';
export { default as NetworkErrorPage } from './NetworkErrorPage';
export { default as ComingSoonPage } from './ComingSoonPage';

// Type exports
export type {
  IErrorPageProps,
  IErrorPageState,
  ErrorPageType,
  ErrorPageVariant,
  ErrorActionType,
  ErrorPageConfig,
  ErrorPageSuggestion,
  ErrorPageAction,
  IErrorPageSectionProps,
  IErrorIllustrationProps,
  IErrorSearchProps,
  IErrorSuggestionsProps,
  IErrorActionsProps
} from './interfaces/ErrorPages.types';

// Configuration exports
export { ERROR_PAGE_CONFIGS } from './interfaces/ErrorPages.types';

// Style exports
export {
  createErrorPageStyles,
  createErrorSectionStyles,
  createErrorIllustrationStyles,
  createErrorContentStyles,
  createErrorSearchStyles,
  createErrorSuggestionsStyles,
  createErrorActionsStyles,
  createErrorContactStyles
} from './styles/ErrorPages.styles';
