import { Button, ActionButtons } from "../../styles/formControlStyles";
import { IFormControls } from "../../interfaces/componentInterfaces";
import { GenericWrapper } from "@shared-types/sharedComponentTypes";

/**
 * Props for FormControls component.
 * 
 * @interface FormControlsProps
 * @extends IFormControls, GenericWrapper
 */
interface FormControlsProps extends IFormControls, GenericWrapper {
    // Additional props can be added here if needed
}

/**
 * FormControls component.
 * 
 * This component provides a flexible area for form controls, including a submit button
 * and any additional children components. It implements the IFormControls interface for
 * consistent behavior across the application. The submit button can be disabled and shows
 * a loading state when the form is submitting.
 * 
 * @param {FormControlsProps} props - The component props.
 * @returns {JSX.Element} - The rendered FormControls component.
 */
const FormControls: React.FC<FormControlsProps> = ({
    isLoading,
    isDisabled,
    handleSubmit,
    submitText = "Post",
    loadingText = "Posting...",
    className,
    variant = 'default',
    children
}) => {
    return (
        <ActionButtons className={className}>
            {children}
            <Button
                variant="primary"
                disabled={isDisabled || isLoading}
                onClick={handleSubmit}
            >
                {isLoading ? loadingText : submitText}
            </Button>
        </ActionButtons>
    );
};

export default FormControls;