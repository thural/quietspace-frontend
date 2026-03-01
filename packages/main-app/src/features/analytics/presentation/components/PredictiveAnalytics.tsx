/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

interface IPredictiveAnalyticsProps {
  userId: string;
  className?: string;
}

interface IPrediction {
  date: Date;
  value: number;
  confidence: number;
}

interface IABTest {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'draft';
  variants: Array<{
    name: string;
    traffic: number;
    conversion: number;
  }>;
  winner?: string;
  confidence?: number;
  significance?: number;
  startDate: Date;
}

interface IPredictiveAnalyticsState {
  selectedModel: 'traffic' | 'engagement' | 'conversion' | 'retention';
  timeframe: '7d' | '30d' | '90d';
  abTests: IABTest[];
  predictions: {
    title: string;
    description: string;
    current: number;
    predictions: IPrediction[];
    accuracy: number;
    factors: string[];
  } | null;
}

// Mock analytics service
const MockAnalyticsService = {
  metrics: {
    uniqueUsers: 1000,
    userEngagement: 65,
    conversionRate: 3.2,
    retentionRate: 78.5
  },
  getInsights: () => []
};

/**
 * Predictive Analytics Component
 */
class PredictiveAnalytics extends PureComponent<IPredictiveAnalyticsProps, IPredictiveAnalyticsState> {
  private analyticsService = MockAnalyticsService;

  constructor(props: IPredictiveAnalyticsProps) {
    super(props);
    this.state = {
      selectedModel: 'traffic',
      timeframe: '30d',
      abTests: [
        {
          id: 'test-001',
          name: 'Homepage Layout A/B Test',
          status: 'running',
          startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          variants: [
            { name: 'Control', traffic: 50, conversion: 3.1 },
            { name: 'Variant A', traffic: 50, conversion: 3.4 }
          ],
          confidence: 85,
          significance: 0.03
        },
        {
          id: 'test-002',
          name: 'Button Color Test',
          status: 'completed',
          startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
          variants: [
            { name: 'Blue', traffic: 33, conversion: 2.8 },
            { name: 'Green', traffic: 33, conversion: 3.6 },
            { name: 'Red', traffic: 34, conversion: 3.2 }
          ],
          winner: 'Green',
          confidence: 92
        },
        {
          id: 'test-003',
          name: 'Navigation Layout Test',
          status: 'draft',
          startDate: new Date(),
          variants: [
            { name: 'Top Navigation', traffic: 0, conversion: 0 },
            { name: 'Side Navigation', traffic: 0, conversion: 0 }
          ]
        }
      ],
      predictions: null
    };
  }

  public override componentDidMount(): void {
    this.generatePredictions();
  }

  public override componentDidUpdate(_prevProps: IPredictiveAnalyticsProps, prevState: IPredictiveAnalyticsState): void {
    if (prevState.selectedModel !== this.state.selectedModel || prevState.timeframe !== this.state.timeframe) {
      this.generatePredictions();
    }
  }

