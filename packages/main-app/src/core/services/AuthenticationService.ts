/**
 * Authentication Service Bridge
 *
 * Bridges React hooks with core-authentication module.
 * Provides proper DI container integration and event-driven reactivity.
 * Maintains separation between UI layer and core business logic.
 */

import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import type { AuthOrchestrator } from '@quiet-space/core-authentication/orchestrator';
import type { IAuthService } from '@quiet-space/core-authentication/orchestrator';
import type { AuthCredentials, AuthResult, AuthSession } from '@quiet-space/core-authentication/essentials';

/**
 * Authentication event types for reactive updates
 */
export type AuthEventType =
  | 'auth:login'
  | 'auth:logout'
  | 'auth:token_refresh'
  | 'auth:error'
  | 'auth:session_expired'
  | 'auth:initialized';

/**
 * Authentication event payload
 */
export interface AuthEvent {
  type: AuthEventType;
  data?: any;
  timestamp: Date;
  error?: Error;
}

/**
 * Authentication service bridge
 * 
 * Manages connection between React hooks and core authentication module.
 * Provides event-driven reactivity and proper state management.
 */
export class AuthenticationService {
  private static instance: AuthenticationService;
  private authOrchestrator: IAuthService | null = null;
  private listeners: Map<AuthEventType, Set<(event: AuthEvent) => void>> = new Map();
  private currentSession: AuthSession | null = null;
  private isInitialized = false;

  private constructor() { }

  /**
   * Get singleton instance
   */
  static getInstance(): AuthenticationService {
    if (!AuthenticationService.instance) {
      AuthenticationService.instance = new AuthenticationService();
    }
    return AuthenticationService.instance;
  }

  /**
   * Initialize authentication service
   */
  async initialize(environment?: string): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    try {
      // Create auth orchestrator for environment
      this.authOrchestrator = await AuthModuleFactory.createForEnvironment(environment);

      // Set up event listeners for reactive updates
      this.setupEventListeners();

      this.isInitialized = true;
      this.emit('auth:initialized', { service: 'AuthenticationService' });
    } catch (error) {
      this.emit('auth:error', { error: error instanceof Error ? error : new Error(String(error)) });
      throw error;
    }
  }

  /**
   * Authenticate user with credentials
   */
  async authenticate(credentials: AuthCredentials, providerName?: string): Promise<AuthResult> {
    if (!this.authOrchestrator) {
      throw new Error('Authentication service not initialized');
    }

    try {
      // Use default provider if not specified
      const provider = providerName || 'default';
      const result = await this.authOrchestrator.authenticate(provider, credentials);

      if (result.success && result.data) {
        this.currentSession = result.data;
        this.emit('auth:login', { session: result.data, user: result.data.user });
      }

      return result;
    } catch (error) {
      this.emit('auth:error', { error: error instanceof Error ? error : new Error(String(error)) });
      throw error;
    }
  }

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    if (!this.authOrchestrator) {
      return;
    }

    try {
      await this.authOrchestrator.globalSignout();
      this.currentSession = null;
      this.emit('auth:logout', { session: this.currentSession });
    } catch (error) {
      this.emit('auth:error', { error: error instanceof Error ? error : new Error(String(error)) });
    }
  }

  /**
   * Get current authentication session
   */
  getCurrentSession(): AuthSession | null {
    return this.currentSession;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.currentSession !== null && !this.isSessionExpired(this.currentSession);
  }

  /**
   * Get current user
   */
  getCurrentUser() {
    return this.currentSession?.user || null;
  }

  /**
   * Get current token
   */
  getCurrentToken(): string | null {
    return this.currentSession?.token?.accessToken || null;
  }

  /**
   * Refresh authentication token
   */
  async refreshToken(): Promise<AuthResult | null> {
    if (!this.authOrchestrator || !this.currentSession) {
      return null;
    }

    try {
      // Get current session and attempt to refresh
      const currentSession = await this.authOrchestrator.getCurrentSession();
      if (!currentSession) {
        return null;
      }

      // For now, return success - in real implementation, 
      // this would call token refresh logic
      const result: AuthResult = {
        success: true,
        data: currentSession
      };

      this.currentSession = currentSession;
      this.emit('auth:token_refresh', { session: currentSession });
      return result;
    } catch (error) {
      this.emit('auth:error', { error: error instanceof Error ? error : new Error(String(error)) });
      return null;
    }
  }

  /**
   * Add event listener for reactive updates
   */
  addEventListener(eventType: AuthEventType, listener: (event: AuthEvent) => void): void {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set());
    }
    this.listeners.get(eventType)!.add(listener);
  }

  /**
   * Remove event listener
   */
  removeEventListener(eventType: AuthEventType, listener: (event: AuthEvent) => void): void {
    const listeners = this.listeners.get(eventType);
    if (listeners) {
      listeners.delete(listener);
    }
  }

  /**
   * Emit authentication event
   */
  private emit(type: AuthEventType, data?: any): void {
    const event: AuthEvent = {
      type,
      data,
      timestamp: new Date()
    };

    const listeners = this.listeners.get(type);
    if (listeners) {
      listeners.forEach(listener => {
        try {
          listener(event);
        } catch (error) {
          console.error(`Error in auth event listener for ${type}:`, error);
        }
      });
    }
  }

  /**
   * Setup event listeners for auth orchestrator
   */
  private setupEventListeners(): void {
    // TODO: Set up listeners for auth orchestrator events
    // This depends on the actual event system implementation
    // in the core authentication module
  }

  /**
   * Check if session is expired
   */
  private isSessionExpired(session: AuthSession): boolean {
    if (!session.token?.expiresAt) {
      return false;
    }
    return new Date() >= session.token.expiresAt;
  }

  /**
   * Get auth orchestrator instance (for advanced usage)
   */
  getAuthOrchestrator(): IAuthService | null {
    return this.authOrchestrator;
  }

  /**
   * Reset service (for testing)
   */
  reset(): void {
    this.authOrchestrator = null;
    this.currentSession = null;
    this.isInitialized = false;
    this.listeners.clear();
  }
}

// Export singleton instance
export const authService = AuthenticationService.getInstance();
