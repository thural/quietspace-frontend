import { Input } from "@shared/ui/components";
import { TitleInputContainer, TitleInputWrapper } from "../../styles/titleInputStyles";
import { ITextInput } from "../../interfaces/componentInterfaces";

/**
 * Props for the TitleInput component.
 * 
 * @interface TitleInputProps
 * @extends ITextInput
 */
interface TitleInputProps extends ITextInput {
    // Additional props can be added here if needed
}

/**
 * TitleInput component.
 * 
 * This component renders a styled input field specifically for entering a title. It implements the ITextInput
 * interface for consistent behavior across the application. The input has configurable maximum/minimum length,
 * placeholder text, and supports various layout variants.
 * 
 * @param {TitleInputProps} props - The component props.
 * @returns {JSX.Element} - The rendered TitleInput component.
 */
const TitleInput: React.FC<TitleInputProps> = ({
    value = "",
    handleChange,
    maxLength = 32,
    minLength = 1,
    placeholder = "type a title",
    disabled = false,
    className,
    variant = 'title'
}) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        handleChange(newValue);
    };

    return (
        <TitleInputContainer className={className}>
            <TitleInputWrapper>
                <Input
                    name="title"
                    minLength={minLength}
                    maxLength={maxLength}
                    value={value}
                    placeholder={placeholder}
                    onChange={handleInputChange}
                    disabled={disabled}
                />
            </TitleInputWrapper>
        </TitleInputContainer>
    );
};

export default TitleInput;