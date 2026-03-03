import * as React from 'react';
import { LoadingSpinner } from '../src/atoms/LoadingSpinner';
import { StatusIndicator } from '../src/atoms/StatusIndicator';
import { LoadingButton } from '../src/molecules/LoadingButton';

// Simple test to verify components can be imported and used
const TestComponent: React.FC = () => {
  const mockTheme = {
    colors: { primary: '#007bff', text: { primary: '#000' } },
    typography: { fontSize: { md: '16px' } },
    spacing: { md: '16px' },
    radius: { md: '4px' },
    animation: { duration: { normal: '200ms' }, easing: { easeOut: 'ease-out' } }
  } as any;

  return (
    <div>
      <LoadingSpinner theme={mockTheme} type="default" size="md" />
      <StatusIndicator theme={mockTheme} status="success" text="Success!" />
      <LoadingButton theme={mockTheme} loading={false}>
        Click me
      </LoadingButton>
    </div>
  );
};

export default TestComponent;
