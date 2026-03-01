/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode, createContext, useContext } from 'react';
import { css } from '@emotion/css';

// Mock hooks for now - in real implementation these would be replaced with HOCs
const mockUseUnifiedChat = (userId: string, chatId?: string) => ({
  getAnalytics: () => ({
    totalMessages: 1250,
    activeUsers: 45,
    averageResponseTime: 1250,
    engagementRate: 78,
    performanceScore: 85,
    errorRate: 2.1,
    cacheHitRate: 89.5,
    messagesPerHour: [
      { hour: '0:00', count: 25 },
      { hour: '1:00', count: 18 },
      { hour: '2:00', count: 32 },
      { hour: '3:00', count: 41 },
      { hour: '4:00', count: 38 },
      { hour: '5:00', count: 45 },
      { hour: '6:00', count: 52 },
      { hour: '7:00', count: 61 },
      { hour: '8:00', count: 73 },
      { hour: '9:00', count: 89 },
      { hour: '10:00', count: 95 },
      { hour: '11:00', count: 87 },
      { hour: '12:00', count: 92 },
      { hour: '13:00', count: 78 },
      { hour: '14:00', count: 65 },
      { hour: '15:00', count: 58 },
      { hour: '16:00', count: 71 },
      { hour: '17:00', count: 84 },
      { hour: '18:00', count: 91 },
      { hour: '19:00', count: 76 },
      { hour: '20:00', count: 62 },
      { hour: '21:00', count: 48 },
      { hour: '22:00', count: 35 },
      { hour: '23:00', count: 28 }
    ],
    userActivity: [
      { userId: 'user1', messages: 145, lastActive: '2:30 PM' },
      { userId: 'user2', messages: 89, lastActive: '1:45 PM' },
      { userId: 'user3', messages: 234, lastActive: '3:15 PM' },
      { userId: 'user4', messages: 67, lastActive: '11:20 AM' },
      { userId: 'user5', messages: 123, lastActive: '4:45 PM' }
    ],
    performanceMetrics: [
      { time: '0:00', score: 92, errors: 0 },
      { time: '2:00', score: 88, errors: 1 },
      { time: '4:00', score: 85, errors: 2 },
      { time: '6:00', score: 90, errors: 1 },
      { time: '8:00', score: 87, errors: 3 },
      { time: '10:00', score: 83, errors: 2 },
      { time: '12:00', score: 86, errors: 1 },
      { time: '14:00', score: 89, errors: 0 },
      { time: '16:00', score: 84, errors: 2 },
      { time: '18:00', score: 82, errors: 3 },
      { time: '20:00', score: 88, errors: 1 },
      { time: '22:00', score: 91, errors: 0 }
    ],
    messageTypeDistribution: [
      { type: 'Text', count: 450, color: '#3b82f6' },
      { type: 'Image', count: 120, color: '#10b981' },
      { type: 'File', count: 80, color: '#f59e0b' },
      { type: 'Link', count: 60, color: '#ef4444' },
      { type: 'System', count: 30, color: '#8b5cf6' }
    ]
  }),
  recordAnalyticsEvent: (event: any) => {
    console.log('Analytics event recorded:', event);
  }
});

// Analytics data types
interface AnalyticsEvent {
  type: 'message_sent' | 'message_read' | 'user_typing' | 'chat_created' | 'chat_deleted' | 'user_joined' | 'user_left';
  userId: string;
  chatId?: string;
  timestamp: number;
  metadata?: Record<string, any>;
}

interface AnalyticsMetrics {
  totalMessages: number;
  activeUsers: number;
  averageResponseTime: number;
  engagementRate: number;
  performanceScore: number;
  errorRate: number;
  cacheHitRate: number;
  messagesPerHour: Array<{ hour: string; count: number }>;
  userActivity: Array<{ userId: string; messages: number; lastActive: string }>;
  performanceMetrics: Array<{ time: string; score: number; errors: number }>;
  messageTypeDistribution: Array<{ type: string; count: number; color: string }>;
}

