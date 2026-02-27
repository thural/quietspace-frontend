import { ICreateRepostForm } from '../../interfaces/componentInterfaces';
import { FormStyled } from "@shared/ui/components/utility";
import { ModalStyled } from "@shared/ui/components/feedback";
import { UserAvatarPhoto } from "@shared/ui/components/user";
import useCreateRepostForm from "@features/feed/application/hooks/useCreateRepostForm";
import FormControls from "../fragments/FormControls";
import { Input } from '@quiet-space/ui-library';
import { PostCard } from "@shared/ui/components/social";

/**
 * Props for CreateRepostForm component.
 * 
 * @interface CreateRepostFormProps
 * @extends ICreateRepostForm
 */
interface CreateRepostFormProps extends ICreateRepostForm {
    // Additional props can be added here if needed
}

/**
 * CreateRepostForm component.
 * 
 * This component provides a form for users to create a repost of an existing post.
 * It implements the ICreateRepostForm interface for consistent behavior across the application.
 * The component includes a textarea for user comments, displays the original post,
 * and manages form submission with proper loading and disabled states.
 * 
 * @param {CreateRepostFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered CreateRepostForm component.
 */
const CreateRepostForm: React.FC<CreateRepostFormProps> = ({
    originalPost,
    user,
    repostText,
    onTextChange,
    onSubmit,
    onToggleForm,
    isSubmitting = false,
    isDisabled = false,
    minHeight = "3rem",
    placeholder = "Add a comment to your repost...",
    className
}) => {
    const {
        repostData,
        addRepost,
        handleChange,
        handleSubmit,
    } = useCreateRepostForm(onToggleForm, originalPost as any);

    const handleTextChange = (text: string) => {
        if (onTextChange) {
            onTextChange(text);
        } else {
            // Create a mock change event for compatibility
            const mockEvent = { target: { value: text } } as any;
            handleChange(mockEvent);
        }
    };

    const handleSubmitForm = (e: React.FormEvent) => {
        if (onSubmit) {
            onSubmit(e);
        } else {
            // Cast to Event for compatibility
            handleSubmit(e as any);
        }
    };

    const handleModalClick = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    return (
        <ModalStyled onClick={handleModalClick}>
            <FormStyled>
                <UserAvatarPhoto userId={String(user.id)} />
                <TextInput
                    minHeight={minHeight}
                    value={repostText || repostData.text}
                    handleChange={handleTextChange}
                    placeholder={placeholder}
                    disabled={isDisabled}
                />
            </FormStyled>
            <PostCard
                post={{
                    title: originalPost.title,
                    content: originalPost.content,
                    author: originalPost.author,
                    timestamp: originalPost.createdAt?.toString(),
                    metadata: {
                        likes: 0,
                        comments: 0,
                        shares: 0
                    }
                }}
            />
            <FormControls
                isLoading={isSubmitting || addRepost.isLoading}
                isDisabled={isDisabled || !repostText}
                handleSubmit={handleSubmitForm}
            />
        </ModalStyled>
    );
};

export default CreateRepostForm;