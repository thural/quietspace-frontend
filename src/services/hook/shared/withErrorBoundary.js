import {Center} from '@mantine/core';
import React from 'react';
import {ErrorBoundary} from 'react-error-boundary';

const ErrorFallback = ({ error, resetErrorBoundary }) => (
    <Center style={{ margin: "5rem" }}>
        <div role="alert">
            <p>Something went wrong:</p>
            <pre>{error.message}</pre>
            <button onClick={resetErrorBoundary}>Try again</button>
        </div>
    </Center>
);

const withErrorBoundary = (Component) => {
    return (props) => (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Component {...props} />
        </ErrorBoundary>
    );
};

export default withErrorBoundary;
