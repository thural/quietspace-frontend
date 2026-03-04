/**
 * Test Shared Imports
 *
 * Test file to verify that all shared components can be imported correctly
 * after the structure consolidation.
 *
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React from 'react';

// Test shared imports
import {BaseClassComponent, IBaseComponentProps, IBaseComponentState, TokenRefreshProvider} from './src/shared';

/**
 * Test component to verify imports work
 */
const TestComponent: React.FC = () => {
  return (
    <div>
      <h1>Shared Imports Test</h1>
      <p>If this compiles, all shared imports are working correctly.</p>
    </div>
  );
};

/**
 * Test BaseClassComponent usage
 */
class TestBaseComponent extends BaseClassComponent {
  protected renderContent(): React.ReactNode {
    return <div>Test BaseClassComponent</div>;
  }
}

/**
 * Export test components
 */
export {
  TestComponent,
  TestBaseComponent
};

/**
 * Test interfaces
 */
export interface ITestSharedImports {
  baseClassComponent: typeof BaseClassComponent;
  tokenRefreshProvider: typeof TokenRefreshProvider;
  baseComponentProps: IBaseComponentProps;
  baseComponentState: IBaseComponentState;
}

export const testSharedImports: ITestSharedImports = {
  baseClassComponent: BaseClassComponent,
  tokenRefreshProvider: TokenRefreshProvider,
  baseComponentProps: {} as IBaseComponentProps,
  baseComponentState: {} as IBaseComponentState
};

export default TestComponent;
