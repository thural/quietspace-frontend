/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Contract-based WebSocket Connection Manager.
 *
 * Manages connection pooling, health monitoring, and automatic failover
 * for enterprise WebSocket connections using contract-based dependencies.
 */

import { ICacher, ILogger } from '@quiet-space/core-contracts';
import { IEnterpriseWebSocketService } from '../services/EnterpriseWebSocketService';

export interface ConnectionPool {
  id: string;
  feature: string;
  service?: IEnterpriseWebSocketService;
  priority: number;
  isActive: boolean;
  lastUsed: Date;
  healthScore: number;
}

export interface ConnectionHealth {
  connectionId: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  latency: number;
  uptime: number;
  errorCount: number;
  lastError: Error | null;
  lastHealthCheck: Date;
}

export interface ConnectionPoolConfig {
  maxConnections: number;
  healthCheckInterval: number;
  connectionTimeout: number;
  retryAttempts: number;
  idleTimeout: number;
}

export interface IConnectionManager {
  createConnection(feature: string, priority?: number): Promise<string>;
  getConnection(feature: string): Promise<IEnterpriseWebSocketService | null>;
  releaseConnection(connectionId: string): Promise<void>;
  removeConnection(connectionId: string): Promise<void>;
  getConnectionHealth(connectionId: string): ConnectionHealth | null;
  performHealthCheck(): Promise<void>;
  healthStatus: Map<string, ConnectionHealth>;
}

/**
 * Contract-based Connection Manager Implementation
 */
export class ConnectionManagerContract implements IConnectionManager {
  private readonly connections = new Map<string, ConnectionPool>();
  private readonly config: ConnectionPoolConfig;
  private roundRobinIndex = 0;
  private readonly logger: ILogger;
  public readonly healthStatus = new Map<string, ConnectionHealth>();
  private healthCheckTimer: NodeJS.Timeout | null = null;

  constructor(
    private readonly cache: ICacher,
    logger?: ILogger
  ) {
    this.config = this.getDefaultConfig();
    this.logger = logger || this.createFallbackLogger();
    this.startHealthChecks();
  }

  private createFallbackLogger(): ILogger {
    return {
      debug: (message: string, context?: any): void => {
        console.debug(`[ConnectionManager] ${message}`, context);
      },
      info: (message: string, context?: any): void => {
        console.info(`[ConnectionManager] ${message}`, context);
      },
      warn: (message: string, context?: any): void => {
        console.warn(`[ConnectionManager] ${message}`, context);
      },
      error: (message: string, error?: Error, context?: any): void => {
        console.error(`[ConnectionManager] ${message}`, error, context);
      },
      critical: (message: string, error?: Error, context?: any): void => {
        console.error(`[ConnectionManager] CRITICAL: ${message}`, error, context);
      },
      child: (_context: any): ILogger => {
        return this.createFallbackLogger();
      },
      setLevel: (_level: 'debug' | 'info' | 'warn' | 'error' | 'critical'): void => {
        console.warn(`Log level setting not supported in fallback logger`);
      },
      getLevel: (): 'debug' | 'info' | 'warn' | 'error' | 'critical' => {
        return 'info';
      }
    };
  }

  private getDefaultConfig(): ConnectionPoolConfig {
    return {
      maxConnections: 100,
      healthCheckInterval: 30000,
      connectionTimeout: 10000,
      retryAttempts: 3,
      idleTimeout: 300000
    };
  }

