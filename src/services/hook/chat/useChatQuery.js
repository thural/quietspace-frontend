import { insertMessageCache, insertInitChatCache, getChatsCache } from "@/api/queries/useChatQueryCache";
import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import { queryUsers } from "@/services/data/useUserData";

const useChatQuery = () => {
    const user = getSignedUserElseThrow();
    const chats = getChatsCache();

    let focused = false;
    let queryResult = [];
    let isSubmitting = false;

    const setFocused = (val) => { focused = val; };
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
        window.location.href = "-1";
    };

    const handleQuerySubmit = async (value) => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        queryUsers(value, setQueryResult);
        setTimeout(() => { setIsSubmitting(false); }, 1000);
    };

    const handleInputChange = (event) => {
        const value = event.target.value;
        setFocused(true);
        if (value.length) {
            handleQuerySubmit(value);
        } else {
            setQueryResult([]);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Escape') setFocused(false);
    };

    const handleInputFocus = () => setFocused(true);

    const resultListRef = { current: null };
    const handleInputBlur = (event) => {
        if (resultListRef.current && resultListRef.current.contains(event.relatedTarget)) {
            return;
        }
        setFocused(false);
    };

    const searchInputRef = { current: null };
    const appliedStyle = focused ? { display: 'flex' } : { display: 'none' };
    const inputProps = { handleInputFocus, handleInputBlur, handleKeyDown, handleInputChange, searchInputRef, resultListRef };

    return {
        focused,
        queryResult,
        isSubmitting,
        handleChatCreation,
        handleQuerySubmit,
        appliedStyle,
        inputProps,
    };
};

export default useChatQuery;
