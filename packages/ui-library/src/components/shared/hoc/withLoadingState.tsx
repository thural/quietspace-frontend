/**
 * withLoadingState HOC
 * 
 * Higher-order component for loading state management.
 * Moved from main-app shared HOCs to ui-library.
 */

import React, { ReactNode } from 'react';

export interface WithLoadingStateProps {
  loading?: boolean;
  setLoading?: (loading: boolean) => void;
}

export interface WithLoadingStateConfig {
  initialLoading?: boolean;
  renderLoading?: () => React.ReactNode;
  renderLoaded?: (children: ReactNode) => ReactNode;
}

/**
 * HOC that provides loading state management
 */
export function withLoadingState<P extends object>(
  WrappedComponent: React.ComponentType<P & WithLoadingStateProps>,
  config?: WithLoadingStateConfig
) {
  return function WithLoadingStateComponent(props: P) {
    const [loading, setLoading] = React.useState(config?.initialLoading || false);

    if (loading && config?.renderLoading) {
      return <>{config.renderLoading()}</>;
    }

    const children = <WrappedComponent {...props} loading={loading} setLoading={setLoading} />;

    if (config?.renderLoaded) {
      return <>{config.renderLoaded(children)}</>;
    }

    return children;
  };
}

export default withLoadingState;
