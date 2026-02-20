/**
 * Deprecated Button Components
 * 
 * Provides backward compatibility wrappers for the old button implementations
 * while directing users to the new unified Button component.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { IButtonProps } from './interfaces';

// Import the new unified Button
import UnifiedButton from './Button';

/**
 * Deprecation warning utility
 */
const showDeprecationWarning = (componentName: string, replacement: string) => {
  if (process.env.NODE_ENV === 'development') {
    console.warn(
      `⚠️ ${componentName} is deprecated and will be removed in v3.0.0. ` +
      `Please use the unified Button component instead. ` +
      `Import: import { Button } from '@/components/Button';`
    );
  }
};

/**
 * Deprecated CustomButton wrapper
 */
export const DeprecatedCustomButton = (props: IButtonProps) => {
  showDeprecationWarning('CustomButton', 'components/Button');
  return <UnifiedButton {...props} />;
};

/**
 * Deprecated DarkButton wrapper
 */
export const DeprecatedDarkButton = (props: IButtonProps) => {
  showDeprecationWarning('DarkButton', 'components/Button');
  return <UnifiedButton {...props} />;
};

/**
 * Deprecated GradientButton wrapper
 */
export const DeprecatedGradientButton = (props: IButtonProps) => {
  showDeprecationWarning('GradientButton', 'components/Button');
  return <UnifiedButton {...props} />;
};

/**
 * Deprecated LightButton wrapper
 */
export const DeprecatedLightButton = (props: IButtonProps) => {
  showDeprecationWarning('LightButton', 'components/Button');
  return <UnifiedButton {...props} />;
};

/**
 * Deprecated OutlineButton wrapper
 */
export const DeprecatedOutlineButton = (props: IButtonProps) => {
  showDeprecationWarning('OutlineButton', 'components/Button');
  return <UnifiedButton {...props} />;
};

// Set display names for debugging
(DeprecatedCustomButton as any).displayName = 'DeprecatedCustomButton';
(DeprecatedDarkButton as any).displayName = 'DeprecatedDarkButton';
(DeprecatedGradientButton as any).displayName = 'DeprecatedGradientButton';
(DeprecatedLightButton as any).displayName = 'DeprecatedLightButton';
(DeprecatedOutlineButton as any).displayName = 'DeprecatedOutlineButton';
