jest.mock('@mantine/core', () => ({
    Center: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));

import React from 'react';
import { render, screen } from '@testing-library/react';
import withErrorBoundary from '@/services/hook/shared/withErrorBoundary';

describe('withErrorBoundary', () => {
    it('should render the wrapped component', () => {
        const MockComponent: React.FC = () => <div>wrapped content</div>;
        const Wrapped = withErrorBoundary(MockComponent);
        render(<Wrapped />);
        expect(screen.getByText('wrapped content')).not.toBeNull();
    });

    it('should render ErrorFallback when wrapped component throws', () => {
        const Throws: React.FC = () => { throw new Error('wrapped error'); };
        const Wrapped = withErrorBoundary(Throws);
        render(<Wrapped />);
        expect(screen.getByText('Something went wrong:')).not.toBeNull();
        expect(screen.getByText('wrapped error')).not.toBeNull();
    });
});
