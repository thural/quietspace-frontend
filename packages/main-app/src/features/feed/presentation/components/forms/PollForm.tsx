import { PostRequest } from "@/features/feed/data/models/post";
import Clickable from "@/shared/Clickable";
import { Container, Input } from "@shared/ui/components";
import { PollForm as PollFormStyled, PollFormBody, PollOptionInput, AddOptionButton } from "../../styles/pollIFormStyles";
import { PollView } from "@features/feed/application/hooks/useCreatePostForm";
import { IPollForm } from "../../interfaces/componentInterfaces";

/**
 * Props for PollForm component.
 * 
 * @interface PollFormProps
 * @extends IPollForm
 */
interface PollFormProps extends IPollForm {
    // Additional props can be added here if needed
}

/**
 * PollForm component.
 * 
 * This component renders a form for creating a poll with multiple options. It implements the
 * IPollForm interface for consistent behavior across the application. The form allows users to add
 * up to four options and provides a button to remove the poll entirely. The form is conditionally
 * rendered based on poll view state with proper validation.
 * 
 * @param {PollFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered PollForm component.
 */
const PollForm: React.FC<PollFormProps> = ({
    postData,
    handleChange,
    togglePoll,
    pollView,
    className,
    maxOptions = 4,
    showValidation = true
}) => {
    const handleOptionChange = (field: string, value: string) => {
        handleChange(field, value);
    };

    const getOptionError = (optionNumber: number) => {
        if (!showValidation) return false;
        // Require option3 to be filled if option4 is filled
        return optionNumber === 4 && postData.option3 && !postData.option3.trim();
    };

    return (
        <PollFormStyled isVisible={pollView.enabled} className={className}>
            <PollFormBody>
                <PollOptionInput
                    name="option1"
                    placeholder="yes"
                    value={postData?.option1 ?? ""}
                    onChange={(value) => handleOptionChange('option1', value)}
                />
                <PollOptionInput
                    name="option2"
                    placeholder="no"
                    value={postData?.option2 ?? ""}
                    onChange={(value) => handleOptionChange('option2', value)}
                />
                <PollOptionInput
                    name="option3"
                    placeholder="add another option"
                    value={postData?.option3 ?? ""}
                    onChange={(value) => handleOptionChange('option3', value)}
                />
                <PollOptionInput
                    name="option4"
                    placeholder="add another option"
                    value={postData?.option4 ?? ""}
                    onChange={(value) => handleOptionChange('option4', value)}
                    hasError={getOptionError(4)}
                />
            </PollFormBody>
            <Clickable className="close-poll" onClick={togglePoll}>remove poll</Clickable>
        </PollFormStyled>
    );
};

export default PollForm;