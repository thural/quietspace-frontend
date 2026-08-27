import { isPageIncludesEntity, pushToPageContent, setEntityContentSeen, transformInfinetePages } from "@/utils/dataUtils";
import { InfiniteData, UseInfiniteQueryResult, useQueryClient } from "@tanstack/react-query";
import { Page } from "@/api/schemas";
import { NotificationEvent, NotificationPage, NotificationResponse } from "@/api/schemas";



const useNotificationQueryCache = () => {

    const queryClient = useQueryClient();


    const handleReceivedNotifcation = (notification: NotificationResponse) => {
        queryClient.setQueryData(['notifications'], (data: InfiniteData<NotificationPage>) => {
            const lastPageNumber = data.pages[0]?.page.number;
            const predicate = (page: Page<NotificationResponse>) => page.page.number === lastPageNumber;
            return pushToPageContent(data, notification, predicate);
        });
    };

    const handleSeenNotification = (event: NotificationEvent) => {
        queryClient.setQueryData(['notifications'], (data: InfiniteData<NotificationPage>) => {
            return transformInfinetePages(data, event.notificationId, isPageIncludesEntity, setEntityContentSeen);
        });
    };

    const getNotificationsCache = (): UseInfiniteQueryResult<Page<NotificationResponse>> | undefined => {
        return queryClient.getQueryData(["notifications"]);
    }


    return {
        handleReceivedNotifcation,
        handleSeenNotification,
        getNotificationsCache
    }
}

export default useNotificationQueryCache