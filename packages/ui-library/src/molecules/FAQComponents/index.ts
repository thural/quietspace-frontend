/**
 * FAQ Components - Molecule Components
 * 
 * Enterprise-grade FAQ components with accordion Q&A sections
 * and comprehensive search functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components
export { default as FAQ } from './FAQ';

// Type exports
export type {
  IFAQProps,
  IFAQState,
  FAQItemType,
  FAQItemStatus,
  FAQVariant,
  FAQSize,
  FAQSearchMode,
  FAQItem,
  FAQCategory,
  FAQConfig,
  IFAQItemProps,
  IFAQSearchProps,
  IFAQCategoryProps,
  IFAQAccordionProps,
  IFAQAccordionState,
  IFAQFilterProps
} from './interfaces/FAQComponents.types';

// Style exports
export {
  createFAQStyles,
  createFAQItemStyles,
  createFAQSearchStyles,
  createFAQCategoryStyles,
  createFAQAccordionStyles
} from './styles/FAQComponents.styles';
