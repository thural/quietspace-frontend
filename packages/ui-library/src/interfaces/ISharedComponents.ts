import { IBaseComponentProps } from "../shared/base/BaseClassComponent";
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base interface for all shared UI components
 * 
 * @interface ISharedComponentProps
 * @property {string} [className] - CSS class name for styling
 * @property {string} [id] - Unique identifier for component
 * @property {React.CSSProperties} [style] - Inline styles
 * @property {string} [testId] - Test identifier for testing purposes
 * @property {ThemeTokens} [theme] - Theme tokens object
 */
export interface ISharedComponentProps extends IBaseComponentProps {
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    testId?: string;
    theme?: ThemeTokens;
}

/**
 * Base interface for interactive components
 * 
 * @interface IInteractiveComponentProps
 * @property {boolean} [disabled] - Whether the component is disabled
 * @property {boolean} [loading] - Whether the component is in loading state
 * @property {() => void} [onClick] - Click handler
 * @property {(e: React.KeyboardEvent) => void} [onKeyDown] - Key down handler
 */
export interface IInteractiveComponentProps extends ISharedComponentProps {
    disabled?: boolean;
    loading?: boolean;
    onClick?: () => void;
    onKeyDown?: (e: React.KeyboardEvent) => void;
}

/**
 * Base interface for form components
 * 
 * @interface IFormComponentProps
 * @property {string} [name] - Form field name
 * @property {string} [value] - Form field value
 * @property {(value: any) => void} [onChange] - Change handler
 * @property {boolean} [required] - Whether the field is required
 * @property {boolean} [invalid] - Whether the field has validation errors
 * @property {string} [errorMessage] - Validation error message
 */
export interface IFormComponentProps extends ISharedComponentProps {
    name?: string;
    value?: any;
    onChange?: (value: any) => void;
    required?: boolean;
    invalid?: boolean;
    errorMessage?: string;
}

/**
 * Base interface for container components
 * 
 * @interface IContainerComponentProps
 * @property {'default' | 'compact' | 'spacious'} [variant] - Layout variant
 * @property {'horizontal' | 'vertical' | 'grid'} [layout] - Layout direction
 * @property {number} [spacing] - Spacing between children
 * @property {boolean} [centered] - Whether content is centered
 */
export interface IContainerComponentProps extends ISharedComponentProps {
    variant?: 'default' | 'compact' | 'spacious';
    layout?: 'horizontal' | 'vertical' | 'grid';
    spacing?: number;
    centered?: boolean;
}

/**
 * Base interface for display components
 * 
 * @interface IDisplayComponentProps
 * @property {'primary' | 'secondary' | 'tertiary'} [variant] - Display variant
 * @property {'small' | 'medium' | 'large'} [size] - Component size
 * @property {boolean} [bold] - Whether text is bold
 * @property {boolean} [italic] - Whether text is italic
 */
export interface IDisplayComponentProps extends ISharedComponentProps {
    variant?: 'primary' | 'secondary' | 'tertiary';
    size?: 'small' | 'medium' | 'large';
    bold?: boolean;
    italic?: boolean;
}