interface AnalyticsState {
  metrics: AnalyticsMetrics;
  events: AnalyticsEvent[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refreshInterval: number;
  timeRange: '1h' | '24h' | '7d' | '30d';
}

interface AnalyticsContextType {
  state: AnalyticsState;
  recordEvent: (event: Omit<AnalyticsEvent, 'timestamp'>) => void;
  refreshMetrics: () => Promise<void>;
  setTimeRange: (range: '1h' | '24h' | '7d' | '30d') => void;
  setRefreshInterval: (interval: number) => void;
  getMetrics: () => AnalyticsMetrics;
  getEvents: (type?: AnalyticsEvent['type']) => AnalyticsEvent[];
  exportData: () => string;
}

interface IAnalyticsProviderProps {
  children: ReactNode;
  userId: string;
  chatId?: string;
  autoRefresh?: boolean;
}

// Initial state
const initialState: AnalyticsState = {
  metrics: {
    totalMessages: 0,
    activeUsers: 0,
    averageResponseTime: 0,
    engagementRate: 0,
    performanceScore: 0,
    errorRate: 0,
    cacheHitRate: 0,
    messagesPerHour: [],
    userActivity: [],
    performanceMetrics: [],
    messageTypeDistribution: []
  },
  events: [],
  isLoading: false,
  error: null,
  lastUpdated: null,
  refreshInterval: 30000,
  timeRange: '24h'
};

// Context
const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

/**
 * Analytics Provider Class Component
 * 
 * This context provides analytics data and functionality to all chat components,
 * managing real-time analytics updates, caching, and data aggregation.
 */
export class AnalyticsProvider extends PureComponent<IAnalyticsProviderProps, AnalyticsState> {
  private chat: any = null;
  private refreshTimer: NodeJS.Timeout | null = null;

  constructor(props: IAnalyticsProviderProps) {
    super(props);
    
    this.chat = mockUseUnifiedChat(props.userId, props.chatId);
    
    this.state = {
      ...initialState
    };
  }

  public override componentDidMount(): void {
    this.setupAutoRefresh();
    this.loadInitialData();
  }

  public override componentDidUpdate(prevProps: IAnalyticsProviderProps): void {
    if (prevProps.userId !== this.props.userId || 
        prevProps.chatId !== this.props.chatId) {
      this.chat = mockUseUnifiedChat(this.props.userId, this.props.chatId);
      this.loadInitialData();
    }
  }

  public override componentWillUnmount(): void {
    this.cleanup();
  }

  private loadInitialData = (): void => {
    this.setState({ isLoading: true });
    this.refreshMetrics();
  };

  private setupAutoRefresh = (): void => {
    if (this.props.autoRefresh) {
      this.refreshTimer = setInterval(() => {
        this.refreshMetrics();
      }, this.state.refreshInterval);
    }
  };

  private cleanup = (): void => {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
  };

  private refreshMetrics = async (): Promise<void> => {
    try {
      const analyticsData = this.chat.getAnalytics?.();
      
      if (analyticsData) {
        this.setState({
          metrics: analyticsData,
          isLoading: false,
          error: null,
          lastUpdated: new Date()
        });
      } else {
        // Generate mock data if no analytics available
        const mockMetrics = this.generateMockMetrics();
        this.setState({
          metrics: mockMetrics,
          isLoading: false,
          error: null,
          lastUpdated: new Date()
        });
      }
    } catch (error) {
      this.setState({
        error: error instanceof Error ? error.message : 'Failed to fetch analytics',
        isLoading: false
      });
    }
  };

