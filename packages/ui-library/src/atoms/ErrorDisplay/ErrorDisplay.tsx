import React, { PureComponent, ReactNode } from 'react';
import { PiWarningCircleBold } from "react-icons/pi";
import Container from '../Container';
import Text from '../Text';

interface IErrorDisplayProps {
  message: string | undefined | null;
  className?: string;
  testId?: string;
}

/**
 * ErrorDisplay component - Pure UI component for displaying error messages
 * 
 * This is a reusable error display component that can be used across any feature.
 * It contains no business logic and is purely presentational.
 */
class ErrorDisplay extends PureComponent<IErrorDisplayProps> {
  static defaultProps: Partial<IErrorDisplayProps> = {
    message: '',
    className: '',
    testId: 'error-display'
  };

  render(): ReactNode {
    const { message, className, testId } = this.props;

    if (!message) {
      return null;
    }

    return (
      <Container
        className={`error-display ${className}`.trim()}
        testId={testId}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 16px',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '6px',
          color: '#dc2626'
        }}
      >
        <PiWarningCircleBold
          size={16}
          color="#dc2626"
          style={{ flexShrink: 0 }}
        />
        <Text
          variant="body2"
          style={{
            margin: 0,
            color: '#dc2626',
            fontWeight: 500
          }}
        >
          {message}
        </Text>
      </Container>
    );
  }
}

export default ErrorDisplay;
