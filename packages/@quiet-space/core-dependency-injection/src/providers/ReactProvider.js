/**
 * React Provider for Dependency Injection
 * 
 * Provides DI container context to React components
 */

import React, { createContext, useContext } from 'react';

// Create context
const DIContext = createContext(null);

/**
 * DI Provider component
 */
export function DIProvider({ children, container }) {
  return (
    <DIContext.Provider value={container}>
      {children}
    </DIContext.Provider>
  );
}

/**
 * Hook to use DI container
 */
export function useDIContainer() {
  return useContext(DIContext);
}

/**
 * Hook to get a service from DI container
 */
export function useService(serviceClass) {
  const container = useDIContainer();
  if (!container) {
    throw new Error('useService must be used within a DIProvider');
  }
  return container.get(serviceClass);
}

export default DIProvider;
