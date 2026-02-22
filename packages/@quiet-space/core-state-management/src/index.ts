/**
 * Core State Management Module
 *
 * Enterprise-grade state management following Black Box pattern
 * with clean separation of concerns and dependency injection.
 */

// Basic types for state management
export interface IStateManager {
  getState(): any;
  setState(state: any): void;
  subscribe(listener: (state: any) => void): () => void;
}

export interface IStateStore {
  get(): any;
  set(state: any): void;
  clear(): void;
}

// Basic implementation
export class StateManager implements IStateManager {
  private state: any = {};
  private listeners: ((state: any) => void)[] = [];

  getState(): any {
    return this.state;
  }

  setState(state: any): void {
    this.state = state;
    this.listeners.forEach(listener => listener(state));
  }

  subscribe(listener: (state: any) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }
}

export class StateStore implements IStateStore {
  private state: any = {};

  get(): any {
    return this.state;
  }

  set(state: any): void {
    this.state = state;
  }

  clear(): void {
    this.state = {};
  }
}

// Factory functions
export function createStateManager(): StateManager {
  return new StateManager();
}

export function createStateStore(): StateStore {
  return new StateStore();
}

// Version and metadata
export const STATE_MANAGEMENT_VERSION = '1.0.0';
