/**
 * Shared Component State Interface
 * 
 * Base state interface for all shared UI components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/**
 * Shared component state interface
 */
export interface ISharedComponentState {
  /** Component mounted state */
  mounted?: boolean;
  /** Error state */
  error?: Error | null;
  /** Loading state */
  loading?: boolean;
  /** Additional shared state */
  [key: string]: any;
}
