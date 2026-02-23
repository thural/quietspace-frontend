/**
 * Emotion CSS prop type definitions
 * 
 * Adds support for the css prop to all React components
 */

declare global {
  namespace JSX {
    interface IntrinsicAttributes {
      css?: string;
    }
  }
}
