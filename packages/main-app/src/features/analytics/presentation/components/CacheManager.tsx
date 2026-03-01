/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

interface ICacheManagerProps {
  userId: string;
  className?: string;
}

interface ICacheEntry {
  key: string;
  type: 'memory' | 'redis' | 'database';
  size: number;
  ttl: number;
  hits: number;
  misses: number;
  lastAccessed: Date;
  status: 'active' | 'expired' | 'evicted';
}

interface ICacheStats {
  totalEntries: number;
  totalSize: number;
  hitRate: number;
  missRate: number;
  evictionRate: number;
  avgResponseTime: number;
  memoryUsage: number;
}

interface ICachePolicy {
  name: string;
  type: 'memory' | 'redis' | 'database';
  ttl: number;
  maxSize: number;
  evictionPolicy: 'LRU' | 'LFU' | 'TTL' | 'FIFO';
  enabled: boolean;
}

interface ICacheManagerState {
  selectedCache: 'memory' | 'redis' | 'database';
  isManaging: boolean;
  cacheStats: Record<string, ICacheStats>;
  cacheEntries: ICacheEntry[];
  cachePolicies: ICachePolicy[];
  updateInterval: NodeJS.Timeout | null;
}

/**
 * Cache Manager Component
 */
class CacheManager extends PureComponent<ICacheManagerProps, ICacheManagerState> {
  constructor(props: ICacheManagerProps) {
    super(props);
    this.state = {
      selectedCache: 'memory',
      isManaging: false,
      cacheStats: {
        memory: {
          totalEntries: 1247,
          totalSize: 45.8,
          hitRate: 94.2,
          missRate: 5.8,
          evictionRate: 2.1,
          avgResponseTime: 0.8,
          memoryUsage: 68
        },
        redis: {
          totalEntries: 3421,
          totalSize: 128.5,
          hitRate: 89.7,
          missRate: 10.3,
          evictionRate: 1.8,
          avgResponseTime: 2.3,
          memoryUsage: 42
        },
        database: {
          totalEntries: 892,
          totalSize: 234.7,
          hitRate: 76.4,
          missRate: 23.6,
          evictionRate: 0.5,
          avgResponseTime: 12.5,
          memoryUsage: 15
        }
      },
      cacheEntries: [
        {
          key: 'user:123:profile',
          type: 'memory',
          size: 2.4,
          ttl: 3600,
          hits: 145,
          misses: 3,
          lastAccessed: new Date(Date.now() - 5 * 60 * 1000),
          status: 'active'
        },
        {
          key: 'analytics:daily:2024-01-15',
          type: 'redis',
          size: 8.7,
          ttl: 86400,
          hits: 89,
          misses: 1,
          lastAccessed: new Date(Date.now() - 15 * 60 * 1000),
          status: 'active'
        },
        {
          key: 'content:article:456',
          type: 'database',
          size: 15.2,
          ttl: 7200,
          hits: 234,
          misses: 12,
          lastAccessed: new Date(Date.now() - 30 * 60 * 1000),
          status: 'active'
        },
        {
          key: 'search:results:query123',
          type: 'memory',
          size: 1.8,
          ttl: 1800,
          hits: 67,
          misses: 8,
          lastAccessed: new Date(Date.now() - 45 * 60 * 1000),
          status: 'expired'
        }
      ],
      cachePolicies: [
        {
          name: 'User Profile Cache',
          type: 'memory',
          ttl: 3600,
          maxSize: 100,
          evictionPolicy: 'LRU',
          enabled: true
        },
        {
          name: 'Analytics Data Cache',
          type: 'redis',
          ttl: 86400,
          maxSize: 1000,
          evictionPolicy: 'LFU',
          enabled: true
        },
        {
          name: 'Content Cache',
          type: 'database',
          ttl: 7200,
          maxSize: 500,
          evictionPolicy: 'TTL',
          enabled: true
        }
      ],
      updateInterval: null
    };
  }

  public override componentDidMount(): void {
    this.setupRealTimeUpdates();
  }

