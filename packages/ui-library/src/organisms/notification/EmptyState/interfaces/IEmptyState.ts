/**
 * Empty State Interfaces
 */

/**
 * Empty State Props
 */
export interface IEmptyStateProps {
  /** Theme tokens */
  theme: import('@quiet-space/core-theming').ThemeTokens;
  
  /** Type of empty state */
  type: 'empty' | 'loading' | 'error';
  
  /** Icon to display */
  icon?: React.ReactNode;
  
  /** Title text */
  title?: string;
  
  /** Description text */
  description?: string;
  
  /** Action button text */
  actionText?: string;
  
  /** Action button handler */
  onAction?: () => void;
  
  /** Additional className */
  className?: string;
  
  /** Test ID */
  testId?: string;
}
