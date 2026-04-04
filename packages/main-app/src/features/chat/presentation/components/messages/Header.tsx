/**
 * Header Component Re-Export Compatibility Layer
 * 
 * Maintains backward compatibility while providing enhanced features
 * from the UI-Library Header component.
 * 
 * @author QuietSpace Frontend Team
 * @version 4.1.0 - Enhanced with UI-Library integration
 */

// Re-export enhanced Header from UI-Library
export {
  Header,
  BaseHeader,
  InteractiveHeader,
  type IHeaderProps,
  type IBaseHeaderProps,
  type IInteractiveHeaderProps,
  type HeaderVariant,
  type HeaderSize,
  type IAvatarConfig,
  type IActionConfig
} from '@quiet-space/ui-library';

// Legacy exports for backward compatibility
export type { IChatHeadlineProps } from './ChatHeadline';
