import React, { PureComponent, ReactNode } from 'react';
import Container from '../../atoms/Container';

interface IErrorContainerProps {
    children?: ReactNode;
    className?: string;
    testId?: string;
    style?: React.CSSProperties;
}

/**
 * ErrorContainer component - Pure UI container for error displays
 * 
 * This is a reusable container component that can be used across any feature.
 * It contains no business logic and is purely presentational.
 */
class ErrorContainer extends PureComponent<IErrorContainerProps> {
    static defaultProps: Partial<IErrorContainerProps> = {
        className: '',
        testId: 'error-container'
    };

    render(): ReactNode {
        const { children, className, testId, style } = this.props;

        return (
            <Container 
                className={`error-container ${className}`.trim()}
                testId={testId}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    minHeight: '100px',
                    ...style
                }}
            >
                {children}
            </Container>
        );
    }
}

export default ErrorContainer;
