import React, { ReactNode } from 'react';
import { ICreatePostForm } from '../../interfaces/componentInterfaces';
import { CloseButtonStyled, Conditional, FormStyled, ModalStyled, Typography, GenericWrapper } from "@quiet-space/ui-library";
import { UserProfileAvatar, FileInput, Image } from "@quiet-space/ui-library";
import { PiChartBarHorizontalFill } from "react-icons/pi";
import { ComboMenu, FormControls, TextInput, TitleInput } from "../fragments";
import { PollForm } from './PollForm';
import { useCreatePostForm, useCreatePost } from "@features/feed/application/hooks";
import { ConsumerFn, GenericWrapper } from "@shared/types/genericTypes";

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