  private generateMockMetrics = (): AnalyticsMetrics => {
    const now = new Date();
    const messagesPerHour = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i}:00`,
      count: Math.floor(Math.random() * 50) + 10
    }));

    const userActivity = Array.from({ length: 5 }, (_, i) => ({
      userId: `user_${i + 1}`,
      messages: Math.floor(Math.random() * 100) + 20,
      lastActive: new Date(now.getTime() - Math.random() * 3600000).toLocaleTimeString()
    }));

    const performanceMetrics = Array.from({ length: 12 }, (_, i) => ({
      time: `${i * 2}:00`,
      score: Math.floor(Math.random() * 30) + 70,
      errors: Math.floor(Math.random() * 5)
    }));

    const messageTypeDistribution = [
      { type: 'Text', count: 450, color: '#3b82f6' },
      { type: 'Image', count: 120, color: '#10b981' },
      { type: 'File', count: 80, color: '#f59e0b' },
      { type: 'Link', count: 60, color: '#ef4444' },
      { type: 'System', count: 30, color: '#8b5cf6' }
    ];

    return {
      totalMessages: Math.floor(Math.random() * 1000) + 500,
      activeUsers: Math.floor(Math.random() * 50) + 10,
      averageResponseTime: Math.floor(Math.random() * 2000) + 500,
      engagementRate: Math.floor(Math.random() * 40) + 60,
      performanceScore: Math.floor(Math.random() * 30) + 70,
      errorRate: Math.floor(Math.random() * 5) + 1,
      cacheHitRate: Math.floor(Math.random() * 20) + 75,
      messagesPerHour,
      userActivity,
      performanceMetrics,
      messageTypeDistribution
    };
  };

  private recordEvent = (event: Omit<AnalyticsEvent, 'timestamp'>): void => {
    const fullEvent: AnalyticsEvent = {
      ...event,
      timestamp: Date.now()
    };

    this.setState(prevState => ({
      events: [fullEvent, ...prevState.events].slice(0, 1000) // Keep last 1000 events
    }));

    // Also record with chat service if available
    this.chat.recordAnalyticsEvent?.(fullEvent);
  };

  private setTimeRange = (range: '1h' | '24h' | '7d' | '30d'): void => {
    this.setState({ timeRange: range });
    this.refreshMetrics(); // Refresh metrics when time range changes
  };

  private setRefreshInterval = (interval: number): void => {
    this.setState({ refreshInterval: interval });
    this.setupAutoRefresh(); // Restart auto-refresh with new interval
  };

  private getMetrics = (): AnalyticsMetrics => {
    return this.state.metrics;
  };

  private getEvents = (type?: AnalyticsEvent['type']): AnalyticsEvent[] => {
    if (type) {
      return this.state.events.filter(event => event.type === type);
    }
    return this.state.events;
  };

  private exportData = (): string => {
    const exportData = {
      metrics: this.state.metrics,
      events: this.state.events,
      timestamp: new Date().toISOString(),
      timeRange: this.state.timeRange
    };

    return JSON.stringify(exportData, null, 2);
  };

  public override render(): ReactNode {
    const { children } = this.props;

    const contextValue: AnalyticsContextType = {
      state: this.state,
      recordEvent: this.recordEvent,
      refreshMetrics: () => this.refreshMetrics(),
      setTimeRange: this.setTimeRange,
      setRefreshInterval: this.setRefreshInterval,
      getMetrics: this.getMetrics,
      getEvents: this.getEvents,
      exportData: this.exportData
    };

    return (
      <AnalyticsContext.Provider value={contextValue}>
        {children}
      </AnalyticsContext.Provider>
    );
  }
}

/**
 * Hook to use analytics context
 */
export const useAnalytics = (): AnalyticsContextType => {
  const context = useContext(AnalyticsContext);
  if (context === undefined) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
};

/**
 * Hook to record analytics events
 */
export const useAnalyticsEvents = () => {
  const { recordEvent } = useAnalytics();

  return {
    recordMessageSent: (userId: string, chatId: string, metadata?: any) => {
      recordEvent({
        type: 'message_sent',
        userId,
        chatId,
        metadata
      });
    },

    recordMessageRead: (userId: string, chatId: string, metadata?: any) => {
      recordEvent({
        type: 'message_read',
        userId,
        chatId,
        metadata
      });
    },

    recordUserTyping: (userId: string, chatId: string, metadata?: any) => {
      recordEvent({
        type: 'user_typing',
        userId,
        chatId,
        metadata
      });
    },

    recordChatCreated: (userId: string, chatId: string, metadata?: any) => {
      recordEvent({
        type: 'chat_created',
        userId,
        chatId,
        metadata
      });
    },

    recordChatDeleted: (userId: string, chatId: string, metadata?: any) => {
      recordEvent({
        type: 'chat_deleted',
        userId,
        chatId,
        metadata
      });
    },

    recordUserJoined: (userId: string, chatId: string, metadata?: any) => {
      recordEvent({
        type: 'user_joined',
        userId,
        chatId,
        metadata
      });
    },

    recordUserLeft: (userId: string, chatId: string, metadata?: any) => {
      recordEvent({
        type: 'user_left',
        userId,
        chatId,
        metadata
      });
    }
  };
};

export default AnalyticsProvider;
