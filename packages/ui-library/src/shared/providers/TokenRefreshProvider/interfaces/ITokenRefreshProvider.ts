/**
 * TokenRefreshProvider Component Interfaces
 */

import { EnterpriseTokenRefreshManager } from '@quiet-space/core-authentication';
import { IBaseComponentProps, IBaseComponentState } from '../../base/BaseClassComponent';

/**
 * TokenRefreshProvider Props
 */
export interface ITokenRefreshProviderProps extends IBaseComponentProps {
  children: React.ReactNode;
  enabled?: boolean;
  refreshInterval?: number;
  onTokenRefresh?: (data: unknown) => void;
  onRefreshError?: (error: Error) => void;
  // Enterprise features
  enableMultiTabSync?: boolean;
  enableSecurityMonitoring?: boolean;
  onMetricsUpdate?: (metrics: any) => void;
}

/**
 * TokenRefreshProvider State
 */
export interface ITokenRefreshProviderState extends IBaseComponentState {
  isActive: boolean;
  manager: EnterpriseTokenRefreshManager | null;
}
