import { chatMessagingService } from "./chatMessagingService";
import { emit, EVENT } from "@/core/EventBus";

const batchShareFormService = (postId) => {
    const { sendMessage, isClientConnected } = chatMessagingService();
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

    const handleMessageChange = (value) => {
        message = value;
    };

    const handleSend = () => {
        selectedUsers.forEach((userId) => {
            sendMessage({
                recipientId: userId,
                text: message,
                postId
            });
        });

        emit(EVENT.FORM_CLOSED, { formType: 'batchSend' });
    };

    return {
        isClientConnected,
        selectedUsers,
        handleUserSelect,
        handleMessageChange,
        handleSend
    };
};

export default batchShareFormService;
