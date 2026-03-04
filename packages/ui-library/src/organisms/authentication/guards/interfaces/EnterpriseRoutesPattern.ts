/**
 * EnterpriseRoutesPattern Component Interfaces
 * 
 * Defines TypeScript interfaces for the EnterpriseRoutesPattern component
 * following enterprise architecture patterns with comprehensive type safety.
 */

export interface IEnterpriseRoutesProps {
  // Currently no props needed, but interface for future extensibility
}

export interface IEnterpriseRoutesState {
  isMounted: boolean;
  hasError: boolean;
  error?: Error | null;
}

export interface IRouteLayer {
  id: string;
  name: string;
  description: string;
  requiresAuth: boolean;
  requiredPermissions?: string[];
}

export interface IEnterpriseRoutesService {
  getRouteLayers(): IRouteLayer[];
  validateRouteAccess(layer: IRouteLayer): boolean;
  handleError(error: Error): void;
}
