import React from 'react';
import { render } from '@testing-library/react';
import withForwardedRefAndErrBoundary from '@/services/hook/shared/withForwardedRef';

describe('withForwardedRefAndErrBoundary', () => {
    it('should forward ref to the wrapped component', () => {
        const MockComponent: React.FC<{ forwardedRef?: React.Ref<any>; [key: string]: any }> = ({ forwardedRef }) => (
            <div ref={forwardedRef}>ref content</div>
        );
        const Wrapped = withForwardedRefAndErrBoundary(MockComponent);
        const testRef = React.createRef<HTMLDivElement>();
        render(<Wrapped ref={testRef} />);
        expect(testRef.current).toBeInstanceOf(HTMLDivElement);
    });

    it('should pass extra props to the wrapped component', () => {
        const MockComponent: React.FC<{ testProp?: string; forwardedRef?: React.Ref<any>; [key: string]: any }> =
            ({ testProp }) => <div>{testProp}</div>;
        const Wrapped = withForwardedRefAndErrBoundary(MockComponent);
        const { container } = render(<Wrapped testProp="hello" />);
        expect(container.textContent).toBe('hello');
    });

    it('should render with forwardedRef prop', () => {
        const MockComponent: React.FC<{ forwardedRef?: React.Ref<any>; [key: string]: any }> =
            ({ forwardedRef, children }) => <div ref={forwardedRef}>{children}</div>;
        const Wrapped = withForwardedRefAndErrBoundary(MockComponent);
        const testRef = React.createRef<HTMLDivElement>();
        render(<Wrapped ref={testRef}><span>child</span></Wrapped>);
        expect(testRef.current?.textContent).toBe('child');
    });
});
