import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for StatusIndicator component
 */
export interface IStatusIndicatorProps {
  status: 'healthy' | 'warning' | 'critical' | 'info' | 'success' | 'error';
  label: string;
  value?: string | number;
  icon?: string;
  size?: 'small' | 'medium' | 'large';
  theme: ThemeTokens;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * StatusIndicator component - Pure UI for displaying status indicators
 * 
 * This is a reusable component that can be used across any feature requiring
 * status indicators. It contains no business logic and is purely presentational.
 */
export class StatusIndicator extends PureComponent<IStatusIndicatorProps> {
  static defaultProps: Partial<IStatusIndicatorProps> = {
    value: undefined,
    icon: undefined,
    size: 'medium',
    className: '',
    style: {}
  };

  private getStatusIcon = (status: string): string => {
    switch (status) {
      case 'healthy': return '✅';
      case 'warning': return '⚠️';
      case 'critical': return '🚨';
      case 'info': return 'ℹ️';
      case 'success': return '✅';
      case 'error': return '❌';
      default: return '📊';
    }
  };

  private getStatusColor = (status: string, theme: ThemeTokens): string => {
    switch (status) {
      case 'healthy': return theme.colors.semantic.success || '#10b981';
      case 'warning': return theme.colors.semantic.warning || '#f59e0b';
      case 'critical': return theme.colors.semantic.error || '#dc2626';
      case 'info': return theme.colors.brand[500] || '#3b82f6';
      case 'success': return theme.colors.semantic.success || '#10b981';
      case 'error': return theme.colors.semantic.error || '#dc2626';
      default: return theme.colors.text.secondary || '#6b7280';
    }
  };

  private getSizeStyles = (size: 'small' | 'medium' | 'large'): React.CSSProperties => {
    switch (size) {
      case 'small':
        return {
          padding: '8px 12px',
          fontSize: '12px',
          minWidth: '80px'
        };
      case 'medium':
        return {
          padding: '12px 16px',
          fontSize: '14px',
          minWidth: '100px'
        };
      case 'large':
        return {
          padding: '16px 20px',
          fontSize: '16px',
          minWidth: '120px'
        };
      default:
        return {
          padding: '12px 16px',
          fontSize: '14px',
          minWidth: '100px'
        };
    }
  };

  public override render(): ReactNode {
    const { status, label, value, icon, size, theme, className, style } = this.props;

    const statusColor = this.getStatusColor(status, theme);
    const statusIcon = icon || this.getStatusIcon(status);
    const sizeStyles = this.getSizeStyles(size || 'medium');

    return (
      <Container
        className={`status-indicator ${className}`}
        style={{
          backgroundColor: `${statusColor}10`,
          border: `1px solid ${statusColor}30`,
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          ...sizeStyles,
          ...style
        }}
      >
        <Text
          variant="body1"
          style={{
            fontSize: sizeStyles.fontSize,
            color: statusColor,
            margin: 0
          }}
        >
          {statusIcon}
        </Text>

        <Container
          className="status-content"
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '2px'
          }}
        >
          <Text
            variant="body2"
            style={{
              fontSize: sizeStyles.fontSize,
              fontWeight: '500',
              color: theme.colors.text.primary || '#1f2937',
              margin: 0
            }}
          >
            {label}
          </Text>

          {value !== undefined && (
            <Text
              variant="caption"
              style={{
                fontSize: `${parseInt(String(sizeStyles.fontSize || '14')) - 2}px`,
                color: statusColor,
                margin: 0
              }}
            >
              {value}
            </Text>
          )}
        </Container>
      </Container>
    );
  }
}

export default StatusIndicator;
