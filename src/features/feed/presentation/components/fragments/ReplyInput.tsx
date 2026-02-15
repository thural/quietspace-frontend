import Conditional from "@/shared/Conditional";
import EmojiInput from "@/shared/EmojiInput";
import FlexStyled from "@/shared/FlexStyled";
import FormStyled from "@/shared/FormStyled";
import UserAvatarPhoto from "@/shared/UserAvatarPhoto";
import { IReplyInput } from "../../interfaces/componentInterfaces";
import { GenericWrapperWithRef } from "@shared-types/sharedComponentTypes";
import { RefObject } from "react";

/**
 * Props for ReplyInput component.
 * 
 * @interface ReplyInputProps
 * @extends IReplyInput, GenericWrapperWithRef
 */
interface ReplyInputProps extends IReplyInput, GenericWrapperWithRef {
    // Additional props can be added here if needed
}

/**
 * ReplyInput component.
 * 
 * This component provides an input field for users to type replies or comments. It implements
 * the IReplyInput interface for consistent behavior across the application. The component can
 * optionally display the user's avatar and supports emoji input with proper event handling.
 * 
 * @param {ReplyInputProps} props - The component props.
 * @returns {JSX.Element} - The rendered ReplyInput component.
 */
const ReplyInput: React.FC<ReplyInputProps> = ({
    inputRef,
    inputValue,
    handleChange,
    handleSubmit,
    isWithAvatar = true,
    userId,
    placeholder = "type a comment",
    borderColor = "transparent",
    avatarSize = "2rem",
    className
}) => {
    const handleInputChange = (value: string) => {
        handleChange(value);
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();
        handleSubmit(e);
    };

    return (
        <FlexStyled
            className={className}
            onClick={(e: Event) => e.stopPropagation()}
            style={{ alignItems: 'center' }}
        >
            <Conditional isEnabled={isWithAvatar}>
                <UserAvatarPhoto size={avatarSize} userId={userId} />
            </Conditional>
            <FormStyled style={{ width: "100%" }}>
                <EmojiInput
                    value={inputValue}
                    onChange={handleInputChange}
                    cleanOnEnter
                    buttonElement
                    onEnter={handleFormSubmit}
                    placeholder={placeholder}
                    inputRef={inputRef}
                    borderColor={borderColor}
                />
            </FormStyled>
        </FlexStyled>
    );
};

export default ReplyInput;