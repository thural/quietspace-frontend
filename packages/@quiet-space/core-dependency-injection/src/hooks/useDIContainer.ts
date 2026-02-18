/**
 * React Hooks for Dependency Injection
 *
 * Provides React integration for the dependency injection system.
 * Includes hooks for accessing DI container and context.
 */

import { useContext } from 'react';
import { Container } from '../container/Container';
import type { IDIContext } from '../types';

// React context for DI
const ReactDIContext = React.createContext<IDIContext | null>(null);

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
export const useDIContext = (): IDIContext => {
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
  const contextValue: IDIContext = {
    container,
    get: <T>(token: string) => container.get<T>(token),
    has: (token: string) => container.has(token),
    register: <T>(token: string, factory: () => T) => container.register(token, factory)
  };

  return React.createElement(
    ReactDIContext.Provider,
    { value: contextValue },
    children
  );
};

// Export React context for advanced usage
export { ReactDIContext };
