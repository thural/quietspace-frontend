import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for TimeframeSelector component
 */
export interface ITimeframeSelectorProps {
  selectedTimeframe: 'today' | 'yesterday' | 'last_7_days' | 'last_30_days';
  onTimeframeChange: (timeframe: 'today' | 'yesterday' | 'last_7_days' | 'last_30_days') => void;
  theme: ThemeTokens;
  className?: string;
  style?: React.CSSProperties;
  availableTimeframes?: Array<'today' | 'yesterday' | 'last_7_days' | 'last_30_days'>;
}

/**
 * TimeframeSelector component - Pure UI for time period selection
 * 
 * This is a reusable component that can be used across any feature requiring
 * timeframe selection. It contains no business logic and is purely presentational.
 */
export class TimeframeSelector extends PureComponent<ITimeframeSelectorProps> {
  static defaultProps: Partial<ITimeframeSelectorProps> = {
    className: '',
    style: {},
    availableTimeframes: ['today', 'yesterday', 'last_7_days', 'last_30_days']
  };

  private getTimeframeLabel = (timeframe: string): string => {
    switch (timeframe) {
      case 'today': return 'Today';
      case 'yesterday': return 'Yesterday';
      case 'last_7_days': return 'Last 7 Days';
      case 'last_30_days': return 'Last 30 Days';
      default: return timeframe;
    }
  };

  private getButtonStyles = (isSelected: boolean, theme: ThemeTokens): React.CSSProperties => ({
    padding: '8px 16px',
    border: `1px solid ${theme.colors.border.light || '#d1d5db'}`,
    backgroundColor: isSelected ? (theme.colors.brand[500] || '#3b82f6') : (theme.colors.background.primary || '#ffffff'),
    color: isSelected ? (theme.colors.text.inverse || '#ffffff') : (theme.colors.text.primary || '#374151'),
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    ...(!isSelected && {
      '&:hover': {
        backgroundColor: theme.colors.background.secondary || '#f9fafb'
      }
    }),
    ...(isSelected && {
      '&:hover': {
        backgroundColor: theme.colors.brand[600] || '#2563eb'
      }
    })
  });

  public override render(): ReactNode {
    const { selectedTimeframe, onTimeframeChange, theme, className, style, availableTimeframes } = this.props;

    return (
      <Container 
        className={`timeframe-selector ${className}`}
        style={{
          marginBottom: '24px',
          ...style
        }}
      >
        <Container 
          className="timeframe-buttons"
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap'
          }}
        >
          {availableTimeframes?.map(timeframe => (
            <button
              key={timeframe}
              className={`timeframe-button ${timeframe} ${selectedTimeframe === timeframe ? 'selected' : ''}`}
              style={this.getButtonStyles(selectedTimeframe === timeframe, theme)}
              onClick={() => onTimeframeChange(timeframe)}
            >
              <Text 
                variant="body2"
                style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: 'inherit',
                  margin: 0
                }}
              >
                {this.getTimeframeLabel(timeframe)}
              </Text>
            </button>
          ))}
        </Container>
      </Container>
    );
  }
}

export default TimeframeSelector;
