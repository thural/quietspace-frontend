import React, { ReactNode } from 'react';
import Text from '../../atoms/Text';

interface IErrorMessageProps {
    children?: ReactNode;
    className?: string;
    testId?: string;
    style?: React.CSSProperties;
}

/**
 * ErrorMessage component - Pure UI component for error text display
 * 
 * This is a reusable text component that can be used across any feature.
 * It contains no business logic and is purely presentational.
 */
const ErrorMessage = ({ children, className, testId, style }: IErrorMessageProps): ReactNode => {
    if (!children) return null;

    return (
        <Text 
            variant="body2"
            className={`error-message ${className}`.trim()}
            testId={testId}
            style={{
                color: '#dc2626',
                fontWeight: 500,
                textAlign: 'center',
                margin: 0,
                ...style
            }}
        >
            {children}
        </Text>
    );
};

export default ErrorMessage;
