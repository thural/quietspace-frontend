/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock types and components for now - in real implementation these would be actual types
interface TestResult {
  testName: string;
  iterations: number;
  averageTime: number;
  minTime: number;
  maxTime: number;
  successRate: number;
  errors: string[];
  cacheHitRate?: number;
}

interface PerformanceMetrics {
  cacheStats: any;
  webSocketStats: any;
  queryStats: TestResult[];
}

interface TestConfig {
  iterations: number;
  chatId: string;
  userId: string;
  messageContent: string;
}

// Mock hooks
const mockUsePerformanceMonitor = () => ({
  startQuery: () => 'test-tracking-id',
  endQuery: () => { },
  getMetrics: () => ({
    cacheStats: {},
    webSocketStats: {},
    queryStats: []
  }),
  generateReport: () => console.log('Report generated'),
  reset: () => console.log('Metrics reset'),
  exportMetrics: () => console.log('Metrics exported')
});

const mockUseChatServices = () => ({
  getMessages: () => Promise.resolve([]),
  createChat: () => Promise.resolve({}),
  setCacheData: () => { },
  getCacheData: () => ({}),
  invalidateCacheData: () => { },
  getChatCacheStats: () => ({}),
  getWebSocketStats: () => ({}),
  subscribeToChatMessages: () => () => { }
});

const mockUseCacheInvalidation = () => () => console.log('Cache invalidated');

interface IChatPerformanceTestProps {
  // No props needed for this component
}

interface IChatPerformanceTestState {
  isRunning: boolean;
  currentTest: string;
  results: TestResult[];
  metrics: PerformanceMetrics;
  testConfig: TestConfig;
}

/**
 * Chat Performance Test Class Component
 * 
 * Interactive performance testing for chat features.
 * Tests query performance, cache efficiency, and real-time capabilities.
 */
export class ChatPerformanceTest extends PureComponent<IChatPerformanceTestProps, IChatPerformanceTestState> {
  constructor(props: IChatPerformanceTestProps) {
    super(props);

    this.state = {
      isRunning: false,
      currentTest: '',
      results: [],
      metrics: {
        cacheStats: {},
        webSocketStats: {},
        queryStats: []
      },
      testConfig: {
        iterations: 100,
        chatId: 'test-chat-123',
        userId: 'test-user-456',
        messageContent: 'Test message for performance testing'
      }
    };
  }

  public override componentDidMount(): void {
    // Component initialization logic
  }

  public override componentWillUnmount(): void {
    // Component cleanup logic
  }

  private setIsRunning = (isRunning: boolean): void => {
    this.setState({ isRunning });
  };

  private setCurrentTest = (currentTest: string): void => {
    this.setState({ currentTest });
  };

  private setResults = (results: TestResult[]): void => {
    this.setState({ results });
  };

  private setMetrics = (metrics: PerformanceMetrics): void => {
    this.setState({ metrics });
  };

  private setTestConfig = (testConfig: Partial<TestConfig>): void => {
    this.setState(prevState => ({
      testConfig: { ...prevState.testConfig, ...testConfig }
    }));
  };

  // Run individual performance test
  private runTest = async (testName: string, testFunction: () => Promise<any>): Promise<void> => {
    const { testConfig } = this.state;

    this.setCurrentTest(testName);
    this.setIsRunning(true);

    const times: number[] = [];
    const errors: string[] = [];
    let successCount = 0;

    console.log(`🚀 Starting ${testName} with ${testConfig.iterations} iterations...`);

    for (let i = 0; i < testConfig.iterations; i++) {
      const startTime = performance.now();

      try {
        await testFunction();
        const endTime = performance.now();

        const duration = endTime - startTime;
        times.push(duration);
        successCount++;

        // Show progress every 10 iterations
        if ((i + 1) % 10 === 0) {
          console.log(`  Progress: ${i + 1}/${testConfig.iterations} (${Math.round((i + 1) / testConfig.iterations * 100)}%)`);
        }
      } catch (error) {
        errors.push(error instanceof Error ? error.message : String(error));

        // Add a penalty time for failures
        times.push(1000); // 1 second penalty
      }

      // Small delay to prevent overwhelming the system
      await new Promise(resolve => setTimeout(resolve, 10));
    }

    const averageTime = times.reduce((sum, time) => sum + time, 0) / times.length;
    const minTime = Math.min(...times);
    const maxTime = Math.max(...times);
    const successRate = (successCount / testConfig.iterations) * 100;

    const result: TestResult = {
      testName,
      iterations: testConfig.iterations,
      averageTime,
      minTime,
      maxTime,
      successRate,
      errors
    };

    this.setResults((prev: TestResult[]) => [...prev, result]);
    this.setCurrentTest('');
    this.setIsRunning(false);

    console.log(`✅ ${testName} completed:`, {
      averageTime: `${averageTime.toFixed(2)}ms`,
      successRate: `${successRate.toFixed(1)}%`,
      errors: errors.length
    });
  };

