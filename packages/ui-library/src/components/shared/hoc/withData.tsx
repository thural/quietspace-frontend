/**
 * withData HOC
 * 
 * Higher-order component for data fetching and management.
 * Moved from main-app shared HOCs to ui-library.
 */

import React from 'react';

export interface WithDataProps<T = any> {
  data?: T;
  loading?: boolean;
  error?: Error | string;
  refetch?: () => void;
}

export interface WithDataConfig<T = any> {
  fetchData?: () => Promise<T>;
  initialData?: T;
  renderLoading?: () => React.ReactNode;
  renderError?: (error: Error | string) => React.ReactNode;
  renderData?: (data: T) => React.ReactNode;
}

/**
 * HOC that provides data fetching capabilities
 */
export function withData<P extends object, T = any>(
  WrappedComponent: React.ComponentType<P & WithDataProps<T>>,
  config?: WithDataConfig<T>
) {
  return function WithDataComponent(props: P) {
    const [data, setData] = React.useState<T | undefined>(config?.initialData);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<Error | string | undefined>();

    const fetchData = React.useCallback(async () => {
      if (!config?.fetchData) return;
      
      setLoading(true);
      setError(undefined);
      
      try {
        const result = await config.fetchData();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : String(err));
      } finally {
        setLoading(false);
      }
    }, [config?.fetchData]);

    React.useEffect(() => {
      fetchData();
    }, [fetchData]);

    if (loading && config?.renderLoading) {
      return <>{config.renderLoading()}</>;
    }

    if (error && config?.renderError) {
      return <>{config.renderError(error)}</>;
    }

    if (data && config?.renderData) {
      return <>{config.renderData(data)}</>;
    }

    return <WrappedComponent {...props} data={data} loading={loading} error={error} refetch={fetchData} />;
  };
}

export default withData;
