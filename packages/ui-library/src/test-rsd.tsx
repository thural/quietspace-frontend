/**
 * Simple RSD Test Component
 * 
 * Minimal test to verify RSD Button functionality
 * without including the problematic existing codebase
 */

import React from 'react';
import { Button as RsdButton } from './atoms/Button/Button.rsd';
import { ColorTokens } from './shared/themes/tokens';

export const TestRsdButton = () => {
  return (
    <div>
      <RsdButton
        variant="primary"
        theme={ColorTokens}
        onClick={() => console.log('RSD Button clicked!')}
      >
        Test RSD Button
      </RsdButton>
    </div>
  );
};

export default TestRsdButton;