  // Test chat message loading performance
  private testMessageLoading = async (): Promise<void> => {
    const { testConfig } = this.state;

    return this.runTest('Chat Message Loading', async () => {
      return await mockUseChatServices().getMessages(testConfig.chatId);
    });
  };

  // Test chat creation performance
  private testChatCreation = async (): Promise<void> => {
    const { testConfig } = this.state;

    return this.runTest('Chat Creation', async () => {
      const chatData = {
        name: 'Performance Test Chat',
        isGroupChat: false,
        recipientId: testConfig.userId,
        text: testConfig.messageContent,
        userIds: [testConfig.userId, 'recipient-789']
      };

      return await mockUseChatServices().createChat(chatData);
    });
  };

  // Test cache performance
  private testCachePerformance = async (): Promise<void> => {
    this.setCurrentTest('Cache Performance Test');
    this.setIsRunning(true);

    const cacheTests = [
      { name: 'Cache Write', operation: () => mockUseChatServices().setCacheData('test-key', { data: 'test' }) },
      { name: 'Cache Read', operation: () => mockUseChatServices().getCacheData('test-key') },
      { name: 'Cache Invalidate', operation: () => mockUseChatServices().invalidateCacheData('test-key') }
    ];

    const cacheResults: TestResult[] = [];

    for (const test of cacheTests) {
      const times: number[] = [];

      for (let i = 0; i < 1000; i++) {
        const startTime = performance.now();
        await test.operation();
        const endTime = performance.now();
        times.push(endTime - startTime);
      }

      const averageTime = times.reduce((sum, time) => sum + time, 0) / times.length;
      const minTime = Math.min(...times);
      const maxTime = Math.max(...times);

      cacheResults.push({
        testName: test.name,
        iterations: 1000,
        averageTime,
        minTime,
        maxTime,
        successRate: 100,
        errors: []
      });
    }

    this.setResults(prev => [...prev, ...cacheResults]);
    this.setCurrentTest('');
    this.setIsRunning(false);

    console.log('✅ Cache Performance Test completed:', cacheResults);
  };

  // Test real-time subscription performance
  private testRealTimeSubscriptions = async (): Promise<void> => {
    this.setCurrentTest('Real-time Subscriptions');
    this.setIsRunning(true);

    const subscriptionTimes: number[] = [];
    let subscriptionCount = 0;

    // Test subscription creation and cleanup
    for (let i = 0; i < 100; i++) {
      const startTime = performance.now();

      // Create subscription
      const unsubscribe = mockUseChatServices().subscribeToChatMessages(testConfig.chatId, () => {
        // Handle message
      });
      subscriptionCount++;

      // Cleanup subscription
      unsubscribe();
      const endTime = performance.now();
      subscriptionTimes.push(endTime - startTime);
    }

    const averageTime = subscriptionTimes.reduce((sum, time) => sum + time, 0) / subscriptionTimes.length;
    const minTime = Math.min(...subscriptionTimes);
    const maxTime = Math.max(...subscriptionTimes);

    const result: TestResult = {
      testName: 'Real-time Subscriptions',
      iterations: 100,
      averageTime,
      minTime,
      maxTime,
      successRate: 100,
      errors: []
    };

    this.setResults((prev: TestResult[]) => [...prev, result]);
    this.setCurrentTest('');
    this.setIsRunning(false);

    console.log('✅ Real-time Subscriptions Test completed:', {
      averageTime: `${averageTime.toFixed(2)}ms`,
      subscriptions: subscriptionCount
    });
  };

