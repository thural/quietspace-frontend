/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock components for now - in real implementation these would be actual components
const MockBoxStyled = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    // Box styles
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockTypography = ({ children, type, className }: { 
  children: ReactNode; 
  type?: string; 
  className?: string;
}) => (
  <div className={`${css`
    font-size: ${type === 'h4' || type === 'h5' ? '24px' : '14px'};
    font-weight: ${type === 'h4' || type === 'h5' ? '600' : '400'};
    color: ${type === 'h4' || type === 'h5' ? '#111827' : '#4b5563'};
    margin-bottom: ${type === 'h4' || type === 'h5' ? '10px' : '5px'};
  `} ${className || ''}`}>
    {children}
  </div>
);

// Mock chart components
const MockResponsiveContainer = ({ children, width, height }: { 
  children: ReactNode; 
  width?: string; 
  height?: number;
}) => (
  <div className={`${css`
    width: ${width || '100%'};
    height: ${height ? `${height}px` : 'auto'};
  `}>
    {children}
  </div>
);

const MockPieChart = ({ children }: { children: ReactNode }) => (
  <div className={css`
    // Pie chart styles
  `}>
    {children}
  </div>
);

const MockPie = ({ children }: { children: ReactNode }) => (
  <div className={css`
    // Pie styles
  `}>
    {children}
  </div>
);

const MockCell = ({ fill }: { fill: string }) => (
  <div className={css`
    width: 20px;
    height: 20px;
    background: ${fill};
    border-radius: 50%;
  `} />
);

const MockAreaChart = ({ children }: { children: ReactNode }) => (
  <div className={css`
    // Area chart styles
  `}>
    {children}
  </div>
);

const MockArea = ({ fill, stroke }: { fill: string; stroke: string }) => (
  <div className={css`
    width: 100%;
    height: 100%;
    background: ${fill};
    border: 2px solid ${stroke};
    border-radius: 4px;
  `} />
);

// Mock icons
const MockUsersIcon = () => (
  <div className={css`
    font-size: 24px;
    color: #3b82f6;
  `}>👥</div>
);

const MockActivityIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #3b82f6;
  `}>📊</div>
);

const MockClockIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #8b5cf6;
  `}>⏰</div>
);

const MockMessageCircleIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #3b82f6;
  `}>💬</div>
);

const MockTrendingUpIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #10b981;
  `}>📈</div>
);

// Mock hooks
const mockUseAnalytics = () => ({
  state: { metrics: {} },
  getMetrics: () => ({}),
  getEvents: () => ({})
});

interface IUserBehaviorChartProps {
  className?: string;
  timeRange?: '1h' | '24h' | '7d' | '30d';
  showDetails?: boolean;
}

interface IUserActivityData {
  userId: string;
  messages: number;
  lastActive: string;
  avgResponseTime: number;
  engagementScore: number;
  activityPattern: Array<{ hour: string; messages: number }>;
}

interface IEngagementData {
  type: string;
  value: number;
  color: string;
}

interface IUserBehaviorChartState {
  selectedUser: string | null;
  userActivityData: IUserActivityData[];
  engagementData: IEngagementData[];
  activityHeatmapData: any[];
}

/**
 * User Behavior Chart Class Component
 * 
 * This component displays user behavior analytics including activity patterns,
 * engagement metrics, and user interaction insights.
 */
export class UserBehaviorChart extends PureComponent<IUserBehaviorChartProps, IUserBehaviorChartState> {
  constructor(props: IUserBehaviorChartProps) {
    super(props);
    
    this.state = {
      selectedUser: null,
      userActivityData: [],
      engagementData: [],
      activityHeatmapData: []
    };
  }

  public override componentDidMount(): void {
    this.generateUserActivityData();
    this.generateEngagementData();
    this.generateActivityHeatmapData();
  }

  private setSelectedUser = (selectedUser: string | null): void => {
    this.setState({ selectedUser });
  };

  private setUserActivityData = (userActivityData: IUserActivityData[]): void => {
    this.setState({ userActivityData });
  };

  private setEngagementData = (engagementData: IEngagementData[]): void => {
    this.setState({ engagementData });
  };

  private setActivityHeatmapData = (activityHeatmapData: any[]): void => {
    this.setState({ activityHeatmapData });
  };

  private generateUserActivityData = (): void => {
    const mockData: IUserActivityData[] = [
      {
        userId: 'user_1',
        messages: 145,
        lastActive: '2 minutes ago',
        avgResponseTime: 850,
        engagementScore: 92,
        activityPattern: Array.from({ length: 24 }, (_, i) => ({
          hour: `${i}:00`,
          messages: Math.floor(Math.random() * 10) + 1
        }))
      },
      {
        userId: 'user_2',
        messages: 98,
        lastActive: '15 minutes ago',
        avgResponseTime: 1200,
        engagementScore: 78,
        activityPattern: Array.from({ length: 24 }, (_, i) => ({
          hour: `${i}:00`,
          messages: Math.floor(Math.random() * 8) + 1
        }))
      },
      {
        userId: 'user_3',
        messages: 76,
        lastActive: '1 hour ago',
        avgResponseTime: 650,
        engagementScore: 85,
        activityPattern: Array.from({ length: 24 }, (_, i) => ({
          hour: `${i}:00`,
          messages: Math.floor(Math.random() * 6) + 1
        }))
      },
      {
        userId: 'user_4',
        messages: 54,
        lastActive: '3 hours ago',
        avgResponseTime: 950,
        engagementScore: 71,
        activityPattern: Array.from({ length: 24 }, (_, i) => ({
          hour: `${i}:00`,
          messages: Math.floor(Math.random() * 5) + 1
        }))
      },
      {
        userId: 'user_5',
        messages: 32,
        lastActive: '5 hours ago',
        avgResponseTime: 1800,
        engagementScore: 65,
        activityPattern: Array.from({ length: 24 }, (_, i) => ({
          hour: `${i}:00`,
          messages: Math.floor(Math.random() * 3) + 1
        }))
      }
    ];

    this.setUserActivityData(mockData.sort((a, b) => b.messages - a.messages));
  };

  private generateEngagementData = (): void => {
    const data: IEngagementData[] = [
      { type: 'Highly Engaged', value: 35, color: '#10b981' },
      { type: 'Moderately Engaged', value: 45, color: '#3b82f6' },
      { type: 'Low Engagement', value: 20, color: '#f59e0b' }
    ];

    this.setEngagementData(data);
  };

  private generateActivityHeatmapData = (): void => {
    const data = Array.from({ length: 7 }, (_, dayIndex) => ({
      day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][dayIndex],
      ...Array.from({ length: 24 }, (_, hourIndex) => ({
        [`hour_${hourIndex}`]: Math.floor(Math.random() * 50) + 10
      })).reduce((acc, curr) => ({ ...acc, ...curr }), {})
    }));

    this.setActivityHeatmapData(data);
  };

  public override render(): ReactNode {
    const { className = '', showDetails = true } = this.props;
    const { selectedUser, userActivityData, engagementData, activityHeatmapData } = this.state;

    const selectedUserData = userActivityData.find(user => user.userId === selectedUser);

    return (
      <MockBoxStyled className={`p-6 bg-white rounded-lg shadow-lg ${className}`}>
        {/* Header */}
        <div className={css`
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: 12px;
          `}>
            <MockUsersIcon />
            <div>
              <MockTypography type="h4">User Behavior Analytics</MockTypography>
              <MockTypography className={css`
                font-size: 14px;
                color: #6b7280;
              `}>
                Activity patterns and engagement insights
              </MockTypography>
            </div>
          </div>
        </div>

        {/* Top Users Overview */}
        <div className={css`
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 24px;
        `}>
          {/* Top Active Users */}
          <div className={css`
            background: #f9fafb;
            padding: 16px;
            border-radius: 8px;
          `}>
            <MockTypography type="h5" className={css`
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 16px;
            `}>
              <MockActivityIcon />
              <span>Most Active Users</span>
            </MockTypography>
            
            <div className={css`
              space-y: 12px;
            `}>
              {userActivityData.slice(0, 5).map((user, index) => (
                <div
                  key={user.userId}
                  className={css`
                    padding: 12px;
                    background: white;
                    border-radius: 8px;
                    border: 1px solid;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    
                    &:hover {
                      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    }
                    
                    ${selectedUser === user.userId ? 'border-color: #3b82f6; background: #eff6ff;' : 'border-color: #e5e7eb;'}
                  `}
                  onClick={() => this.setSelectedUser(selectedUser === user.userId ? null : user.userId)}
                >
                  <div className={css`
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 8px;
                  `}>
                    <div className={css`
                      display: flex;
                      align-items: center;
                      gap: 12px;
                    `}>
                      <div className={css`
                        width: 32px;
                        height: 32px;
                        background: #3b82f6;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-weight: bold;
                        font-size: 14px;
                      `}>
                        {index + 1}
                      </div>
                      <div>
                        <MockTypography className={css`
                          font-weight: 500;
                        `}>{user.userId}</MockTypography>
                        <MockTypography className={css`
                          font-size: 12px;
                          color: #6b7280;
                        `}>{user.lastActive}</MockTypography>
                      </div>
                    </div>
                    <div className={css`
                      text-align: right;
                    `}>
                      <MockTypography className={css`
                        font-weight: bold;
                      `}>{user.messages}</MockTypography>
                      <MockTypography className={css`
                        font-size: 12px;
                        color: #6b7280;
                      `}>messages</MockTypography>
                    </div>
                  </div>
                  
                  <div className={css`
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    font-size: 12px;
                  `}>
                    <div className={css`
                      display: flex;
                      align-items: center;
                      gap: 16px;
                      color: #6b7280;
                    `}>
                      <span>Response: {user.avgResponseTime}ms</span>
                      <span>Engagement: {user.engagementScore}%</span>
                    </div>
                    <div className={css`
                      width: 8px;
                      height: 8px;
                      border-radius: 50%;
                      ${user.engagementScore >= 85 ? 'background: #10b981;' :
                        user.engagementScore >= 70 ? 'background: #f59e0b;' : 'background: #ef4444;'}
                    `} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Engagement Distribution */}
          <div className={css`
            background: #f9fafb;
            padding: 16px;
            border-radius: 8px;
          `}>
            <MockTypography type="h5" className={css`
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 16px;
            `}>
              <MockTrendingUpIcon />
              <span>Engagement Distribution</span>
            </MockTypography>
            
            <MockResponsiveContainer width="100%" height={250}>
              <MockPieChart>
                <MockPie fill="#8884d8">
                  {engagementData.map((entry, index) => (
                    <MockCell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </MockPie>
              </MockPieChart>
            </MockResponsiveContainer>
          </div>
        </div>

        {/* Selected User Details */}
        {selectedUserData && showDetails && (
          <div className={css`
            background: #eff6ff;
            padding: 16px;
            border-radius: 8px;
            margin-bottom: 24px;
          `}>
            <MockTypography type="h5" className={css`
              margin-bottom: 16px;
            `}>User Details: {selectedUserData.userId}</MockTypography>
            
            <div className={css`
              display: grid;
              grid-template-columns: 1fr 1fr 1fr;
              gap: 16px;
              margin-bottom: 16px;
            `}>
              <div className={css`
                background: white;
                padding: 12px;
                border-radius: 8px;
              `}>
                <MockTypography className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Total Messages</MockTypography>
                <MockTypography className={css`
                  font-size: 20px;
                  font-weight: bold;
                `}>{selectedUserData.messages}</MockTypography>
              </div>
              <div className={css`
                background: white;
                padding: 12px;
                border-radius: 8px;
              `}>
                <MockTypography className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Avg Response Time</MockTypography>
                <MockTypography className={css`
                  font-size: 20px;
                  font-weight: bold;
                `}>{selectedUserData.avgResponseTime}ms</MockTypography>
              </div>
              <div className={css`
                background: white;
                padding: 12px;
                border-radius: 8px;
              `}>
                <MockTypography className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Engagement Score</MockTypography>
                <MockTypography className={css`
                  font-size: 20px;
                  font-weight: bold;
                `}>{selectedUserData.engagementScore}%</MockTypography>
              </div>
            </div>
            
            {/* User Activity Pattern */}
            <div className={css`
              background: white;
              padding: 16px;
              border-radius: 8px;
            `}>
              <MockTypography className={css`
                font-size: 14px;
                font-weight: 500;
                margin-bottom: 12px;
              `}>24-Hour Activity Pattern</MockTypography>
              <MockResponsiveContainer width="100%" height={150}>
                <MockAreaChart>
                  <MockArea fill="#93bbfc" stroke="#3b82f6" />
                </MockAreaChart>
              </MockResponsiveContainer>
            </div>
          </div>
        )}

        {/* Activity Heatmap */}
        <div className={css`
          background: #f9fafb;
          padding: 16px;
          border-radius: 8px;
        `}>
          <MockTypography type="h5" className={css`
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 16px;
          `}>
            <MockClockIcon />
            <span>Weekly Activity Heatmap</span>
          </MockTypography>
          
          <div className={css`
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 8px;
          `}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dayIndex) => (
              <div key={day} className={css`
                text-align: center;
              `}>
                <MockTypography className={css`
                  font-size: 12px;
                  font-weight: 500;
                  margin-bottom: 8px;
                `}>{day}</MockTypography>
                <div className={css`
                  display: grid;
                  grid-template-columns: repeat(4, 1fr);
                  gap: 4px;
                `}>
                  {Array.from({ length: 24 }, (_, hourIndex) => {
                    const intensity = Math.random();
                    return (
                      <div
                        key={hourIndex}
                        className={css`
                          width: 8px;
                          height: 8px;
                          border-radius: 50%;
                          ${intensity > 0.8 ? 'background: #2563eb;' :
                            intensity > 0.6 ? 'background: #3b82f6;' :
                            intensity > 0.4 ? 'background: #60a5fa;' :
                            intensity > 0.2 ? 'background: #93bbfc;' : 'background: #e5e7eb;'}
                          }
                        `}
                        title={`${hourIndex}:00 - ${Math.floor(intensity * 100)}% activity`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          
          <div className={css`
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            margin-top: 16px;
            font-size: 12px;
            color: #6b7280;
          `}>
            <div className={css`
              display: flex;
              align-items: center;
              gap: 8px;
            `}>
              <div className={css`
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: #e5e7eb;
              `} />
              <span>Low</span>
            </div>
            <div className={css`
              display: flex;
              align-items: center;
              gap: 8px;
            `}>
              <div className={css`
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: #93bbfc;
              `} />
              <span>Medium</span>
            </div>
            <div className={css`
              display: flex;
              align-items: center;
              gap: 8px;
            `}>
              <div className={css`
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: #2563eb;
              `} />
              <span>High</span>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className={css`
          margin-top: 24px;
          padding: 16px;
          background: #eff6ff;
          border-radius: 8px;
        `}>
          <MockTypography type="h5" className={css`
            margin-bottom: 12px;
          `}>Key Insights</MockTypography>
          <div className={css`
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            font-size: 14px;
          `}>
            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockMessageCircleIcon className={css`
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Peak Activity</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>Most users are active between 2-4 PM</MockTypography>
              </div>
            </div>
            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockUsersIcon className={css`
                color: #10b981;
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Top Performers</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>Top 20% of users generate 60% of messages</MockTypography>
              </div>
            </div>
            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockClockIcon className={css`
                color: #8b5cf6;
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Response Times</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>Average response time is 850ms</MockTypography>
              </div>
            </div>
            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockTrendingUpIcon className={css`
                color: #f59e0b;
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Engagement Trend</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>35% of users are highly engaged</MockTypography>
              </div>
            </div>
          </div>
        </div>
      </MockBoxStyled>
    );
  }
}

export default UserBehaviorChart;
