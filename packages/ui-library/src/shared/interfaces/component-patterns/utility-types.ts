/**
 * Utility Types for Component Patterns
 * 
 * Common utility types used across component pattern interfaces
 * to ensure consistency and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/**
 * Common component variants
 */
export type ComponentVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Common component sizes
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Common spacing values
 */
export type ComponentSpacing = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Common animation types
 */
export type ComponentAnimation = 'scale' | 'lift' | 'glow' | 'pulse' | 'bounce' | 'shrink' | 'fade' | 'slide' | 'none';

/**
 * Common interaction types
 */
export type ComponentInteraction = 'click' | 'hover' | 'focus' | 'touch' | 'keyboard';

/**
 * Common breakpoints for responsive design
 */
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Common positions
 */
export type Position = 'top' | 'bottom' | 'left' | 'right' | 'center';

/**
 * Common alignments
 */
export type Alignment = 'start' | 'center' | 'end' | 'stretch';

/**
 * Common justifications
 */
export type Justification = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/**
 * Common directions
 */
export type Direction = 'horizontal' | 'vertical' | 'row' | 'column' | 'row-reverse' | 'column-reverse';

/**
 * Common text weights
 */
export type TextWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold';

/**
 * Common text variants
 */
export type TextVariant = 'heading' | 'subheading' | 'body' | 'caption' | 'label' | 'placeholder';

/**
 * Common easing functions
 */
export type AnimationEasing = 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';

/**
 * Common component states
 */
export type ComponentState = 'idle' | 'loading' | 'success' | 'error' | 'disabled' | 'active' | 'inactive';

/**
 * Common layout types
 */
export type LayoutType = 'horizontal' | 'vertical' | 'grid' | 'flex' | 'stack';

/**
 * Common shapes
 */
export type Shape = 'square' | 'circle' | 'rounded' | 'pill';

/**
 * Common cursor types
 */
export type CursorType = 'pointer' | 'default' | 'not-allowed' | 'wait' | 'text' | 'move' | 'grab' | 'grabbing';

/**
 * Common overflow types
 */
export type OverflowType = 'visible' | 'hidden' | 'scroll' | 'auto';

/**
 * Common position types
 */
export type PositionType = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';

/**
 * Common display types
 */
export type DisplayType = 'block' | 'inline' | 'inline-block' | 'flex' | 'grid' | 'none';

/**
 * Common visibility types
 */
export type VisibilityType = 'visible' | 'hidden' | 'collapse';

/**
 * Generic event handler type
 */
export type EventHandler<T = Event> = (event: T) => void;

/**
 * Generic async event handler type
 */
export type AsyncEventHandler<T = Event> = (event: T) => Promise<void>;

/**
 * Generic value formatter type
 */
export type ValueFormatter<T = any> = (value: T) => string;

/**
 * Generic validator type
 */
export type Validator<T = any> = (value: T) => boolean | string;

/**
 * Generic transformer type
 */
export type Transformer<T = any, R = any> = (value: T) => R;

/**
 * Generic callback type
 */
export type Callback<T = void> = () => T;

/**
 * Generic async callback type
 */
export type AsyncCallback<T = void> = () => Promise<T>;

/**
 * Generic change handler type
 */
export type ChangeHandler<T = any> = (value: T) => void;

/**
 * Generic async change handler type
 */
export type AsyncChangeHandler<T = any> = (value: T) => Promise<void>;