  // Run all performance tests
  private runAllTests = async (): Promise<void> => {
    console.log('🚀 Starting Chat Performance Test Suite...');

    const allTests = [
      this.testMessageLoading,
      this.testChatCreation,
      this.testCachePerformance,
      this.testRealTimeSubscriptions
    ];

    for (const test of allTests) {
      await test();
      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    // Collect final metrics
    const cacheStats = mockUseChatServices().getChatCacheStats();
    const webSocketStats = mockUseChatServices().getWebSocketStats();

    this.setMetrics({
      cacheStats,
      webSocketStats,
      queryStats: this.state.results
    });

    console.log('✅ All Performance Tests Completed!');
    console.log('📊 Final Metrics:', { cacheStats, webSocketStats, totalTests: this.state.results.length });
  };

  // Clear results
  private clearResults = (): void => {
    this.setResults([]);
    this.setMetrics({
      cacheStats: {},
      webSocketStats: {},
      queryStats: []
    });
  };

  // Format time for display
  private formatTime = (ms: number): string => {
    if (ms < 1) return '< 1ms';
    if (ms < 1000) return `${ms.toFixed(0)}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  public override render(): ReactNode {
    const { isRunning, currentTest, results, metrics, testConfig } = this.state;

    return (
      <div className={this.getContainerStyles()}>
        <div className={this.getTitleStyles()}>
          🚀 Chat Feature Performance Test
        </div>

        <div className={this.getSectionStyles()}>
          <div className={this.getSubtitleStyles()}>Test Configuration</div>
          <div className={this.getConfigStyles()}>
            <div>
              <label>Iterations:</label>
              <input
                type="number"
                value={testConfig.iterations}
                onChange={(e) => this.setTestConfig({ iterations: parseInt(e.target.value) || 100 })}
                className={this.getInputStyles()}
              />
            </div>
            <div>
              <label>Chat ID:</label>
              <input
                type="text"
                value={testConfig.chatId}
                onChange={(e) => this.setTestConfig({ chatId: e.target.value })}
                className={this.getInputStyles()}
              />
            </div>
            <div>
              <label>User ID:</label>
              <input
                type="text"
                value={testConfig.userId}
                onChange={(e) => this.setTestConfig({ userId: e.target.value })}
                className={this.getInputStyles()}
              />
            </div>
          </div>
        </div>

        <div className={this.getButtonContainerStyles()}>
          <button
            onClick={() => this.runAllTests()}
            disabled={isRunning}
            className={this.getButtonStyles(isRunning)}
          >
            {isRunning ? 'Running Tests...' : 'Run All Tests'}
          </button>
          <button
            onClick={this.clearResults}
            disabled={isRunning}
            className={this.getClearButtonStyles()}
          >
            Clear Results
          </button>
        </div>

        {currentTest && (
          <div className={this.getCurrentTestStyles()}>
            <strong>Running:</strong> {currentTest}
          </div>
        )}

        {results.length > 0 && (
          <div className={this.getResultsStyles()}>
            <div className={this.getSubtitleStyles()}>Test Results</div>
            <div className={this.getResultsContainerStyles()}>
              {results.map((result, index) => (
                <div key={index} className={this.getResultItemStyles()}>
                  <div className={this.getResultHeaderStyles()}>
                    <div className={this.getResultNameStyles(result.successRate)}>
                      {result.testName}
                    </div>
                    <div className={this.getResultStatsStyles()}>
                      Iterations: {result.iterations} |
                      Avg Time: {this.formatTime(result.averageTime)} |
                      Min: {this.formatTime(result.minTime)} |
                      Max: {this.formatTime(result.maxTime)} |
                      Success: {result.successRate.toFixed(1)}%
                    </div>
                  </div>
                  {result.errors.length > 0 && (
                    <div className={this.getErrorStyles()}>
                      Errors: {result.errors.slice(0, 3).join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {Object.keys(metrics.cacheStats).length > 0 && (
          <div className={this.getSectionStyles()}>
            <div className={this.getSubtitleStyles()}>Cache Statistics</div>
            <div className={this.getStatsContainerStyles()}>
              <div>Total Chat Entries: {metrics.cacheStats.totalChatEntries}</div>
              <div>Message Entries: {metrics.cacheStats.messageEntries}</div>
              <div>Chat Info Entries: {metrics.cacheStats.chatInfoEntries}</div>
              <div>User Entries: {metrics.cacheStats.userEntries}</div>
              <div>Real-time Entries: {metrics.cacheStats.realtimeEntries}</div>
            </div>
          </div>
        )}

        {Object.keys(metrics.webSocketStats).length > 0 && (
          <div className={this.getSectionStyles()}>
            <div className={this.getSubtitleStyles()}>WebSocket Statistics</div>
            <div className={this.getStatsContainerStyles()}>
              <div>Total Subscriptions: {metrics.webSocketStats.totalSubscriptions}</div>
              <div>Active Patterns: {metrics.webSocketStats.patterns?.join(', ') || 'None'}</div>
            </div>
          </div>
        )}

        <div className={this.getSectionStyles()}>
          <div className={this.getSubtitleStyles()}>Performance Monitor</div>
          <div className={this.getStatsContainerStyles()}>
            <div>Active Queries: {metrics.queryStats.length}</div>
            <div>Total Queries: {metrics.queryStats.reduce((sum, result) => sum + result.iterations, 0)}</div>
            <div>Average Query Time: {this.formatTime(metrics.queryStats.reduce((sum, result) => sum + result.averageTime, 0) / metrics.queryStats.length)}</div>
            <div>Cache Hit Rate: {metrics.cacheStats.hitRate || 0}%</div>
          </div>
        </div>
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    padding: 20px;
    font-family: monospace;
  `;

  private getTitleStyles = (): string => css`
    font-size: 24px;
    font-weight: bold;
    color: #111827;
    margin-bottom: 20px;
  `;

  private getSectionStyles = (): string => css`
    margin-bottom: 20px;
    padding: 15px;
    background: #f5f5f5;
    border-radius: 8px;
  `;

  private getSubtitleStyles = (): string => css`
    font-size: 18px;
    font-weight: 600;
    color: #374151;
    margin-bottom: 10px;
  `;

  private getConfigStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
  `;

  private getInputStyles = (): string => css`
    width: 100%;
    padding: 5px;
    border: 1px solid #d1d5db;
    border-radius: 4px;
  `;

  private getButtonContainerStyles = (): string => css`
    margin-bottom: 20px;
    display: flex;
    gap: 10px;
  `;

  private getButtonStyles = (disabled: boolean): string => css`
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    background: ${disabled ? '#ccc' : '#007bff'};
    color: white;
    font-weight: 500;
    margin-right: 10px;
  `;

  private getClearButtonStyles = (): string => css`
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    background: #dc3545;
    color: white;
    font-weight: 500;
  `;

  private getCurrentTestStyles = (): string => css`
    margin-bottom: 20px;
    padding: 10px;
    background: #e3f2fd;
    border-radius: 6px;
  `;

  private getResultsStyles = (): string => css`
    margin-bottom: 20px;
  `;

  private getResultsContainerStyles = (): string => css`
    max-height: 400px;
    overflow-y: auto;
    border: 1px solid #ddd;
    border-radius: 6px;
  `;

  private getResultItemStyles = (): string => css`
    padding: 10px;
    border-bottom: 1px solid #eee;
  `;

  private getResultHeaderStyles = (): string => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 5px;
  `;

  private getResultNameStyles = (successRate: number): string => css`
    font-weight: bold;
    color: ${successRate === 100 ? '#28a745' : successRate >= 90 ? '#ffc107' : '#dc3545'};
  `;

  private getResultStatsStyles = (): string => css`
    font-size: 14px;
    color: #666;
  `;

  private getErrorStyles = (): string => css`
    font-size: 12px;
    color: #dc3545;
    margin-top: 5px;
  `;

  private getStatsContainerStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
  `;
}

export default ChatPerformanceTest;