  private generatePredictions = (): void => {
    const { selectedModel } = this.state;
    const { metrics } = this.analyticsService;
    const baseValue = metrics?.uniqueUsers || 1000;
    const growthRate = 0.05; // 5% growth rate
    const volatility = 0.1; // 10% volatility

    let predictions = null;

    switch (selectedModel) {
      case 'traffic':
        predictions = {
          title: 'Traffic Prediction',
          description: 'Predicted user traffic based on historical data',
          current: baseValue,
          predictions: Array.from({ length: 30 }, (_, i) => {
            const randomFactor = 1 + (Math.random() - 0.5) * volatility;
            const trend = Math.pow(1 + growthRate, i / 30);
            return {
              date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
              value: Math.floor(baseValue * trend * randomFactor),
              confidence: Math.max(0.5, 1 - (i / 30) * 0.3)
            };
          }),
          accuracy: 87.3,
          factors: ['Historical trends', 'Seasonal patterns', 'Growth rate', 'Market conditions']
        };
        break;

      case 'engagement':
        predictions = {
          title: 'Engagement Prediction',
          description: 'Predicted user engagement metrics',
          current: metrics?.userEngagement || 65,
          predictions: Array.from({ length: 30 }, (_, i) => {
            const baseEngagement = metrics?.userEngagement || 65;
            const randomFactor = 1 + (Math.random() - 0.5) * volatility * 0.5;
            const trend = Math.pow(1 + growthRate * 0.3, i / 30);
            return {
              date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
              value: Math.min(100, Math.max(0, baseEngagement * trend * randomFactor)),
              confidence: Math.max(0.6, 1 - (i / 30) * 0.2)
            };
          }),
          accuracy: 82.1,
          factors: ['User behavior patterns', 'Feature adoption', 'Content quality', 'UI improvements']
        };
        break;

      case 'conversion':
        predictions = {
          title: 'Conversion Prediction',
          description: 'Predicted conversion rates and revenue',
          current: metrics?.conversionRate || 3.2,
          predictions: Array.from({ length: 30 }, (_, i) => {
            const baseConversion = metrics?.conversionRate || 3.2;
            const randomFactor = 1 + (Math.random() - 0.5) * volatility * 0.3;
            const trend = Math.pow(1 + growthRate * 0.5, i / 30);
            return {
              date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
              value: Math.min(10, Math.max(0, baseConversion * trend * randomFactor)),
              confidence: Math.max(0.7, 1 - (i / 30) * 0.25)
            };
          }),
          accuracy: 79.8,
          factors: ['Marketing campaigns', 'User experience', 'Pricing changes', 'Seasonal demand']
        };
        break;

      case 'retention':
        predictions = {
          title: 'Retention Prediction',
          description: 'Predicted user retention and churn rates',
          current: metrics?.retentionRate || 78.5,
          predictions: Array.from({ length: 30 }, (_, i) => {
            const baseRetention = metrics?.retentionRate || 78.5;
            const randomFactor = 1 + (Math.random() - 0.5) * volatility * 0.2;
            const trend = Math.pow(1 + growthRate * 0.2, i / 30);
            return {
              date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
              value: Math.min(100, Math.max(0, baseRetention * trend * randomFactor)),
              confidence: Math.max(0.8, 1 - (i / 30) * 0.15)
            };
          }),
          accuracy: 91.2,
          factors: ['User satisfaction', 'Feature usage', 'Support quality', 'Competitive landscape']
        };
        break;
    }

    this.setState({ predictions });
  };

  private handleModelChange = (model: typeof this.state.selectedModel): void => {
    this.setState({ selectedModel: model });
  };

  private handleTimeframeChange = (timeframe: typeof this.state.timeframe): void => {
    this.setState({ timeframe });
  };

