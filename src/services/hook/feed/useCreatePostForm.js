import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {createPost} from "@/services/data/usePostData";
import {getOffsetDateTime} from "@/utils/dateUtils";
import {toUpperFirstChar} from "@/utils/stringUtils";

export const useCreatePostForm = (toggleForm) => {
    const user = getSignedUserElseThrow();
    const viewAccessOptions = ["friends", "anyone"];
    let previewUrl = null;
    let pollView = { enabled: false, extraOption: false };
    let viewAccess = "anyone";
    let photoFile = null;
    let postData = {
        text: "",
        title: "",
        userId: user.id,
        poll: null,
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        postData = { ...postData, [name]: value };
    };

    const handleFileChange = (photoData) => {
        photoFile = photoData;
        const reader = new FileReader();
        reader.onloadend = () => { previewUrl = reader.result; };
        if (photoData) reader.readAsDataURL(photoData);
    };

    const handleViewSelect = (option) => {
        viewAccess = option;
    };

    const togglePoll = () => {
        pollView = { ...pollView, enabled: !pollView.enabled };
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formattedDate = getOffsetDateTime(810000);
        const poll = { dueDate: formattedDate, options: [] };

        Object.entries(postData).forEach(([key, value]) => {
            if (key.includes("option")) poll.options.push(value);
        });

        const requestBody = {
            ...postData,
            poll: poll.options.length ? poll : null,
        };

        if (photoFile) {
            const formData = new FormData();
            formData.append('post', new Blob([JSON.stringify(requestBody)], { type: 'application/json' }));
            formData.append('photoData', photoFile);
            await createPost(formData, toggleForm);
        } else {
            await createPost(requestBody, toggleForm);
        }
    };

    const avatarPlaceholder = toUpperFirstChar(user.username);

    return {
        postData: { ...postData, viewAccess, photoData: photoFile },
        pollView,
        previewUrl,
        handleChange,
        handleSubmit,
        handleViewSelect,
        handleFileChange,
        togglePoll,
        avatarPlaceholder,
        addPost: createPost,
        viewAccessOptions,
    };
};

export default useCreatePostForm;
