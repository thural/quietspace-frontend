/**
 * React Hooks for Dependency Injection
 *
 * Provides React integration for the dependency injection system.
 * Includes hooks for accessing DI container and context.
 */

import React, { useContext } from 'react';
import { Container } from '@quiet-space/core-dependency-injection';
import type { DIContext } from '@quiet-space/core-dependency-injection';

// React context for DI
const ReactDIContext = React.createContext<DIContext | null>(null);

/**
 * Hook to use DI container
 */
export const useDIContainer = (): Container => {
  const context = useContext(ReactDIContext);
  if (!context || !context.container) {
    throw new Error('useDIContainer must be used within a DIProvider');
  }
  return context.container;
};

/**
 * Hook to use DI context
 */
export const useDIContext = (): DIContext => {
  const context = useContext(ReactDIContext);
  if (!context) {
    throw new Error('useDIContext must be used within a DIProvider');
  }
  return context;
};

/**
 * DI Provider component
 */
export const DIProvider = ({ children, container }: { children: React.ReactNode; container: Container }) => {
  const contextValue: DIContext = {
    container,
    provider: container as any
  };

  return (
    <ReactDIContext.Provider value={contextValue}>
      {children}
    </ReactDIContext.Provider>
  );
};

// Export React context for advanced usage
export { ReactDIContext };