  private getStatusColor = (status: string): string => {
    switch (status) {
      case 'running': return '#10b981';
      case 'completed': return '#3b82f6';
      case 'draft': return '#6b7280';
      default: return '#6b7280';
    }
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { selectedModel, timeframe, abTests, predictions } = this.state;

    return (
      <div className={`predictive-analytics ${className}`}>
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
            `}>Predictive Analytics</h2>
            <span className={css`
              color: #6b7280;
              font-size: 14px;
            `}>
              AI-powered predictions and A/B testing insights
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className={css`
          margin-bottom: 24px;
        `}>
          <div className={css`
            display: flex;
            gap: 24px;
            align-items: center;
          `}>
            <div className={css`
              display: flex;
              flex-direction: column;
              gap: 8px;
            `}>
              <label className={css`
                font-size: 14px;
                color: #374151;
                font-weight: 500;
              `}>Prediction Model:</label>
              <div className={css`
                display: flex;
                gap: 4px;
              `}>
                {(['traffic', 'engagement', 'conversion', 'retention'] as const).map(model => (
                  <button
                    key={model}
                    className={css`
                      padding: 6px 12px;
                      border: 1px solid #d1d5db;
                      background: ${selectedModel === model ? '#3b82f6' : 'white'};
                      color: ${selectedModel === model ? 'white' : '#374151'};
                      border-radius: 4px;
                      cursor: pointer;
                      font-size: 14px;
                      
                      &:hover {
                        background: ${selectedModel === model ? '#2563eb' : '#f9fafb'};
                      }
                    `}
                    onClick={() => this.handleModelChange(model)}
                  >
                    {model === 'traffic' && '🚗 Traffic'}
                    {model === 'engagement' && '💡 Engagement'}
                    {model === 'conversion' && '💰 Conversion'}
                    {model === 'retention' && '🔄 Retention'}
                  </button>
                ))}
              </div>
            </div>

            <div className={css`
              display: flex;
              flex-direction: column;
              gap: 8px;
            `}>
              <label className={css`
                font-size: 14px;
                color: #374151;
                font-weight: 500;
              `}>Timeframe:</label>
              <div className={css`
                display: flex;
                gap: 4px;
              `}>
                {(['7d', '30d', '90d'] as const).map(tf => (
                  <button
                    key={tf}
                    className={css`
                      padding: 6px 12px;
                      border: 1px solid #d1d5db;
                      background: ${timeframe === tf ? '#3b82f6' : 'white'};
                      color: ${timeframe === tf ? 'white' : '#374151'};
                      border-radius: 4px;
                      cursor: pointer;
                      font-size: 14px;
                      
                      &:hover {
                        background: ${timeframe === tf ? '#2563eb' : '#f9fafb'};
                      }
                    `}
                    onClick={() => this.handleTimeframeChange(tf)}
                  >
                    {tf === '7d' && '7 Days'}
                    {tf === '30d' && '30 Days'}
                    {tf === '90d' && '90 Days'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Predictions */}
        {predictions && (
          <div className={css`
            margin-bottom: 32px;
          `}>
            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 24px;
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 24px;
              `}>
                <div>
                  <h3 className={css`
                    font-size: 20px;
                    font-weight: 600;
                    color: #1f2937;
                    margin: 0 0 8px 0;
                  `}>{predictions.title}</h3>
                  <p className={css`
                    color: #6b7280;
                    font-size: 14px;
                    margin: 0;
                  `}>{predictions.description}</p>
                </div>
                <div className={css`
                  text-align: right;
                `}>
                  <div className={css`
                    font-size: 32px;
                    font-weight: bold;
                    color: #1f2937;
                  `}>{predictions.current}</div>
                  <div className={css`
                    font-size: 12px;
                    color: #6b7280;
                  `}>Current Value</div>
                </div>
              </div>

              {/* Prediction Chart */}
              <div className={css`
                margin-bottom: 24px;
              `}>
                <div className={css`
                  height: 200px;
                  background: #f9fafb;
                  border-radius: 4px;
                  position: relative;
                  overflow: hidden;
                `}>
                  <div className={css`
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    display: flex;
                    align-items: flex-end;
                    gap: 2px;
                    padding: 8px;
                  `}>
                    {predictions.predictions.map((prediction, index) => (
                      <div
                        key={index}
                        className={css`
                          flex: 1;
                          background: rgba(59, 130, 246, ${prediction.confidence});
                          border-radius: 2px 2px 0 0;
                          min-height: 4px;
                          position: relative;
                        `}
                        style={{ height: `${(prediction.value / Math.max(...predictions.predictions.map(p => p.value))) * 100}%` }}
                        title={`${prediction.value} (${(prediction.confidence * 100).toFixed(1)}% confidence)`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Model Info */}
              <div className={css`
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 16px;
              `}>
                <div className={css`
                  background: #f0f9ff;
                  border: 1px solid #bae6fd;
                  border-radius: 4px;
                  padding: 12px;
                `}>
                  <div className={css`
                    font-size: 14px;
                    font-weight: 500;
                    color: #0c4a6e;
                    margin-bottom: 8px;
                  `}>Model Accuracy</div>
                  <div className={css`
                    font-size: 24px;
                    font-weight: bold;
                    color: #0c4a6e;
                  `}>{predictions.accuracy}%</div>
                </div>
                <div className={css`
                  background: #f0fdf4;
                  border: 1px solid #bbf7d0;
                  border-radius: 4px;
                  padding: 12px;
                `}>
                  <div className={css`
                    font-size: 14px;
                    font-weight: 500;
                    color: #14532d;
                    margin-bottom: 8px;
                  `}>Prediction Factors</div>
                  <div className={css`
                    font-size: 12px;
                    color: #14532d;
                  `}>
                    {predictions.factors.join(', ')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* A/B Testing */}
        <div>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>A/B Testing</h3>
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 24px;
          `}>
            {/* Active Tests */}
            <div className={css`
              margin-bottom: 24px;
            `}>
              <h4 className={css`
                font-size: 16px;
                font-weight: 600;
                color: #1f2937;
                margin: 0 0 16px 0;
              `}>Active & Completed Tests</h4>
              <div className={css`
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                gap: 16px;
              `}>
                {abTests.map(test => (
                  <div key={test.id} className={css`
                    background: #f9fafb;
                    border: 1px solid #e5e7eb;
                    border-radius: 6px;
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
                      `}>{test.name}</div>
                      <div className={css`
                        padding: 4px 8px;
                        border-radius: 12px;
                        font-size: 12px;
                        font-weight: 500;
                        background: ${this.getStatusColor(test.status)};
                        color: white;
                      `}>
                        {test.status === 'running' && '🔄 Running'}
                        {test.status === 'completed' && '✅ Completed'}
                        {test.status === 'draft' && '📝 Draft'}
                      </div>
                    </div>

                    <div className={css`
                      display: grid;
                      grid-template-columns: 1fr 1fr;
                      gap: 8px;
                      margin-bottom: 12px;
                    `}>
                      {test.variants.map((variant, index) => (
                        <div key={index} className={css`
                          background: white;
                          border: 1px solid #e5e7eb;
                          border-radius: 4px;
                          padding: 8px;
                        `}>
                          <div className={css`
                            font-weight: 500;
                            color: #1f2937;
                            font-size: 14px;
                            margin-bottom: 4px;
                          `}>{variant.name}</div>
                          <div className={css`
                            font-size: 12px;
                            color: #6b7280;
                          `}>
                            <div>Traffic: {variant.traffic}%</div>
                            <div>Conversion: {variant.conversion}%</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className={css`
                      font-size: 12px;
                      color: #6b7280;
                    `}>
                      {test.status === 'completed' && test.winner && (
                        <div className={css`
                          background: #f0fdf4;
                          border: 1px solid #bbf7d0;
                          border-radius: 4px;
                          padding: 8px;
                        `}>
                          <div className={css`
                            font-weight: 500;
                            color: #14532d;
                            margin-bottom: 4px;
                          `}>🏆 Winner: {test.winner}</div>
                          <div className={css`
                            color: #14532d;
                          `}>Confidence: {test.confidence}%</div>
                        </div>
                      )}

                      {test.status === 'running' && (
                        <div className={css`
                          background: #f0f9ff;
                          border: 1px solid #bae6fd;
                          border-radius: 4px;
                          padding: 8px;
                        `}>
                          <div className={css`
                            color: #0c4a6e;
                          `}>
                            <div>Significance: {test.significance}</div>
                            <div>Confidence: {test.confidence}%</div>
                            <div>Duration: {Math.floor((Date.now() - test.startDate.getTime()) / (1000 * 60 * 60 * 24))} days</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default PredictiveAnalytics;