  private generateConnectionId(feature: string): string {
    return `${feature}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private startHealthChecks(): void {
    if (this.healthCheckTimer) {
      clearInterval(this.healthCheckTimer);
    }

    this.healthCheckTimer = setInterval(() => {
      this.performHealthCheck();
    }, this.config.healthCheckInterval);
  }

  async createConnection(feature: string, priority: number = 1): Promise<string> {
    const connectionId = this.generateConnectionId(feature);

    if (this.connections.size >= this.config.maxConnections) {
      await this.cleanupIdleConnections();
      if (this.connections.size >= this.config.maxConnections) {
        throw new Error(`Maximum connections (${this.config.maxConnections}) reached`);
      }
    }

    const connectionPool: ConnectionPool = {
      id: connectionId,
      feature,
      priority,
      isActive: true,
      lastUsed: new Date(),
      healthScore: 100
    };

    this.connections.set(connectionId, connectionPool);
    this.healthStatus.set(connectionId, {
      connectionId,
      status: 'healthy',
      latency: 0,
      uptime: 0,
      errorCount: 0,
      lastError: null,
      lastHealthCheck: new Date()
    });

    this.logger.info(`Created connection for feature: ${feature}, ID: ${connectionId}`, { connectionId, feature });
    return connectionId;
  }

  async getConnection(feature: string): Promise<IEnterpriseWebSocketService | null> {
    const cacheKey = `connections:${feature}:available`;

    const cachedConnections = await this.cache.get<ConnectionPool[]>(cacheKey);
    if (cachedConnections) {
      const validConnections = cachedConnections.filter(conn => conn.isActive);
      if (validConnections.length > 0) {
        const selectedConnection = this.selectConnection(validConnections);
        selectedConnection.lastUsed = new Date();
        this.logger.debug(`Selected cached connection: ${selectedConnection.id} for feature: ${feature}`, { connectionId: selectedConnection.id, feature });
        return selectedConnection.service || null;
      }
    }

    const availableConnections = Array.from(this.connections.values())
      .filter(conn => conn.feature === feature && conn.isActive)
      .sort((a, b) => this.compareConnections(a, b));

    if (availableConnections.length === 0) {
      this.logger.warn(`No available connections for feature: ${feature}`, { feature });
      return null;
    }

    await this.cache.set(cacheKey, availableConnections, 30000);

    const selectedConnection = this.selectConnection(availableConnections);
    selectedConnection.lastUsed = new Date();

    this.logger.debug(`Selected connection: ${selectedConnection.id} for feature: ${feature}`, { connectionId: selectedConnection.id, feature });
    return selectedConnection.service || null;
  }

  async releaseConnection(connectionId: string): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (connection) {
      connection.isActive = false;
      this.logger.info(`Released connection: ${connectionId}`, { connectionId });
    }
  }

  async removeConnection(connectionId: string): Promise<void> {
    const removed = this.connections.delete(connectionId);
    this.healthStatus.delete(connectionId);
    
    if (removed) {
      this.logger.info(`Removed connection: ${connectionId}`, { connectionId });
    }
  }

  getConnectionHealth(connectionId: string): ConnectionHealth | null {
    return this.healthStatus.get(connectionId) || null;
  }

  async performHealthCheck(): Promise<void> {
    const now = Date.now();
    
    for (const [connectionId, connection] of this.connections) {
      const timeSinceLastUse = now - connection.lastUsed.getTime();
      
      if (timeSinceLastUse > this.config.idleTimeout) {
        connection.isActive = false;
        this.healthStatus.set(connectionId, {
          ...this.healthStatus.get(connectionId)!,
          status: 'unhealthy'
        });
      }
    }
  }

  private selectConnection(connections: ConnectionPool[]): ConnectionPool {
    if (connections.length === 1) {
      return connections[0];
    }

    // Use round-robin for load balancing
    const index = this.roundRobinIndex % connections.length;
    this.roundRobinIndex++;
    return connections[index];
  }

  private compareConnections(a: ConnectionPool, b: ConnectionPool): number {
    // Sort by priority (higher first), then by health score
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }
    return b.healthScore - a.healthScore;
  }

  private async cleanupIdleConnections(): Promise<void> {
    const now = Date.now();
    const idleConnections: string[] = [];

    for (const [connectionId, connection] of this.connections) {
      const timeSinceLastUse = now - connection.lastUsed.getTime();
      if (timeSinceLastUse > this.config.idleTimeout && !connection.isActive) {
        idleConnections.push(connectionId);
      }
    }

    for (const connectionId of idleConnections) {
      await this.removeConnection(connectionId);
    }

    if (idleConnections.length > 0) {
      this.logger.info(`Cleaned up ${idleConnections.length} idle connections`, { count: idleConnections.length });
    }
  }

  dispose(): void {
    if (this.healthCheckTimer) {
      clearInterval(this.healthCheckTimer);
      this.healthCheckTimer = null;
    }
    
    this.connections.clear();
    this.healthStatus.clear();
    this.logger.info('ConnectionManager disposed');
  }
}

export default ConnectionManagerContract;
