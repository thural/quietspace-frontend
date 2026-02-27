import { IEditPostForm } from '../../interfaces/componentInterfaces';
import FormControls from "../fragments/FormControls";
import { Input } from '@quiet-space/ui-library';
import TitleInput from "../fragments/TitleInput";
import { CloseButtonStyled } from "@shared/ui/components/utility";
import ErrorComponent from "@/shared/errors/ErrorComponent";
import { FormStyled } from "@shared/ui/components/utility";
import { LoaderStyled } from "@shared/ui/components/feedback";
import { ModalStyled } from "@shared/ui/components/feedback";
import Typography from "@/shared/Typography";
import { UserAvatarPhoto } from "@shared/ui/components/user";
import useEditPostForm from "@features/feed/application/hooks/useEditPostForm";

/**
 * Props for EditPostForm component.
 * 
 * @interface EditPostFormProps
 * @extends IEditPostForm
 */
interface EditPostFormProps extends IEditPostForm {
  // Additional props can be added here if needed
}

/**
 * EditPostForm component.
 * 
 * This component provides a form for users to edit an existing post.
 * It implements the IEditPostForm interface for consistent behavior across the application.
 * The component includes fields for the post title and text, as well as controls for
 * submitting the changes. It handles loading and error states during the editing process.
 * 
 * @param {EditPostFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered EditPostForm component.
 */
const EditPostForm: React.FC<EditPostFormProps> = ({
  post,
  user,
  formData,
  onFieldChange,
  onSubmit,
  onCancel,
  isSubmitting = false,
  isDisabled = false,
  minHeight = "3rem",
  placeholder = "What's on your mind?",
  showTitle = true,
  className
}) => {
  let data;

  try {
    data = useEditPostForm(post.id, onCancel);
  } catch (error) {
    return <ErrorComponent message={(error as Error).message} />;
  }

  const {
    isError,
    isLoading,
    postData,
    editCurrentPost,
    handleSubmit: hookSubmit,
    handleChange: hookChange,
  } = data;

  const handleFieldChange = (field: string, value: string) => {
    if (onFieldChange) {
      onFieldChange(field, value);
    } else {
      // Create a mock change event for compatibility
      const mockEvent = { target: { value } } as any;
      hookChange(mockEvent);
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    if (onSubmit) {
      onSubmit(e);
    } else {
      // Cast to Event for compatibility
      hookSubmit(e as any);
    }
  };

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  if (isLoading) return <LoaderStyled />;
  if (isError) return <ErrorComponent message="Could not load post" />;

  return (
    <ModalStyled onClick={handleModalClick}>
      <CloseButtonStyled handleToggle={onCancel} />
      <Typography style={{ alignSelf: "center" }} type="h4">Edit Post</Typography>
      <UserAvatarPhoto userId={String(user.id)} />
      <FormStyled>
        {showTitle && (
          <TitleInput
            value={formData.title || postData.title || ''}
            handleChange={(value) => handleFieldChange('title', value)}
            disabled={isDisabled}
          />
        )}
        <TextInput
          value={formData.content || postData.text}
          handleChange={(value) => handleFieldChange('content', value)}
          minHeight={minHeight}
          placeholder={placeholder}
          disabled={isDisabled}
        />
        <FormControls
          isLoading={isSubmitting || editCurrentPost.isLoading}
          isDisabled={isDisabled || !formData.content}
          handleSubmit={handleSubmitForm}
          submitText="Update Post"
          loadingText="Updating..."
        />
      </FormStyled>
    </ModalStyled>
  );
};

export default EditPostForm;