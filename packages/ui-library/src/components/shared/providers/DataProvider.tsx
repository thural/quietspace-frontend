/**
 * Data Provider Component
 * 
 * Provider component for data context and management.
 * Moved from main-app shared providers to ui-library.
 */

import React, { createContext, useContext, ReactNode } from 'react';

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
}

/**
 * Data provider component
 */
export function DataProvider<T = any>({ children, initialData, value }: DataProviderProps<T>) {
  const [data, setData] = React.useState<T | undefined>(initialData);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | string | undefined>();

  const contextValue: DataContextValue<T> = value || {
    data,
    loading,
    error,
    setData,
    setLoading,
    setError,
    clearData: () => {
      setData(undefined);
      setError(undefined);
      setLoading(false);
    }
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
}

/**
 * Hook to use data context
 */
export function useData<T = any>(): DataContextValue<T> {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context as DataContextValue<T>;
}

export default DataProvider;
