import CloseButtonStyled from "@/shared/ui/components/utility/CloseButtonStyled";
import Conditional from "@/shared/ui/components/utility/Conditional";
import FormStyled from "@/shared/ui/components/utility/FormStyled";
import ModalStyled from "@/shared/ui/components/feedback/ModalStyled";
import Typography from "@/shared/ui/components/utility/Typography";
import { UserProfileAvatar } from "@/shared/ui/components";
import useCreatePostForm from "@features/feed/application/hooks/useCreatePostForm";
import { useCreatePost } from "@features/feed/application/hooks/useCreatePost";
import { ConsumerFn } from "@/shared/types/genericTypes";
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { FileInput, Image } from "@/shared/ui/components";
import { PiChartBarHorizontalFill } from "react-icons/pi";
import { FileInput, Image } from "@/shared/ui/components";
import ComboMenu from "../fragments/ComboMenu";
import FormControls from "../fragments/FormControls";
import TextInput from "../fragments/TextInput";
import TitleInput from "../fragments/TitleInput";
import PollForm from "./PollForm";
import { ICreatePostForm } from "../../interfaces/componentInterfaces";

/**
 * Props for the CreatePostForm component.
 * 
 * @interface CreatePostFormProps
 * @extends GenericWrapper
 * @property {ConsumerFn} toggleForm - Function to toggle the visibility of the form.
 */
export interface CreatePostFormProps extends GenericWrapper, ICreatePostForm {
    toggleForm: ConsumerFn;
}

/**
 * CreatePostForm component.
 * 
 * This component provides a form for users to create a new post. It includes 
 * fields for the post title, text, image upload, and polling options. The 
 * component manages user input and submits the post upon completion.
 * 
 * @param {CreatePostFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered CreatePostForm component.
 */
const CreatePostForm: React.FC<CreatePostFormProps> = ({ toggleForm }) => {
    const {
        postData,
        pollView,
        previewUrl,
        handleChange,
        handleSubmit,
        handleViewSelect,
        handleFileChange,
        togglePoll,
        avatarPlaceholder,
        viewAccessOptions,
    } = useCreatePostForm(toggleForm);

    return (
        <ModalStyled>
            <CloseButtonStyled handleToggle={toggleForm} />
            <Typography style={{ alignSelf: "center" }} type="h4">Create Post</Typography>
            <UserProfileAvatar size="md" username={String(postData.userId)} />
            <FormStyled>
                <TitleInput value={postData.title || ""} handleChange={(value) => handleChange('title', value)} />
                <TextInput minHeight="7rem" value={postData.text} handleChange={(value) => handleChange('text', value)} />
                <Image radius="md" width="auto" fit="scale-down" style={{ maxHeight: "50vh" }} src={previewUrl as string | undefined} />
                <PollForm
                    postData={postData}
                    handleChange={handleChange}
                    togglePoll={togglePoll}
                    pollView={pollView}
                />
                <FormControls
                    isDisabled={!postData.text}
                    isLoading={createPost.isPending}
                    handleSubmit={handleSubmit}
                >
                    <ComboMenu
                        options={viewAccessOptions}
                        selectedOption={postData.viewAccess}
                        handleSelect={handleViewSelect}
                        textContent={"can view"}
                    />
                    <Conditional isEnabled={!previewUrl}>
                        <PiChartBarHorizontalFill style={{ cursor: 'pointer' }} onClick={togglePoll} />
                    </Conditional>
                    <Conditional isEnabled={!pollView.enabled}>
                        <FileInput
                            placeholder="add photo"
                            onChange={handleFileChange}
                        />
                    </Conditional>
                </FormControls>
            </FormStyled>
        </ModalStyled>
    );
};

export default CreatePostForm;