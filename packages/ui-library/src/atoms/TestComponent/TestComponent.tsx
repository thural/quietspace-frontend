import React from 'react';

export interface ITestComponentProps {
  children?: React.ReactNode;
  className?: string;
}

export class TestComponent extends React.Component<ITestComponentProps> {
  render() {
    const { children, className } = this.props;
    return (
      <div className={className}>
        Test Component: {children}
      </div>
    );
  }
}

export default TestComponent;
