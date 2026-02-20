import React, { useEffect, useState } from 'react';
import { DIProvider, useService } from '../providers/ReactProvider';
import { LoggerService, AppService } from './IntegrationTest';

// Test component using DI
const TestComponent: React.FC = () => {
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    // Create container and get services for testing
    const container = createContainer();
    container.registerSingleton(LoggerService);
    container.registerSingleton(AppService);

    const appService = container.get(AppService);
    const currentStatus = appService.getStatus();
    setStatus(currentStatus);
  }, []);

  return (
    <div>
      <h2>DI React Integration Test</h2>
      <p>App status: {JSON.stringify(status)}</p>
    </div>
  );
};

// Test wrapper component
const DIIntegrationTest: React.FC = () => {
  return (
    <div>
      <TestComponent />
    </div>
  );
};

export { DIIntegrationTest, TestComponent };
