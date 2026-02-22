import { Textarea, TextInputContainer } from "../../styles/textInputStyles";
import { ITextInput } from "../../interfaces/componentInterfaces";

/**
 * Props for TextInput component.
 * 
 * @interface TextInputProps
 * @extends ITextInput
 */
interface TextInputProps extends ITextInput {
    // Additional props can be added here if needed
}

/**
 * TextInput component.
 * 
 * This component renders a styled text area for user input. It implements the ITextInput interface
 * for consistent behavior across the application. The text area has configurable maximum/minimum length,
 * placeholder text, and supports various layout variants.
 * 
 * @param {TextInputProps} props - The component props.
 * @returns {JSX.Element} - The rendered TextInput component.
 */
const TextInput: React.FC<TextInputProps> = ({
    name = "text",
    value,
    handleChange,
    minHeight,
    maxLength = 999,
    minLength = 1,
    placeholder = "what's on your mind?",
    disabled = false,
    className,
    variant = 'textarea'
}) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newValue = e.target.value;
        handleChange(newValue);
    };

    return (
        <TextInputContainer className={className}>
            <Textarea
                name={name}
                value={value}
                onChange={handleInputChange}
                placeholder={placeholder}
                maxLength={maxLength}
                minLength={minLength}
                disabled={disabled}
                style={{ minHeight }}
            />
        </TextInputContainer>
    );
};

export default TextInput;