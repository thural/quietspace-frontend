// Re-export enhanced BaseClassComponent from UI-Library
// Maintains backward compatibility while providing enhanced features

export {
  BaseClassComponent,
  DiAwareClassComponent,
  QueryClassComponent,
  BaseClassComponentWithGetters,
  type IBaseComponentProps,
  type IBaseComponentState,
  type QueryOptions,
  type QueryState
} from '@quiet-space/ui-library';

// Legacy exports for backward compatibility
export type { Container } from '@quiet-space/core-dependency-injection';
