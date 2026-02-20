/**
 * Deprecated Avatar Components
 * 
 * Provides backward compatibility wrappers for the old Avatar implementations
 * while directing users to the new unified Avatar component.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import React from 'react';
import { IAvatarProps } from './interfaces';

// Import the new unified Avatar
import UnifiedAvatar from './Avatar';

/**
 * Deprecation warning utility
 */
const showDeprecationWarning = (componentName: string, replacement: string) => {
  if (process.env.NODE_ENV === 'development') {
    console.warn(
      `⚠️ ${componentName} is deprecated and will be removed in v3.0.0. ` +
      `Please use the unified Avatar component instead. ` +
      `Import: import { Avatar } from '@/components/Avatar';`
    );
  }
};

/**
 * Deprecated Avatar wrapper for atoms/Avatar
 */
export const DeprecatedAtomsAvatar = (props: IAvatarProps) => {
  showDeprecationWarning('atoms/Avatar', 'components/Avatar');
  return <UnifiedAvatar {...props} />;
};

/**
 * Deprecated Avatar wrapper for components/display/Avatar
 */
export const DeprecatedDisplayAvatar = (props: IAvatarProps) => {
  showDeprecationWarning('components/display/Avatar', 'components/Avatar');
  return <UnifiedAvatar {...props} />;
};

// Set display names for debugging
(DeprecatedAtomsAvatar as any).displayName = 'DeprecatedAtomsAvatar';
(DeprecatedDisplayAvatar as any).displayName = 'DeprecatedDisplayAvatar';
