/**
 * Button Component Test
 * 
 * Simple verification test for the RSD Button component
 * to ensure it renders correctly with our token system.
 */

import React from 'react';
import { Button } from './Button.rsd';

/**
 * Test component to verify Button functionality
 */
export const ButtonTest = () => {
  const handleClick = () => {
    console.log('Button clicked!');
  };

  return (
    <div style={{ padding: '20px', display: 'flex', gap: '10px', flexDirection: 'column', maxWidth: '300px' }}>
      <h3>Button Component Test</h3>
      
      {/* Primary Button */}
      <Button 
        variant="primary" 
        size="md" 
        onPress={handleClick}
        testId="primary-button"
      >
        Primary Button
      </Button>

      {/* Secondary Button */}
      <Button 
        variant="secondary" 
        size="md" 
        onPress={handleClick}
        testId="secondary-button"
      >
        Secondary Button
      </Button>

      {/* Outline Button */}
      <Button 
        variant="outline" 
        size="sm" 
        onPress={handleClick}
        testId="outline-button"
      >
        Outline Small
      </Button>

      {/* Ghost Button */}
      <Button 
        variant="ghost" 
        size="lg" 
        onPress={handleClick}
        testId="ghost-button"
      >
        Ghost Large
      </Button>

      {/* Disabled Button */}
      <Button 
        variant="primary" 
        size="md" 
        disabled={true}
        onPress={handleClick}
        testId="disabled-button"
      >
        Disabled Button
      </Button>

      {/* Full Width Button */}
      <Button 
        variant="primary" 
        size="md" 
        fullWidth={true}
        onPress={handleClick}
        testId="fullwidth-button"
      >
        Full Width Button
      </Button>
    </div>
  );
};

export default ButtonTest;