  public override componentWillUnmount(): void {
    if (this.state.updateInterval) {
      clearInterval(this.state.updateInterval);
    }
  }

  public override componentDidUpdate(_prevProps: ICacheManagerProps, prevState: ICacheManagerState): void {
    if (prevState.isManaging !== this.state.isManaging) {
      this.setupRealTimeUpdates();
    }
  }

  private setupRealTimeUpdates = (): void => {
    // Clear existing interval
    if (this.state.updateInterval) {
      clearInterval(this.state.updateInterval);
      this.setState({ updateInterval: null });
    }

    // Setup new interval if managing
    if (this.state.isManaging) {
      const interval = setInterval(() => {
        this.setState(prev => ({
          cacheStats: Object.entries(prev.cacheStats).reduce((acc, [key, stats]) => ({
            ...acc,
            [key]: {
              ...stats,
              hitRate: Math.max(0, Math.min(100, stats.hitRate + (Math.random() - 0.5) * 2)),
              memoryUsage: Math.max(0, Math.min(100, stats.memoryUsage + (Math.random() - 0.5) * 5))
            }
          }), {})
        }));
      }, 3000);

      this.setState({ updateInterval: interval });
    }
  };

  private handleClearCache = (cacheType: string): void => {
    console.log(`Clearing ${cacheType} cache`);
    // In real implementation, this would clear cache
  };

  private handleInvalidateKey = (key: string): void => {
    console.log(`Invalidating cache key: ${key}`);
    // In real implementation, this would invalidate specific key
  };

  private handleUpdatePolicy = (policyIndex: number, updates: Partial<ICachePolicy>): void => {
    this.setState(prev => ({
      cachePolicies: prev.cachePolicies.map((policy, index) =>
        index === policyIndex ? { ...policy, ...updates } : policy
      )
    }));
  };

  private getStatusColor = (status: string): string => {
    switch (status) {
      case 'active': return '#28a745';
      case 'expired': return '#ffc107';
      case 'evicted': return '#dc3545';
      default: return '#6c757d';
    }
  };

  private getPerformanceColor = (value: number, type: 'hitRate' | 'responseTime' | 'memory'): string => {
    if (type === 'hitRate') {
      if (value >= 90) return '#28a745';
      if (value >= 75) return '#ffc107';
      return '#dc3545';
    }
    if (type === 'responseTime') {
      if (value <= 1) return '#28a745';
      if (value <= 5) return '#ffc107';
      return '#dc3545';
    }
    if (type === 'memory') {
      if (value <= 70) return '#28a745';
      if (value <= 85) return '#ffc107';
      return '#dc3545';
    }
    return '#6c757d';
  };

  private formatSize = (size: number): string => {
    if (size < 1) return `${(size * 1024).toFixed(0)} KB`;
    return `${size.toFixed(1)} MB`;
  };

  private toggleManaging = (): void => {
    this.setState(prev => ({ isManaging: !prev.isManaging }));
  };

