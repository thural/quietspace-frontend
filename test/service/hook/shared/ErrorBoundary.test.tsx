import React from 'react';
import { render, screen } from '@testing-library/react';
import { MyErrorBoundary } from '@/services/hook/shared/ErrorBoundary';

describe('MyErrorBoundary', () => {
    it('should render children', () => {
        render(
            <MyErrorBoundary>
                <div>child content</div>
            </MyErrorBoundary>
        );
        expect(screen.getByText('child content')).not.toBeNull();
    });

    it('should render ErrorFallback on error', () => {
        const Throws = () => { throw new Error('test error'); };
        render(
            <MyErrorBoundary>
                <Throws />
            </MyErrorBoundary>
        );
        expect(screen.getByText('Something went wrong:')).not.toBeNull();
        expect(screen.getByText('test error')).not.toBeNull();
    });
});
