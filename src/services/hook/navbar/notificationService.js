import { getChatsCache as getChats } from "@/api/queries/useChatQueryCache";
import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import { getNotifications } from "@/services/data/useNotificationData";

const notificationService = () => {
    const chats = getChats();
    const user = getSignedUserElseThrow();
    const data = getNotifications();

    const flatPages = () => !!data ? data.pages.flatMap((page) => page.content) : [];
    const content = flatPages();

    const hasUnreadChat = (() => {
        if (!chats) return false;
        return chats.some((chat) => {
            const { recentMessage } = chat;
            return !recentMessage?.isSeen && recentMessage?.senderId !== user.id;
        });
    })();

    const hasPendingNotification = (() => {
        if (content === undefined) return false;
        return content.some(({ isSeen }) => !isSeen);
    })();

    return { hasPendingNotification, hasUnreadChat };
}

export default notificationService;
