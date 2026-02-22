/**
 * EmojiText Component
 * 
 * A component that renders text with emoji support.
 * Moved from main-app shared components to ui-library.
 */

import React from 'react';

export interface EmojiTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Renders text with emoji support
 */
export const EmojiText: React.FC<EmojiTextProps> = ({ text, className, style }) => {
  return (
    <span className={className} style={style}>
      {text}
    </span>
  );
};

export default EmojiText;