  private setSelectedCache = (cacheType: typeof this.state.selectedCache): void => {
    this.setState({ selectedCache: cacheType });
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { selectedCache, isManaging, cacheStats, cacheEntries, cachePolicies } = this.state;
    const currentStats = cacheStats[selectedCache];

    return (
      <div className={`cache-manager ${className}`}>
        {/* Header */}
        <div className={css`
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        `}>
          <div>
            <h2 className={css`
              font-size: 24px;
              font-weight: bold;
              color: #1f2937;
              margin: 0;
            `}>Cache Management</h2>
            <span className={css`
              color: #6b7280;
              font-size: 14px;
            `}>
              Multi-level caching strategies and optimization
            </span>
          </div>
          <div>
            <button
              className={css`
                padding: 8px 16px;
                border: 1px solid #d1d5db;
                background: ${isManaging ? '#3b82f6' : 'white'};
                color: ${isManaging ? 'white' : '#374151'};
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                
                &:hover {
                  background: ${isManaging ? '#2563eb' : '#f9fafb'};
                }
              `}
              onClick={this.toggleManaging}
            >
              {isManaging ? '🔧 Managing' : '📊 View Only'}
            </button>
          </div>
        </div>

        {/* Cache Type Selection */}
        <div className={css`
          margin-bottom: 24px;
        `}>
          <div className={css`
            display: flex;
            gap: 8px;
          `}>
            {(['memory', 'redis', 'database'] as const).map(cacheType => (
              <button
                key={cacheType}
                className={css`
                  padding: 8px 16px;
                  border: 1px solid #d1d5db;
                  background: ${selectedCache === cacheType ? '#3b82f6' : 'white'};
                  color: ${selectedCache === cacheType ? 'white' : '#374151'};
                  border-radius: 4px;
                  cursor: pointer;
                  font-size: 14px;
                  
                  &:hover {
                    background: ${selectedCache === cacheType ? '#2563eb' : '#f9fafb'};
                  }
                `}
                onClick={() => this.setSelectedCache(cacheType)}
              >
                {cacheType === 'memory' && '💾 Memory Cache'}
                {cacheType === 'redis' && '🔴 Redis Cache'}
                {cacheType === 'database' && '🗄️ Database Cache'}
              </button>
            ))}
          </div>
        </div>

        {/* Cache Statistics */}
        <div className={css`
          margin-bottom: 32px;
        `}>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>{selectedCache.charAt(0).toUpperCase() + selectedCache.slice(1)} Cache Statistics</h3>
          <div className={css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
          `}>
            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Total Entries</span>
                <span className={css`
                  font-size: 20px;
                `}>📊</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{currentStats.totalEntries.toLocaleString()}</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Items in cache</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Cache Size</span>
                <span className={css`
                  font-size: 20px;
                `}>💾</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{this.formatSize(currentStats.totalSize)}</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Total memory used</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Hit Rate</span>
                <span className={css`
                  font-size: 20px;
                `}>🎯</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: ${this.getPerformanceColor(currentStats.hitRate, 'hitRate')};
                margin-bottom: 4px;
              `}>
                {currentStats.hitRate.toFixed(1)}%
              </div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Cache effectiveness</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Response Time</span>
                <span className={css`
                  font-size: 20px;
                `}>⚡</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: ${this.getPerformanceColor(currentStats.avgResponseTime, 'responseTime')};
                margin-bottom: 4px;
              `}>
                {currentStats.avgResponseTime.toFixed(1)}ms
              </div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Average response time</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Memory Usage</span>
                <span className={css`
                  font-size: 20px;
                `}>📈</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: ${this.getPerformanceColor(currentStats.memoryUsage, 'memory')};
                margin-bottom: 4px;
              `}>
                {currentStats.memoryUsage.toFixed(1)}%
              </div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Memory utilization</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Eviction Rate</span>
                <span className={css`
                  font-size: 20px;
                `}>🗑️</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{currentStats.evictionRate.toFixed(1)}%</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Items evicted</div>
            </div>
          </div>
        </div>

        {/* Cache Entries */}
        <div className={css`
          margin-bottom: 32px;
        `}>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>Cache Entries</h3>
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            overflow: hidden;
          `}>
            <div className={css`
              display: grid;
              grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr 1fr;
              gap: 12px;
              padding: 16px;
              background: #f9fafb;
              font-weight: 600;
              font-size: 14px;
              color: #374151;
            `}>
              <div>Key</div>
              <div>Type</div>
              <div>Size</div>
              <div>Hits/Misses</div>
              <div>Status</div>
              <div>Actions</div>
            </div>
            {cacheEntries
              .filter(entry => selectedCache === 'memory' || selectedCache === 'redis' || selectedCache === 'database' ? entry.type === selectedCache : true)
              .map(entry => (
                <div key={entry.key} className={css`
                display: grid;
                grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr 1fr;
                gap: 12px;
                padding: 12px 16px;
                border-bottom: 1px solid #f3f4f6;
                font-size: 14px;
                
                &:last-child {
                  border-bottom: none;
                }
              `}>
                  <div>
                    <div className={css`
                    font-family: monospace;
                    font-size: 12px;
                    background: #f3f4f6;
                    padding: 4px 8px;
                    border-radius: 4px;
                  `}>{entry.key}</div>
                  </div>
                  <div>
                    <span className={css`
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    padding: 2px 8px;
                    background: #f3f4f6;
                    border-radius: 12px;
                    font-size: 12px;
                  `}>
                      {entry.type === 'memory' && '💾'}
                      {entry.type === 'redis' && '🔴'}
                      {entry.type === 'database' && '🗄️'}
                      {entry.type}
                    </span>
                  </div>
                  <div>{this.formatSize(entry.size)}</div>
                  <div>
                    <div className={css`
                    display: flex;
                    gap: 4px;
                  `}>
                      <span className={css`
                      color: #10b981;
                      font-weight: 600;
                    `}>{entry.hits}</span>
                      <span className={css`
                      color: #6b7280;
                    `}>/</span>
                      <span className={css`
                      color: #ef4444;
                    `}>{entry.misses}</span>
                    </div>
                  </div>
                  <div>
                    <span className={css`
                    padding: 2px 8px;
                    border-radius: 12px;
                    font-size: 12px;
                    font-weight: 500;
                    background: ${this.getStatusColor(entry.status)}20;
                    color: ${this.getStatusColor(entry.status)};
                  `}>
                      {entry.status}
                    </span>
                  </div>
                  <div>
                    <button
                      className={css`
                      padding: 4px 8px;
                      background: #ef4444;
                      color: white;
                      border: none;
                      border-radius: 4px;
                      cursor: pointer;
                      font-size: 12px;
                      
                      &:hover {
                        background: #dc2626;
                      }
                    `}
                      onClick={() => this.handleInvalidateKey(entry.key)}
                    >
                      🗑️ Invalidate
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Cache Policies */}
        <div className={css`
          margin-bottom: 32px;
        `}>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>Cache Policies</h3>
          <div className={css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 16px;
          `}>
            {cachePolicies.map((policy, index) => (
              <div key={index} className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
              `}>
                <div className={css`
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  margin-bottom: 12px;
                `}>
                  <div className={css`
                    font-weight: 600;
                    color: #1f2937;
                  `}>{policy.name}</div>
                  <div className={css`
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    padding: 2px 8px;
                    background: #f3f4f6;
                    border-radius: 12px;
                    font-size: 12px;
                  `}>
                    {policy.type === 'memory' && '💾'}
                    {policy.type === 'redis' && '🔴'}
                    {policy.type === 'database' && '🗄️'}
                    {policy.type}
                  </div>
                </div>
                <div className={css`
                  display: grid;
                  gap: 12px;
                `}>
                  <div className={css`
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                  `}>
                    <label className={css`
                      font-size: 14px;
                      color: #374151;
                      font-weight: 500;
                    `}>TTL</label>
                    <input
                      type="number"
                      value={policy.ttl}
                      onChange={(e) => this.handleUpdatePolicy(index, { ttl: parseInt(e.target.value) })}
                      className={css`
                        padding: 6px 8px;
                        border: 1px solid #d1d5db;
                        border-radius: 4px;
                        font-size: 14px;
                        
                        &:disabled {
                          background: #f9fafb;
                          color: #6b7280;
                          cursor: not-allowed;
                        }
                      `}
                      disabled={!isManaging}
                    />
                    <span className={css`
                      font-size: 12px;
                      color: #6b7280;
                    `}>seconds</span>
                  </div>
                  <div className={css`
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                  `}>
                    <label className={css`
                      font-size: 14px;
                      color: #374151;
                      font-weight: 500;
                    `}>Max Size</label>
                    <input
                      type="number"
                      value={policy.maxSize}
                      onChange={(e) => this.handleUpdatePolicy(index, { maxSize: parseInt(e.target.value) })}
                      className={css`
                        padding: 6px 8px;
                        border: 1px solid #d1d5db;
                        border-radius: 4px;
                        font-size: 14px;
                        
                        &:disabled {
                          background: #f9fafb;
                          color: #6b7280;
                          cursor: not-allowed;
                        }
                      `}
                      disabled={!isManaging}
                    />
                    <span className={css`
                      font-size: 12px;
                      color: #6b7280;
                    `}>entries</span>
                  </div>
                  <div className={css`
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                  `}>
                    <label className={css`
                      font-size: 14px;
                      color: #374151;
                      font-weight: 500;
                    `}>Eviction</label>
                    <select
                      value={policy.evictionPolicy}
                      onChange={(e) => this.handleUpdatePolicy(index, { evictionPolicy: e.target.value as any })}
                      className={css`
                        padding: 6px 8px;
                        border: 1px solid #d1d5db;
                        border-radius: 4px;
                        font-size: 14px;
                        
                        &:disabled {
                          background: #f9fafb;
                          color: #6b7280;
                          cursor: not-allowed;
                        }
                      `}
                      disabled={!isManaging}
                    >
                      <option value="LRU">LRU</option>
                      <option value="LFU">LFU</option>
                      <option value="TTL">TTL</option>
                      <option value="FIFO">FIFO</option>
                    </select>
                  </div>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}>
                    <label className={css`
                      font-size: 14px;
                      color: #374151;
                      font-weight: 500;
                    `}>Enabled</label>
                    <input
                      type="checkbox"
                      checked={policy.enabled}
                      onChange={(e) => this.handleUpdatePolicy(index, { enabled: e.target.checked })}
                      className={css`
                        width: 16px;
                        height: 16px;
                        
                        &:disabled {
                          cursor: not-allowed;
                        }
                      `}
                      disabled={!isManaging}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cache Actions */}
        <div>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>Cache Actions</h3>
          <div className={css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
          `}>
            <button
              className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
                cursor: pointer;
                text-align: left;
                
                &:hover {
                  background: #f9fafb;
                  border-color: #d1d5db;
                }
              `}
              onClick={() => this.handleClearCache(selectedCache)}
            >
              <div className={css`
                font-size: 24px;
                margin-bottom: 8px;
              `}>🗑️</div>
              <div className={css`
                font-weight: 600;
                color: #1f2937;
                margin-bottom: 4px;
              `}>Clear {selectedCache} Cache</div>
              <div className={css`
                font-size: 14px;
                color: #6b7280;
              `}>Remove all entries</div>
            </button>

            <button
              className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
                cursor: pointer;
                text-align: left;
                
                &:hover {
                  background: #f9fafb;
                  border-color: #d1d5db;
                }
              `}
              onClick={() => console.log('Warming up cache...')}
            >
              <div className={css`
                font-size: 24px;
                margin-bottom: 8px;
              `}>🔥</div>
              <div className={css`
                font-weight: 600;
                color: #1f2937;
                margin-bottom: 4px;
              `}>Warm Up Cache</div>
              <div className={css`
                font-size: 14px;
                color: #6b7280;
              `}>Preload common data</div>
            </button>

            <button
              className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
                cursor: pointer;
                text-align: left;
                
                &:hover {
                  background: #f9fafb;
                  border-color: #d1d5db;
                }
              `}
              onClick={() => console.log('Optimizing cache...')}
            >
              <div className={css`
                font-size: 24px;
                margin-bottom: 8px;
              `}>⚡</div>
              <div className={css`
                font-weight: 600;
                color: #1f2937;
                margin-bottom: 4px;
              `}>Optimize Cache</div>
              <div className={css`
                font-size: 14px;
                color: #6b7280;
              `}>Improve performance</div>
            </button>

            <button
              className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
                cursor: pointer;
                text-align: left;
                
                &:hover {
                  background: #f9fafb;
                  border-color: #d1d5db;
                }
              `}
              onClick={() => console.log('Exporting cache stats...')}
            >
              <div className={css`
                font-size: 24px;
                margin-bottom: 8px;
              `}>📊</div>
              <div className={css`
                font-weight: 600;
                color: #1f2937;
                margin-bottom: 4px;
              `}>Export Statistics</div>
              <div className={css`
                font-size: 14px;
                color: #6b7280;
              `}>Download cache metrics</div>
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default CacheManager;
