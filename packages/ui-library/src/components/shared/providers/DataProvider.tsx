/**
 * Data Provider Component
 *
 * Provider component for data context and management.
 * Moved from main-app shared providers to ui-library.
 */

import React, {createContext, ReactNode} from 'react';
import {BaseClassComponent, IBaseComponentState} from '../../base/BaseClassComponent';
import type {ThemeTokens} from '@quiet-space/core-theming/src/tokens';

export interface DataContextValue<T = any> {
  data?: T;
  loading?: boolean;
  error?: Error | string;
  setData?: (data: T) => void;
  setLoading?: (loading: boolean) => void;
  setError?: (error: Error | string) => void;
  clearData?: () => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export interface DataProviderProps<T = any> {
  children: ReactNode;
  initialData?: T;
  value?: DataContextValue<T>;
  /** Theme tokens injection - REQUIRED for enterprise consistency */
  theme?: ThemeTokens;
}

export interface DataProviderState<T = any> extends IBaseComponentState {
  data?: T;
  loading?: boolean;
  error?: Error | string;
}

/**
 * Data provider component - Enterprise class-based implementation
 */
export class DataProvider<T = any> extends BaseClassComponent<DataProviderProps<T>, DataProviderState<T>> {
  static displayName = 'DataProvider';

  protected override getInitialState(): Partial<DataProviderState<T>> {
    const { initialData } = this.props;
    return {
      data: initialData,
      loading: false,
      error: undefined
    };
  }

  /**
   * Set data with state management
   */
  private setData = (data: T | undefined): void => {
    this.safeSetState({ data });
  };

  /**
   * Set loading state
   */
  private setLoading = (loading: boolean): void => {
    this.safeSetState({ loading });
  };

  /**
   * Set error state
   */
  private setError = (error: Error | string | undefined): void => {
    this.safeSetState({ error });
  };

  /**
   * Clear all data states
   */
  private clearData = (): void => {
    this.safeSetState({
      data: undefined,
      error: undefined,
      loading: false
    });
  };

  protected override renderContent(): ReactNode {
    const { children, value } = this.props;
    const { data, loading, error } = this.state;

    const contextValue: DataContextValue<T> = value || {
      data,
      loading,
      error,
      setData: this.setData,
      setLoading: this.setLoading,
      setError: this.setError,
      clearData: this.clearData
    };

    return (
      <DataContext.Provider value={contextValue}>
        {children}
      </DataContext.Provider>
    );
  }
}

/**
 * Hook to use data context - maintained for backward compatibility
 */
export function useData<T = any>(): DataContextValue<T> {
  const context = React.useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context as DataContextValue<T>;
}

export default DataProvider;
