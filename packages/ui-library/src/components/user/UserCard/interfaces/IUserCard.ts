/**
 * UserCard Component Interfaces
 * 
 * Type definitions for UserCard component following atomic design principles.
 */

export interface IUserCardProps {
  /** User avatar URL */
  avatar?: string;
  /** User name */
  name: string;
  /** User email or subtitle */
  subtitle?: string;
  /** User status */
  status?: 'online' | 'offline' | 'away' | 'busy';
  /** Card variant */
  variant?: 'default' | 'compact' | 'detailed';
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS class */
  className?: string;
  /** Theme object */
  theme?: any;
}

export interface IUserCardState {
  isHovered: boolean;
  isFocused: boolean;
}
