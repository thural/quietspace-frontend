import { insertMessageCache, insertInitChatCache, getChatsCache } from "@/api/queries/useChatQueryCache";
import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import { queryUsers } from "@/services/data/useUserData";
import { RouterService } from "@/modules/router/index.js";

const chatQueryService = () => {
    const user = getSignedUserElseThrow();
    const chats = getChatsCache();

    let queryResult = [];
    let isSubmitting = false;

    const setQueryResult = (val) => { queryResult = val; };
    const setIsSubmitting = (val) => { isSubmitting = val; };

    const handleChatCreation = async (event, clickedUser) => {
        event.preventDefault();

        if (!chats) {
            throw new Error("Chats have not loaded");
        }

        const isExistingChat = chats.some(chat =>
            chat.members.some(member => member.id === clickedUser.id)
        );

        if (isExistingChat) return;

        const newMessage = {
            id: crypto.randomUUID(),
            createDate: String(new Date()),
            updateDate: String(new Date()),
            chatId: "-1",
            senderId: user.id,
            version: 1,
            recipientId: clickedUser.id,
            text: "Opened new chat",
            isSeen: true,
            senderName: user.username
        };

        const newChat = {
            id: "-1",
            createDate: String(new Date()),
            userIds: [user.id, clickedUser.id],
            recentMessage: newMessage,
            members: [{ ...user, isFollower: null, isFollowing: null }, clickedUser],
            updateDate: String(new Date()),
            version: 1
        };

        insertMessageCache(newMessage);
        insertInitChatCache(newChat);
        RouterService.navigatePath(`/chat/${newChat.id}`);
    };

    const handleQuerySubmit = async (value) => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        queryUsers(value, setQueryResult);
        setTimeout(() => { setIsSubmitting(false); }, 1000);
    };

    const handleInputChange = (value, onFocus) => {
        if (value.length) {
            handleQuerySubmit(value);
            onFocus();
        } else {
            setQueryResult([]);
        }
    };

    return {
        queryResult,
        isSubmitting,
        handleChatCreation,
        handleQuerySubmit,
        handleInputChange,
    };
};

export default chatQueryService;
