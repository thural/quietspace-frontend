import { useChatMessaging } from "./useChatMessaging";

const useBatchShareForm = (postId, toggleForm) => {
    const { sendMessage, isClientConnected } = useChatMessaging();
    const selectedUsers = [];
    let message = '';

    const handleUserSelect = (userId) => {
        const index = selectedUsers.indexOf(userId);
        if (index === -1) {
            selectedUsers.push(userId);
        } else {
            selectedUsers.splice(index, 1);
        }
    };

    const handleMessageChange = (e) => {
        e.preventDefault();
        e.stopPropagation();
        message = e.target.value;
    };

    const handleSend = (e) => {
        e.stopPropagation();
        e.preventDefault();

        selectedUsers.forEach((userId) => {
            sendMessage({
                recipientId: userId,
                text: message,
                postId
            });
        });

        toggleForm();
    };

    return {
        isClientConnected,
        selectedUsers,
        handleUserSelect,
        handleMessageChange,
        handleSend
    };
};

export default useBatchShareForm;
