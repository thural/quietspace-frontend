import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for ToggleFormSection component.
 * 
 * @interface IToggleFormSectionProps
 * @property {any} user - User object containing user information.
 * @property {() => void} handleClick - Function to handle click events.
 * @property {string} [placeholder] - Placeholder text for the input field.
 * @property {string} [buttonText] - Text for the submit button.
 * @property {boolean} [disabled] - Whether the component is disabled.
 * @property {'horizontal' | 'vertical' | 'stacked'} [layout] - Layout direction for the component.
 * @property {string} [inputValue] - Current value of the input field.
 * @property {(value: string) => void} [onInputChange] - Function to handle input changes.
 */
export interface IToggleFormSectionProps extends ISharedComponentProps {
    user: any;
    handleClick: () => void;
    placeholder?: string;
    buttonText?: string;
    disabled?: boolean;
    layout?: 'horizontal' | 'vertical' | 'stacked';
    inputValue?: string;
    onInputChange?: (value: string) => void;
}
