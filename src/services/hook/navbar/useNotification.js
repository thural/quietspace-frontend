import useChatQueryCache from "@/api/queries/useChatQueryCache";
import useUserQueryCache from "@/api/queries/useUserQueryCache";
import {useGetNotifications} from "@/services/data/useNotificationData";
import {useMemo} from "react";

const useNotification = () => {
    const { getChatsCache } = useChatQueryCache();
    const chats = getChatsCache();
    const { getSignedUserElseThrow } = useUserQueryCache();
    const user = getSignedUserElseThrow();
    const { data, isLoading } = useGetNotifications();

    const flatPages = () => !!data ? data.pages.flatMap((page) => page.content) : [];
    const content = useMemo(flatPages, [isLoading]);

    const hasUnreadChat = useMemo(() => {
        if (!chats) return false;
        return chats.some((chat) => {
            const { recentMessage } = chat;
            return !recentMessage?.isSeen && recentMessage?.senderId !== user.id;
        });
    }, [chats]);

    const hasPendingNotification = useMemo(() => {
        if (content === undefined) return false;
        return content.some(({ isSeen }) => !isSeen);
    }, [isLoading]);

    return { hasPendingNotification, hasUnreadChat, isLoading };
}

export default useNotification;
